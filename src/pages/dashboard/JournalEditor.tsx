import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Link, useParams } from "react-router-dom";
import { newEntry, readJournals, saveJournal, type DraftEntry, type DraftJournal } from "@/data/localJournals";
import { Plus, MapPin, Calendar, Tag, Save } from "lucide-react";

const moods = ["😊","😴","🤩","😰","🥳"];
const weathers = ["☀️","🌧️","⛅","❄️"];

export default function DashboardJournalEditor() {
  const { id } = useParams();
  const [journal, setJournal] = useState(() => {
    try { return readJournals().find(j => j.id === id); } catch { return null; }
  });
  const [selectedEntry, setSelectedEntry] = useState(0);
  const [tagInput, setTagInput] = useState("");
  const [status, setStatus] = useState("");
  const entry = journal?.entries[selectedEntry];

  if (!journal || !entry) {
    return (
      <DashboardLayout>
        <p>This journal is unavailable in this browser.</p>
        <Link className="underline text-forest" to="/dashboard/journals">Back to journals</Link>
      </DashboardLayout>
    );
  }

  const { title: entryTitle, story, mood, weather, tags } = entry;
  function update(changes: Partial<DraftEntry>) {
    setStatus("Unsaved changes");
    setJournal({ ...journal, entries: journal.entries.map((item, i) => i === selectedEntry ? { ...item, ...changes } : item) });
  }

  function save(next: DraftJournal) {
    try {
      saveJournal(next);
      setStatus("Saved in this browser");
      return true;
    } catch {
      setStatus("Could not save. Check browser storage and try again.");
      return false;
    }
  }

  function addEntry() {
    const next = { ...journal, entries: [...journal.entries, newEntry(journal.destination)] };
    if (save(next)) {
      setJournal(next);
      setTagInput("");
      setSelectedEntry(next.entries.length - 1);
    }
  }

  const addTag = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" && tagInput.trim()) {
      update({ tags: [...new Set([...tags, tagInput.trim()])] });
      setTagInput("");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-8rem)] gap-4">
        {/* Entries Sidebar */}
        <div className="lg:w-64 bg-white rounded-2xl shadow-card border border-border/30 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border/30">
            <h3 className="font-display font-bold text-forest text-sm">{journal.title}</h3>
            <p className="text-xs text-muted-foreground">{journal.destination}</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {journal.entries.map((entry, i) => (
              <button key={i} onClick={() => { setSelectedEntry(i); setTagInput(""); }} className={`w-full text-left p-3 rounded-xl text-sm transition-colors ${selectedEntry===i?"bg-forest text-sand":"hover:bg-sand-light text-foreground"}`}>
                <p className="font-semibold truncate">{entry.title || "Entry " + (i + 1)}</p>
                <p className={`text-xs mt-0.5 ${selectedEntry===i?"text-sand/70":"text-muted-foreground"}`}>{entry.date}</p>
              </button>
            ))}
          </div>
          <div className="p-3 border-t border-border/30">
            <button onClick={addEntry} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-coral text-white text-sm font-semibold hover:bg-coral-dark">
              <Plus className="w-4 h-4" /> Add Entry
            </button>
          </div>
        </div>
        {/* Editor Panel */}
        <div className="lg:flex-1 min-w-0 bg-white rounded-2xl shadow-card border border-border/30 flex flex-col overflow-hidden">
          <div className="flex flex-wrap gap-2 items-center justify-between p-4 border-b border-border/30">
            <h3 className="font-display font-bold text-forest">Entry Editor</h3>
            <button onClick={() => save(journal)} className="px-4 py-2 rounded-xl bg-forest text-sand text-sm font-semibold flex items-center gap-2"><Save className="w-4 h-4" /> Save Draft</button>
            <p role="status" className="basis-full text-xs text-muted-foreground">{status}</p>
          </div>
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <input value={entryTitle} onChange={e => update({ title: e.target.value })} placeholder="Entry Title" className="w-full font-display text-2xl font-bold text-forest bg-transparent border-0 focus:outline-none placeholder:text-muted-foreground/40 border-b border-border pb-3" />
            <div className="flex flex-wrap gap-3">
              <div className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sand-light text-forest text-sm">
                <MapPin className="w-4 h-4 text-coral" />
                <input value={entry.location} onChange={e => update({ location: e.target.value })} placeholder="Location" className="bg-transparent focus:outline-none text-sm w-32" />
              </div>
              <div className="relative flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sand-light text-sm">
                <Calendar className="w-4 h-4 text-coral" />
                <input value={entry.date} onChange={e => update({ date: e.target.value })} aria-label="Entry date" type="date" className="bg-transparent focus:outline-none text-sm" />
              </div>
            </div>
            <textarea value={story} onChange={e => update({ story: e.target.value })} placeholder="Write your story here... What did you see? How did it feel? What would you tell a friend?" rows={8} className="w-full px-4 py-3 rounded-xl border border-input focus:outline-none focus:ring-2 focus:ring-forest/20 text-sm leading-relaxed resize-none" />
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-xs font-semibold text-forest mb-2">Mood</p>
                <div className="flex flex-wrap gap-2">{moods.map(m => <button key={m} onClick={() => update({ mood: m })} className={`text-2xl p-1.5 rounded-xl transition-all ${mood===m?"bg-sand scale-110":"hover:bg-sand-light"}`}>{m}</button>)}</div>
              </div>
              <div>
                <p className="text-xs font-semibold text-forest mb-2">Weather</p>
                <div className="flex flex-wrap gap-2">{weathers.map(w => <button key={w} onClick={() => update({ weather: w })} className={`text-2xl p-1.5 rounded-xl transition-all ${weather===w?"bg-sand scale-110":"hover:bg-sand-light"}`}>{w}</button>)}</div>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-forest mb-2 flex items-center gap-1"><Tag className="w-3 h-3" /> Tags</p>
              <div className="flex flex-wrap gap-2">
                {tags.map(t => <button onClick={() => update({ tags: tags.filter(tag => tag !== t) })} key={t} className="px-3 py-1 rounded-full bg-sand text-forest text-xs font-medium">#{t} ×</button>)}
                <input value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={addTag} placeholder="Add tag..." className="min-w-0 px-3 py-1 rounded-full border border-dashed border-border text-xs focus:outline-none focus:border-forest bg-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
