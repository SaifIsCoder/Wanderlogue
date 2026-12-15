import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Search, Plus, Edit2, Trash2, Star } from "lucide-react";
import { destinations } from "@/data/destinations";

export default function AdminDestinations() {
  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState("All");
  const [items, setItems] = useState(destinations.map((d) => ({ ...d, featured: d.id === "1" || d.id === "3" })));
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", country: "", continent: "Asia", journalCount: "0" });

  const continents = ["All", "Asia", "Europe", "Americas", "Africa", "Oceania"];

  const filtered = items.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase());
    const matchContinent = continent === "All" || d.continent === continent;
    return matchSearch && matchContinent;
  });

  const toggleFeatured = (id: string) => setItems((prev) => prev.map((d) => d.id === id ? { ...d, featured: !d.featured } : d));
  const deleteItem = (id: string) => setItems((prev) => prev.filter((d) => d.id !== id));

  const addDestination = () => {
    if (!form.name || !form.country) return;
    setItems((prev) => [...prev, {
      id: String(Date.now()),
      name: form.name,
      country: form.country,
      continent: form.continent,
      coverPhoto: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=400&h=300&fit=crop&auto=format&q=75",
      flag: "🌍",
      journalCount: parseInt(form.journalCount) || 0,
      topTravelerAvatars: [],
      featured: false,
      description: "",
      tips: [],
      tags: [],
      bestSeason: "Year-round",
      avgDuration: "7 days",
      travelersCount: 0,
    }]);
    setForm({ name: "", country: "", continent: "Asia", journalCount: "0" });
    setShowModal(false);
  };

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {continents.map((c) => (
              <button key={c} onClick={() => setContinent(c)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${continent === c ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-white"}`}>{c}</button>
            ))}
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search destinations..." className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-9 pr-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-white text-sm transition flex-shrink-0">
              <Plus className="w-4 h-4" /><span>Add</span>
            </button>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Destination</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Country</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden sm:table-cell">Continent</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden lg:table-cell">Journals</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Featured</th>
                  <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={d.coverPhoto} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{d.flag}</span>
                          <span className="text-white font-medium">{d.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{d.country}</td>
                    <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{d.continent}</td>
                    <td className="px-4 py-3 text-gray-300 hidden lg:table-cell">{d.journalCount}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleFeatured(d.id)} className={`p-1.5 rounded-lg transition ${d.featured ? "text-amber-400 bg-amber-400/10" : "text-gray-600 hover:text-amber-400"}`}>
                        <Star className={`w-4 h-4 ${d.featured ? "fill-current" : ""}`} />
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 transition"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => deleteItem(d.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="text-center py-12 text-gray-600">No destinations found.</div>}
          </div>
        </div>

        {/* Add Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md">
              <h3 className="text-white font-semibold mb-4">Add Destination</h3>
              <div className="space-y-3">
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Destination name" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="Country" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                <select value={form.continent} onChange={(e) => setForm({ ...form, continent: e.target.value })} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                  {["Asia", "Europe", "Americas", "Africa", "Oceania"].map((c) => <option key={c}>{c}</option>)}
                </select>
                <input value={form.journalCount} onChange={(e) => setForm({ ...form, journalCount: e.target.value })} placeholder="Journal count" type="number" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl bg-gray-800 text-gray-400 text-sm hover:text-white transition">Cancel</button>
                <button onClick={addDestination} className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm transition">Add</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
