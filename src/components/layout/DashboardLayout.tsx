import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Map,
  Rss,
  Users,
  Bookmark,
  Bell,
  Settings,
  Compass,
  PenLine,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Plus,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { notifications } from "@/data/notifications";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/journals", label: "My Journals", icon: BookOpen },
  { href: "/dashboard/map", label: "My Trips Map", icon: Map },
  { href: "/dashboard/feed", label: "Explore Feed", icon: Rss },
  { href: "/dashboard/social", label: "Social", icon: Users },
  { href: "/dashboard/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const isActive = (href: string, exact?: boolean) =>
    exact ? location.pathname === href : location.pathname.startsWith(href);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={`hidden md:flex flex-col bg-forest border-r border-forest-light/20 transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        } fixed top-0 left-0 h-full z-40`}
      >
        {/* Logo */}
        <div className={`flex items-center h-16 border-b border-forest-light/20 px-4 ${collapsed ? "justify-center" : "justify-between"}`}>
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-sand" />
              <span className="font-display text-lg font-bold text-sand">Wanderlogue</span>
            </Link>
          )}
          {collapsed && <Compass className="w-5 h-5 text-sand" />}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-lg hover:bg-forest-light/30 transition-colors text-sand/60 hover:text-sand ${collapsed ? "hidden" : ""}`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="mx-auto mt-2 p-1.5 rounded-lg hover:bg-forest-light/30 transition-colors text-sand/60 hover:text-sand"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* User */}
        {!collapsed && (
          <div className="px-4 py-4 border-b border-forest-light/20">
            <div className="flex items-center gap-3">
              <img src={user?.avatar} alt={user?.name} className="w-9 h-9 rounded-full object-cover border-2 border-sand/30" />
              <div className="overflow-hidden">
                <p className="text-sand text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-sand/50 text-xs truncate">@{user?.username}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group relative ${
                isActive(item.href, item.exact)
                  ? "bg-sand/15 text-sand"
                  : "text-sand/60 hover:bg-forest-light/30 hover:text-sand"
              } ${collapsed ? "justify-center" : ""}`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
              {item.href === "/dashboard/notifications" && unreadCount > 0 && (
                <span className={`${collapsed ? "absolute top-1 right-1" : "ml-auto"} w-5 h-5 rounded-full bg-coral text-white text-xs flex items-center justify-center font-bold`}>
                  {unreadCount}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* New Entry FAB */}
        <div className="px-3 pb-4">
          <Link
            to="/dashboard/journals?new=1"
            className={`flex items-center gap-2 px-3 py-3 bg-coral hover:bg-coral-dark rounded-xl text-white font-semibold text-sm transition-colors shadow-coral ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <Plus className="w-4 h-4 flex-shrink-0" />
            {!collapsed && "New Journal"}
          </Link>
        </div>

        {/* Logout */}
        <div className="px-2 pb-4 border-t border-forest-light/20 pt-3">
          <button
            onClick={() => { logout(); navigate("/"); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sand/50 hover:text-coral hover:bg-coral/10 transition-all ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <LogOut className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span className="text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 min-w-0 transition-all duration-300 ${collapsed ? "md:ml-16" : "md:ml-64"}`}>
        {/* Top bar */}
        <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-sand/30 h-14 flex items-center justify-between px-6">
          <div>
            <h2 className="font-display font-semibold text-forest text-lg">
              {navItems.find((n) => isActive(n.href, n.exact))?.label || "Dashboard"}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard/notifications"
              className="relative p-2 rounded-lg hover:bg-sand-light transition-colors text-foreground/60"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-coral" />
              )}
            </Link>
            <Link to="/dashboard/settings" aria-label="Profile settings"><img src={user?.avatar} alt="" className="w-8 h-8 rounded-full object-cover" /></Link>
          </div>
        </div>

        <div className="p-4 sm:p-6 mobile-bottom-pad">{children}</div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-sand/30 flex items-center justify-around px-2 h-16">
        {navItems.slice(0, 5).map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              isActive(item.href, item.exact) ? "text-forest" : "text-foreground/40"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium">{item.label.split(" ")[0]}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
