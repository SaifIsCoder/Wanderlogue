import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import ProfileForm from "@/components/ProfileForm";

export default function DashboardSettings() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState("profile");

  return (
    <DashboardLayout>
      <div className="max-w-2xl">
        <div className="flex overflow-x-auto gap-4 border-b border-border mb-8">
          {["profile","account","privacy","notifications"].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`pb-3 px-2 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab===t?"border-forest text-forest":"border-transparent text-muted-foreground"}`}>{t}</button>
          ))}
        </div>
        {tab === "profile" && (
          <div className="space-y-5 bg-white rounded-2xl p-6 shadow-card border border-border/30">
            <div className="flex items-center gap-5">
              <div className="relative">
                <img src={user?.avatar} alt="" className="w-20 h-20 rounded-full object-cover border-2 border-sand/40" />
              </div>
              <div>
                <p className="font-display font-bold text-forest">{user?.name}</p>
                <p className="text-sm text-muted-foreground">@{user?.username}</p>
              </div>
            </div>
            <ProfileForm />
          </div>
        )}
        {tab === "privacy" && (
          <div className="space-y-4 bg-white rounded-2xl p-6 shadow-card border border-border/30">
            {[{label:"Default journal visibility",desc:"New journals are public by default"},{label:"Who can comment",desc:"Everyone can comment on your journals"},{label:"Show on discover feed",desc:"Your journals appear in the Explore feed"}].map(s => (
              <div key={s.label} className="flex items-start justify-between py-3 border-b border-border/20 last:border-0">
                <div><p className="font-semibold text-forest text-sm">{s.label}</p><p className="text-xs text-muted-foreground">{s.desc}</p></div>
                <button className="w-11 h-6 rounded-full bg-forest relative"><span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" /></button>
              </div>
            ))}
          </div>
        )}
        {tab === "notifications" && (
          <div className="space-y-3 bg-white rounded-2xl p-6 shadow-card border border-border/30">
            {["Likes on my journals","Comments on my journals","New followers","New journals from people I follow","Weekly newsletter"].map(label => (
              <div key={label} className="flex items-center justify-between py-3 border-b border-border/20 last:border-0">
                <p className="text-sm text-forest">{label}</p>
                <button className="w-11 h-6 rounded-full bg-forest relative"><span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" /></button>
              </div>
            ))}
          </div>
        )}
        {tab === "account" && (
          <div className="space-y-4 bg-white rounded-2xl p-6 shadow-card border border-border/30">
            <p className="text-sm">Your profile is stored in this browser and can be reopened after signing out.</p>
            <button onClick={logout} className="px-5 py-2.5 bg-forest text-sand rounded-xl font-semibold text-sm">Sign out</button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
