import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Plus, Edit2, Trash2, Megaphone, Info, AlertTriangle, Sparkles } from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  message: string;
  type: "Info" | "Warning" | "Feature Update";
  activeFrom: string;
  activeTo: string;
  active: boolean;
}

const initialAnnouncements: Announcement[] = [
  {
    id: "1",
    title: "Welcome to Wanderlogue 2.0!",
    message: "We've completely redesigned the platform with new features. Check out the new journal editor, improved discovery feed, and our brand new trips map!",
    type: "Feature Update",
    activeFrom: "2024-01-01",
    activeTo: "2024-01-31",
    active: true,
  },
  {
    id: "2",
    title: "Scheduled Maintenance",
    message: "We'll be performing maintenance on Saturday Jan 20 from 2-4am UTC. The platform may be temporarily unavailable during this time.",
    type: "Warning",
    activeFrom: "2024-01-18",
    activeTo: "2024-01-20",
    active: true,
  },
  {
    id: "3",
    title: "New Mobile App Available",
    message: "Download the Wanderlogue app on iOS and Android for the best mobile journaling experience. Available now on the App Store and Google Play.",
    type: "Info",
    activeFrom: "2024-02-01",
    activeTo: "2024-02-28",
    active: false,
  },
];

const typeConfig = {
  "Info": { icon: Info, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20", badge: "bg-blue-500/20 text-blue-400" },
  "Warning": { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20", badge: "bg-amber-500/20 text-amber-400" },
  "Feature Update": { icon: Sparkles, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20", badge: "bg-purple-500/20 text-purple-400" },
};

const emptyForm: Omit<Announcement, "id"> = {
  title: "", message: "", type: "Info", activeFrom: "", activeTo: "", active: true,
};

export default function AdminAnnouncements() {
  const [items, setItems] = useState(initialAnnouncements);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [form, setForm] = useState<Omit<Announcement, "id">>(emptyForm);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (a: Announcement) => { setEditing(a); setForm({ title: a.title, message: a.message, type: a.type, activeFrom: a.activeFrom, activeTo: a.activeTo, active: a.active }); setShowModal(true); };

  const save = () => {
    if (!form.title || !form.message) return;
    if (editing) {
      setItems((prev) => prev.map((a) => a.id === editing.id ? { ...form, id: editing.id } : a));
    } else {
      setItems((prev) => [...prev, { ...form, id: String(Date.now()) }]);
    }
    setShowModal(false);
  };

  const deleteItem = (id: string) => setItems((prev) => prev.filter((a) => a.id !== id));
  const toggleActive = (id: string) => setItems((prev) => prev.map((a) => a.id === id ? { ...a, active: !a.active } : a));

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <p className="text-gray-500 text-sm">{items.length} announcements · {items.filter((a) => a.active).length} active</p>
          <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-white text-sm transition">
            <Plus className="w-4 h-4" /> New Announcement
          </button>
        </div>

        <div className="space-y-3">
          {items.map((a) => {
            const cfg = typeConfig[a.type];
            return (
              <div key={a.id} className={`rounded-2xl border p-5 ${cfg.bg} ${!a.active ? "opacity-50" : ""}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className={`p-2 rounded-xl bg-gray-900/50 flex-shrink-0`}>
                      <cfg.icon className={`w-4 h-4 ${cfg.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="text-white font-semibold">{a.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${cfg.badge}`}>{a.type}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${a.active ? "bg-green-500/20 text-green-400" : "bg-gray-500/20 text-gray-500"}`}>{a.active ? "Active" : "Inactive"}</span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{a.message}</p>
                      <p className="text-gray-600 text-xs mt-2">{a.activeFrom} → {a.activeTo}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button onClick={() => toggleActive(a.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-green-400 hover:bg-green-400/10 transition">
                      <Megaphone className="w-4 h-4" />
                    </button>
                    <button onClick={() => openEdit(a)} className="p-1.5 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 transition"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => deleteItem(a.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            );
          })}
          {items.length === 0 && (
            <div className="text-center py-16 text-gray-600">
              <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No announcements yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-lg">
            <h3 className="text-white font-semibold mb-5">{editing ? "Edit Announcement" : "New Announcement"}</h3>
            <div className="space-y-3">
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Message..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Announcement["type"] })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                <option>Info</option>
                <option>Warning</option>
                <option>Feature Update</option>
              </select>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-500 text-xs mb-1 block">Active From</label>
                  <input type="date" value={form.activeFrom} onChange={(e) => setForm({ ...form, activeFrom: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-gray-500 text-xs mb-1 block">Active To</label>
                  <input type="date" value={form.activeTo} onChange={(e) => setForm({ ...form, activeTo: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="w-4 h-4 rounded accent-blue-500" />
                <span className="text-gray-400 text-sm">Active immediately</span>
              </label>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl bg-gray-800 text-gray-400 text-sm hover:text-white transition">Cancel</button>
              <button onClick={save} className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm transition">{editing ? "Save Changes" : "Create"}</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
