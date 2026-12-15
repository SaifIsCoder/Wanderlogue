import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { readJournals } from "@/data/localJournals";
import { Link } from "react-router-dom";
import { BookOpen, Globe, PenLine, Plus, Eye, Map } from "lucide-react";

export default function DashboardOverview() {
  const { user } = useAuth();
  const [journals] = useState(() => {
    try { return readJournals(); } catch { return null; }
  });
  const stats = [
    { icon: BookOpen, label: "Journals", value: journals?.length },
    { icon: Globe, label: "Destinations", value: journals && new Set(journals.map(j => j.destination)).size },
    { icon: PenLine, label: "Entries", value: journals?.reduce((count, j) => count + j.entries.length, 0) },
  ];
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-forest to-forest-light rounded-2xl p-6 text-sand flex items-center justify-between">
          <div>
            <p className="text-sand/70 text-sm">Welcome back,</p>
            <h2 className="font-display text-3xl font-bold break-all">{user?.name} ✈️</h2>
            <p className="text-sand/60 text-sm mt-1">Ready for your next adventure?</p>
          </div>
          <img src={user?.avatar} alt="" className="w-16 h-16 rounded-full border-3 border-sand/30 object-cover" />
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-4 shadow-card border border-border/30">
              <s.icon className="w-5 h-5 text-forest mb-2" />
              <p className="font-display text-2xl font-bold text-forest">{s.value ?? "—"}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30">
            <h3 className="font-display font-bold text-forest mb-4">Recent Journals</h3>
            {!journals && <p role="alert">Could not load your journals.</p>}
            {journals?.length === 0 && <p className="text-muted-foreground text-sm">Your journals will appear here.</p>}
            {journals?.slice(0, 5).map(j => (
              <Link key={j.id} className="block truncate py-2 text-forest hover:underline" to={`/dashboard/journals/${j.id}/edit`}>{j.title}</Link>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30">
            <h3 className="font-display font-bold text-forest mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-3">
              {[{ label: "New Journal Entry", href: "/dashboard/journals?new=1", icon: Plus, color: "bg-coral text-white" }, { label: "View My Profile", href: "/dashboard/settings", icon: Eye, color: "bg-forest text-sand" }, { label: "Explore Feed", href: "/dashboard/feed", icon: Map, color: "bg-sand text-forest" }].map(a => (
                <Link key={a.label} to={a.href} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 ${a.color}`}>
                  <a.icon className="w-4 h-4" />{a.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
