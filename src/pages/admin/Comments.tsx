import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Search, CheckCircle, Trash2, Flag, MessageSquare } from "lucide-react";
import { comments } from "@/data/comments";

const allComments = comments.map((c, i) => ({
  ...c,
  modStatus: i === 2 ? "Flagged" : "Approved",
  journalTitle: "Lost in the Labyrinth of Kyoto",
}));

export default function AdminComments() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState(allComments);

  const filtered = items.filter((c) => {
    const matchSearch = c.text.toLowerCase().includes(search.toLowerCase()) || c.authorName.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || c.modStatus === filter;
    return matchSearch && matchFilter;
  });

  const approve = (id: string) => setItems((prev) => prev.map((c) => c.id === id ? { ...c, modStatus: "Approved" } : c));
  const remove = (id: string) => setItems((prev) => prev.map((c) => c.id === id ? { ...c, modStatus: "Removed" } : c));
  const flag = (id: string) => setItems((prev) => prev.map((c) => c.id === id ? { ...c, modStatus: "Flagged" } : c));
  const deleteItem = (id: string) => setItems((prev) => prev.filter((c) => c.id !== id));

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {["All", "Approved", "Flagged", "Removed"].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === f ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-white"}`}>{f}</button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search comments..." className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-9 pr-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Comment</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Author</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden lg:table-cell">Journal</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden sm:table-cell">Date</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Status</th>
                  <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3 max-w-xs">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-300 text-sm line-clamp-2">{c.text}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <img src={c.authorAvatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                        <span className="text-gray-400 text-sm">{c.authorName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs hidden lg:table-cell line-clamp-1 max-w-[150px]">{c.journalTitle}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs hidden sm:table-cell">{c.timeAgo}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        c.modStatus === "Approved" ? "bg-green-500/10 text-green-400" :
                        c.modStatus === "Flagged" ? "bg-red-500/10 text-red-400" :
                        "bg-gray-500/10 text-gray-500"
                      }`}>{c.modStatus}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => approve(c.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-green-400 hover:bg-green-400/10 transition"><CheckCircle className="w-4 h-4" /></button>
                        <button onClick={() => flag(c.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-amber-400 hover:bg-amber-400/10 transition"><Flag className="w-4 h-4" /></button>
                        <button onClick={() => deleteItem(c.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="text-center py-12 text-gray-600">No comments found.</div>}
          </div>
        </div>
        <p className="text-gray-600 text-xs">{filtered.length} comments shown</p>
      </div>
    </AdminLayout>
  );
}
