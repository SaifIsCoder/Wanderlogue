import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Map,
  MessageSquare,
  BarChart3,
  Megaphone,
  Settings,
  Compass,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Shield,
} from "lucide-react";

const adminNavItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/journals", label: "Journals", icon: BookOpen },
  { href: "/admin/destinations", label: "Destinations", icon: Map },
  { href: "/admin/comments", label: "Comments", icon: MessageSquare },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (href: string, exact?: boolean) =>
    exact ? location.pathname === href : location.pathname.startsWith(href);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`flex flex-col bg-gray-900 border-r border-gray-800 transition-all duration-300 ${
          collapsed ? "w-16" : "w-60"
        } fixed top-0 left-0 h-full z-40`}
      >
        <div className={`flex items-center h-16 border-b border-gray-800 px-4 ${collapsed ? "justify-center" : "justify-between"}`}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              <span className="font-display text-white font-bold text-base">Admin Panel</span>
            </div>
          )}
          {collapsed && <Shield className="w-5 h-5 text-blue-400" />}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors ${collapsed ? "hidden" : ""}`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
        {collapsed && (
          <button onClick={() => setCollapsed(false)} className="mx-auto mt-2 p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {!collapsed && (
          <div className="px-4 py-3 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <img src="/compass.svg" alt="" className="w-8 h-8 rounded-full object-cover" />
              <div>
                <p className="text-white text-sm font-semibold">Wanderlogue</p>
                <p className="text-gray-500 text-xs">Administrator</p>
              </div>
            </div>
          </div>
        )}

        <nav className="flex-1 py-4 px-2 space-y-1">
          {adminNavItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                isActive(item.href, item.exact)
                  ? "bg-blue-600/20 text-blue-400 border border-blue-600/30"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              } ${collapsed ? "justify-center" : ""}`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="px-2 pb-4 border-t border-gray-800 pt-3 space-y-1">
          <Link to="/" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition-all ${collapsed ? "justify-center" : ""}`}>
            <Compass className="w-4 h-4" />
            {!collapsed && <span className="text-sm">View Site</span>}
          </Link>
          <button
            onClick={() => { navigate("/admin/login"); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all ${collapsed ? "justify-center" : ""}`}
          >
            <LogOut className="w-4 h-4" />
            {!collapsed && <span className="text-sm">Exit preview</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-60"}`}>
        <div className="sticky top-0 z-30 bg-white border-b border-gray-200 h-14 flex items-center justify-between px-6">
          <h2 className="font-semibold text-gray-800">
            {adminNavItems.find((n) => isActive(n.href, n.exact))?.label || "Admin"}
          </h2>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Shield className="w-3 h-3 text-blue-500" />
            Admin Dashboard
          </div>
        </div>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
