import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Plus, Grid, List, Trash2, X } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { newEntry, readJournals, removeJournal, saveJournal } from "@/data/localJournals";

const field = "w-full px-4 py-2.5 rounded-xl border border-input text-sm focus:outline-none focus:ring-2 focus:ring-forest/20";
const storageError = "Could not access journals. Check the space and site storage permissions in your browser.";

export default function DashboardJournals() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [journals, setJournals] = useState(() => {
    try { return readJournals(); } catch { return null; }
  });
  const [grid, setGrid] = useState(true);
  const [error, setError] = useState("");

  function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (name: string) => String(form.get(name)).trim();
    const startDate = get("startDate");
    const endDate = get("endDate");
    const destination = get("destination");
    if (startDate && endDate && endDate < startDate) {
      setError("Choose an end date on or after the start date.");
      return;
    }
    try {
      const id = crypto.randomUUID();
      saveJournal({
        id, title: get("title"), destination, startDate, endDate, tripType: get("tripType"),
        description: get("description"), entries: [newEntry(destination, startDate)],
      });
      navigate(`/dashboard/journals/${id}/edit`, { replace: true });
    } catch {
      setError(storageError);
    }
  }

  function remove(id: string) {
    if (!window.confirm("Delete this journal and all its entries from this browser?")) return;
    try {
      removeJournal(id);
      setJournals(readJournals());
      setError("");
    } catch {
      setError(storageError);
    }
  }

  return (
    <DashboardLayout>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h2 className="font-display text-2xl font-bold text-forest">My Journals</h2>
        <div className="flex gap-2">
          <button aria-label="Grid view" aria-pressed={grid} onClick={() => setGrid(true)} className="p-2 rounded-lg bg-white aria-pressed:bg-forest aria-pressed:text-sand"><Grid size={16} /></button>
          <button aria-label="List view" aria-pressed={!grid} onClick={() => setGrid(false)} className="p-2 rounded-lg bg-white aria-pressed:bg-forest aria-pressed:text-sand"><List size={16} /></button>
          <button onClick={() => { setError(""); setParams({ new: "1" }); }} className="flex items-center gap-2 px-4 py-2 bg-coral text-white rounded-xl text-sm font-semibold">
            <Plus size={16} /> New Journal
          </button>
        </div>
      </div>
      <p className="mb-6 text-sm text-muted-foreground">Journals stay in this browser. Clearing site data will erase them.</p>
      {(!journals || (error && !params.has("new"))) && <p role="alert">{storageError}</p>}
      {journals?.length === 0 && <p className="py-12 text-center text-forest">Create your first journal to start writing.</p>}
      <div className={grid ? "grid md:grid-cols-2 lg:grid-cols-3 gap-5" : "space-y-3"}>
        {journals?.map(j => (
          <div key={j.id} className="bg-white rounded-2xl shadow-card border border-border/30 p-5 flex gap-3 items-start">
            <Link to={`/dashboard/journals/${j.id}/edit`} className="flex-1 min-w-0 hover:underline">
              <h3 className="font-display font-bold text-forest truncate">{j.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 truncate">{j.destination} · {j.tripType} {j.startDate}</p>
              <p className="text-sm text-foreground mt-2 line-clamp-2 break-words">{j.description || j.entries[0]?.story}</p>
            </Link>
            <button aria-label={`Delete ${j.title}`} onClick={() => remove(j.id)} className="p-2 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
      {params.has("new") && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={create} role="dialog" aria-label="New journal" className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-full overflow-y-auto shadow-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-forest">Create New Journal</h3>
              <button type="button" aria-label="Close" onClick={() => { setError(""); setParams({}, { replace: true }); }}><X size={20} /></button>
            </div>
            <input className={field} placeholder="Journal Title" aria-label="Journal title" name="title" required pattern=".*\S.*" maxLength={120} />
            <input className={field} placeholder="Destination" aria-label="Destination" name="destination" required pattern=".*\S.*" maxLength={100} />
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-sm">Start date<input className={field} type="date" name="startDate" /></label>
              <label className="text-sm">End date<input className={field} type="date" name="endDate" /></label>
            </div>
            <select name="tripType" aria-label="Trip type" className={field}>
              {["Adventure","Cultural","Beach","Business","Solo","Family"].map(t => <option key={t}>{t}</option>)}
            </select>
            <textarea className={field} name="description" placeholder="Description" aria-label="Description" rows={3} />
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button type="submit" className="w-full py-2.5 rounded-xl bg-forest text-sand text-sm font-semibold">Create Journal</button>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}
