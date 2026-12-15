import AdminLayout from "@/components/layout/AdminLayout";
import { Users, BookOpen, Globe, TrendingUp, ArrowUpRight } from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const userGrowth = [
  { month: "Jan", users: 3200 },
  { month: "Feb", users: 4100 },
  { month: "Mar", users: 5800 },
  { month: "Apr", users: 7200 },
  { month: "May", users: 9400 },
  { month: "Jun", users: 11200 },
  { month: "Jul", users: 14500 },
  { month: "Aug", users: 18900 },
  { month: "Sep", users: 22300 },
  { month: "Oct", users: 28100 },
  { month: "Nov", users: 34500 },
  { month: "Dec", users: 42000 },
];

const journalsByMonth = [
  { month: "Jan", journals: 420 },
  { month: "Feb", journals: 580 },
  { month: "Mar", journals: 720 },
  { month: "Apr", journals: 910 },
  { month: "May", journals: 1100 },
  { month: "Jun", journals: 1340 },
  { month: "Jul", journals: 1580 },
  { month: "Aug", journals: 1920 },
  { month: "Sep", journals: 2100 },
  { month: "Oct", journals: 2480 },
  { month: "Nov", journals: 2850 },
  { month: "Dec", journals: 3200 },
];

const tripTypes = [
  { name: "Adventure", value: 32 },
  { name: "Cultural", value: 28 },
  { name: "Beach", value: 20 },
  { name: "Business", value: 8 },
  { name: "Solo", value: 7 },
  { name: "Family", value: 5 },
];
const PIE_COLORS = ["#3b82f6", "#8b5cf6", "#f59e0b", "#10b981", "#f43f5e", "#6366f1"];

const recentSignups = [
  { id: 1, name: "Luna Park", username: "lunaexplores", email: "luna@example.com", journals: 0, joined: "2 hours ago", status: "Active" },
  { id: 2, name: "Carlos Rivera", username: "carlostreks", email: "carlos@example.com", journals: 2, joined: "5 hours ago", status: "Active" },
  { id: 3, name: "Yuki Tanaka", username: "yukiwanders", email: "yuki@example.com", journals: 0, joined: "1 day ago", status: "Active" },
  { id: 4, name: "Aisha Patel", username: "aishaglobal", email: "aisha@example.com", journals: 1, joined: "2 days ago", status: "Active" },
  { id: 5, name: "Marco Bianchi", username: "marcoroams", email: "marco@example.com", journals: 3, joined: "3 days ago", status: "Active" },
];

const statCards = [
  { label: "Total Users", value: "52,847", change: "+12.4%", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { label: "Total Journals", value: "184,293", change: "+8.7%", icon: BookOpen, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  { label: "Countries Covered", value: "142", change: "+3", icon: Globe, color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
  { label: "Monthly Active Users", value: "31,200", change: "+18.2%", icon: TrendingUp, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
];

export default function AdminOverview() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((s) => (
            <div key={s.label} className={`rounded-2xl border p-5 ${s.bg}`}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm font-medium">{s.label}</span>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <div className="flex items-center gap-1 mt-1">
                <ArrowUpRight className="w-3 h-3 text-green-400" />
                <span className="text-green-400 text-xs font-medium">{s.change} this month</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* User Growth */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">User Growth</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Journals Published */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">Journals Published</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={journalsByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="month" tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                <Bar dataKey="journals" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie + Table row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Trip Types */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">Trip Types Distribution</h3>
            <div className="flex items-center gap-4">
              <div className="w-[180px] h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={tripTypes} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                      {tripTypes.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2">
                {tripTypes.map((t, i) => (
                  <div key={t.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                      <span className="text-gray-400 text-sm">{t.name}</span>
                    </div>
                    <span className="text-white text-sm font-medium">{t.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Signups */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
            <h3 className="text-white font-semibold mb-4">Recent Sign-ups</h3>
            <div className="space-y-3">
              {recentSignups.map((u) => (
                <div key={u.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {u.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{u.name}</p>
                    <p className="text-gray-500 text-xs">@{u.username}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{u.status}</span>
                    <p className="text-gray-600 text-xs mt-0.5">{u.joined}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
