import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { Search, Download, Eye, Ban, Trash2, CheckCircle, XCircle } from "lucide-react";

const mockUsers = [
  { id: "1", name: "Mia Chen", username: "miatravels", email: "mia@wanderlogue.com", journals: 14, joined: "Jan 12, 2023", status: "Active", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "2", name: "Jake Morrison", username: "jakeroams", email: "jake@example.com", journals: 8, joined: "Mar 5, 2023", status: "Active", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "3", name: "Sofia Reyes", username: "sofiawanders", email: "sofia@example.com", journals: 22, joined: "Feb 18, 2023", status: "Active", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "4", name: "Liam Walker", username: "liamexplores", email: "liam@example.com", journals: 3, joined: "May 30, 2023", status: "Suspended", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "5", name: "Aida Kovacs", username: "aidatreks", email: "aida@example.com", journals: 17, joined: "Apr 14, 2023", status: "Active", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "6", name: "Marcus Bell", username: "marcusbell", email: "marcus@example.com", journals: 6, joined: "Jun 22, 2023", status: "Active", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "7", name: "Yuna Kim", username: "yunatravel", email: "yuna@example.com", journals: 11, joined: "Jul 9, 2023", status: "Active", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
  { id: "8", name: "Ben Torres", username: "benexplorer", email: "ben@example.com", journals: 0, joined: "Aug 1, 2023", status: "Suspended", avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=40&h=40&fit=crop&crop=face&auto=format&q=75" },
];

export default function AdminUsers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [users, setUsers] = useState(mockUsers);

  const filtered = users.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || u.status === filter;
    return matchSearch && matchFilter;
  });

  const toggleStatus = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" } : u));
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2">
            {["All", "Active", "Suspended"].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === f ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-white"}`}>{f}</button>
            ))}
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-9 pr-4 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-800 border border-gray-700 rounded-xl text-gray-400 hover:text-white text-sm transition">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-500 font-medium px-4 py-3">User</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Email</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden sm:table-cell">Journals</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden lg:table-cell">Joined</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Status</th>
                  <th className="text-right text-gray-500 font-medium px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={u.avatar} alt="" className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                        <div>
                          <p className="text-white font-medium">{u.name}</p>
                          <p className="text-gray-500 text-xs">@{u.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{u.email}</td>
                    <td className="px-4 py-3 text-gray-300 hidden sm:table-cell">{u.journals}</td>
                    <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{u.joined}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${u.status === "Active" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                        {u.status === "Active" ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-400/10 transition"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => toggleStatus(u.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-amber-400 hover:bg-amber-400/10 transition"><Ban className="w-4 h-4" /></button>
                        <button onClick={() => deleteUser(u.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-600">No users found.</div>
            )}
          </div>
        </div>
        <p className="text-gray-600 text-xs">{filtered.length} users shown</p>
      </div>
    </AdminLayout>
  );
}
