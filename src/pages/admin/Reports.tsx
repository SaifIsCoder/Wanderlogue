import AdminLayout from "@/components/layout/AdminLayout";
import { Download } from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";

const topDestinations = [
  { name: "Kyoto", journals: 3240 },
  { name: "Paris", journals: 2980 },
  { name: "Bali", journals: 2750 },
  { name: "New York", journals: 2400 },
  { name: "Santorini", journals: 2100 },
  { name: "Tokyo", journals: 1980 },
  { name: "Barcelona", journals: 1820 },
  { name: "Marrakech", journals: 1650 },
  { name: "Banff", journals: 1430 },
  { name: "Amalfi", journals: 1280 },
];

const userGrowth = [
  { month: "Jan", users: 3200 }, { month: "Feb", users: 4800 }, { month: "Mar", users: 6200 },
  { month: "Apr", users: 8900 }, { month: "May", users: 11400 }, { month: "Jun", users: 15800 },
  { month: "Jul", users: 19200 }, { month: "Aug", users: 24600 }, { month: "Sep", users: 30100 },
  { month: "Oct", users: 36800 }, { month: "Nov", users: 43200 }, { month: "Dec", users: 52800 },
];

const contentPerMonth = [
  { month: "Jan", journals: 420, comments: 1840 },
  { month: "Feb", journals: 580, comments: 2100 },
  { month: "Mar", journals: 720, comments: 2890 },
  { month: "Apr", journals: 910, comments: 3400 },
  { month: "May", journals: 1100, comments: 4200 },
  { month: "Jun", journals: 1340, comments: 5100 },
];

const topJournals = [
  { rank: 1, title: "Lost in the Labyrinth of Kyoto", author: "Mia Chen", likes: 12847, views: 98432 },
  { rank: 2, title: "Chasing Northern Lights in Iceland", author: "Jake Morrison", likes: 10293, views: 82100 },
  { rank: 3, title: "48 Hours in Marrakech", author: "Sofia Reyes", likes: 9871, views: 74530 },
  { rank: 4, title: "Santorini: Beyond the Instagram", author: "Emma Wilson", likes: 8654, views: 63200 },
  { rank: 5, title: "The Overland Trail: Patagonia", author: "Liam Walker", likes: 7823, views: 54890 },
  { rank: 6, title: "Solo in Tokyo: A Beginner's Guide", author: "Yuna Kim", likes: 7102, views: 49300 },
  { rank: 7, title: "Cycling Through Vietnam", author: "Carlos Rivera", likes: 6540, views: 44100 },
  { rank: 8, title: "Sacred Valley Peru", author: "Aisha Patel", likes: 5980, views: 39800 },
  { rank: 9, title: "Colosseum at Sunrise", author: "Marco Bianchi", likes: 5421, views: 35200 },
  { rank: 10, title: "Safari Diaries: Kenya", author: "Ben Torres", likes: 4890, views: 31500 },
];

export default function AdminReports() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-white font-semibold text-lg">Analytics & Reports</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-gray-400 hover:text-white text-sm transition">
            <Download className="w-4 h-4" />
            Export All CSV
          </button>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Top Destinations */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">Top 10 Destinations by Journals</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={topDestinations} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: "#9ca3af", fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                <Bar dataKey="journals" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* User Growth */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">User Growth (2024)</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content per month */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-white font-semibold mb-4">Content Published per Month</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={contentPerMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
              <Bar dataKey="journals" name="Journals" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="comments" name="Comments" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Journals Table */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
            <h3 className="text-white font-semibold">Top 10 Most Liked Journals</h3>
            <button className="flex items-center gap-1.5 text-gray-500 hover:text-white text-sm transition">
              <Download className="w-3.5 h-3.5" /> Export
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left text-gray-500 font-medium px-4 py-3">#</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Title</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden md:table-cell">Author</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3">Likes</th>
                  <th className="text-left text-gray-500 font-medium px-4 py-3 hidden sm:table-cell">Views</th>
                </tr>
              </thead>
              <tbody>
                {topJournals.map((j) => (
                  <tr key={j.rank} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-4 py-3 text-gray-600 font-mono text-xs">{String(j.rank).padStart(2, "0")}</td>
                    <td className="px-4 py-3 text-white font-medium max-w-xs truncate">{j.title}</td>
                    <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{j.author}</td>
                    <td className="px-4 py-3 text-red-400 font-medium">❤️ {j.likes.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{j.views.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
