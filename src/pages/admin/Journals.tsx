import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Search, Eye, Star, Trash2, EyeOff, Flag } from "lucide-react";
import { journals } from "@/data/journals";

export default function AdminJournals() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState(journals.map((j) => ({ ...j, adminStatus: "Public" as string, isFeatured: false })));

  const filtered = items.filter((j) => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.travelerName.toLowerCase().includes(search.toLowerCase()) || j.destination.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || j.adminStatus === filter;
    return matchSearch && matchFilter;
  });

  const toggleFeature = (id: string) => setItems((prev) => prev.map((j) => j.id === id ? { ...j, isFeatured: !j.isFeatured } : j));
  const toggleStatus = (id: string) => setItems((prev) => prev.map((j) => j.id === id ? { ...j, adminStatus: j.adminStatus === "Public" ? "Unpublished" : "Public" } : j));
  const deleteItem = (id: string) => setItems((prev) => prev.filter((j) => j.id !== id));

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {["All", "Public", "Unpublished", "Flagged"].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === f ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-white"}`}>{f}</button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search journals..." className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-9 pr-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Journal</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Author</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden lg:table-cell">Destination</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden sm:table-cell">Likes</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Status</th>
                  <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((j) => (
                  <tr key={j.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={j.coverPhoto} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <div>
                          <p className="text-white font-medium line-clamp-1">{j.title}</p>
                          {j.isFeatured && <span className="text-xs text-amber-400 flex items-center gap-1"><Star className="w-3 h-3 fill-current" /> Featured</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{j.travelerName}</td>
                    <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{j.destination}</td>
                    <td className="px-4 py-3 text-gray-300 hidden sm:table-cell">{j.likes.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        j.adminStatus === "Public" ? "bg-green-500/10 text-green-400" :
                        j.adminStatus === "Flagged" ? "bg-red-500/10 text-red-400" :
                        "bg-gray-500/10 text-gray-400"
                      }`}>{j.adminStatus}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 transition"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => toggleFeature(j.id)} className={`p-1.5 rounded-lg transition ${j.isFeatured ? "text-amber-400 bg-amber-400/10" : "text-gray-500 hover:text-amber-400 hover:bg-amber-400/10"}`}><Star className="w-4 h-4" /></button>
                        <button onClick={() => toggleStatus(j.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-orange-400 hover:bg-orange-400/10 transition"><EyeOff className="w-4 h-4" /></button>
                        <button onClick={() => deleteItem(j.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="text-center py-12 text-gray-600">No journals found.</div>}
          </div>
        </div>
        <p className="text-gray-600 text-xs">{filtered.length} journals shown</p>
      </div>
    </AdminLayout>
  );
}
