import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { travelers } from "@/data/travelers";
import { suggestedTravelers } from "@/data/feed";

export default function DashboardSocial() {
  const [tab, setTab] = useState("followers");
  const [following, setFollowing] = useState<string[]>([]);

  const toggleFollow = (id: string) => setFollowing(f => f.includes(id) ? f.filter(x=>x!==id) : [...f, id]);

  return (
    <DashboardLayout>
      <div className="flex gap-4 border-b border-border mb-6">
        {["followers","following","suggested"].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`pb-3 px-2 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab===t?"border-forest text-forest":"border-transparent text-muted-foreground"}`}>{t === "suggested" ? "Suggested" : t.charAt(0).toUpperCase()+t.slice(1)}</button>
        ))}
      </div>
      {(tab === "followers" || tab === "following") && (
        <div className="space-y-3 max-w-2xl">
          {travelers.map(t => (
            <div key={t.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-card border border-border/30 hover:shadow-card-hover transition-all">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-sand/40" />
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-forest">{t.name}</p>
                <p className="text-xs text-muted-foreground">@{t.username} · {t.journals} journals · {t.countries} countries</p>
              </div>
              <button onClick={() => toggleFollow(t.id)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${following.includes(t.id)?"bg-sand text-forest border border-sand-dark":"bg-forest text-sand hover:bg-forest-light"}`}>
                {following.includes(t.id) ? "Following" : "Follow"}
              </button>
            </div>
          ))}
        </div>
      )}
      {tab === "suggested" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
          {[...travelers, ...travelers.slice(0,2)].slice(0,6).map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-card border border-border/30 text-center hover:shadow-card-hover transition-all">
              <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-sand/40" />
              <p className="font-display font-bold text-forest">{t.name}</p>
              <p className="text-xs text-muted-foreground mb-3">@{t.username} · {t.travelStyle}</p>
              <button onClick={() => toggleFollow(t.id + i)} className={`w-full py-2 rounded-xl text-sm font-semibold transition-all ${following.includes(t.id+i)?"bg-sand text-forest border":"bg-forest text-sand hover:bg-forest-light"}`}>
                {following.includes(t.id+i) ? "Following ✓" : "Follow"}
              </button>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
