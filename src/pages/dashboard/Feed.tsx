import { toggleBookmark, useBookmarks } from "@/data/bookmarks";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { feedJournals, storiesData, suggestedTravelers } from "@/data/feed";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";

export default function DashboardFeed() {
  const bookmarks = useBookmarks();
  return (
    <DashboardLayout>
      <div className="flex gap-6">
        <div className="flex-1 min-w-0 max-w-xl space-y-6">
          {/* Stories */}
          <div className="bg-white rounded-2xl p-4 shadow-card border border-border/30">
            <div className="flex gap-3 overflow-x-auto pb-1">
              {storiesData.map(s => (
                <div key={s.id} className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer">
                  <div className={`w-14 h-14 rounded-full p-0.5 ${s.hasNew ? "bg-gradient-to-br from-coral to-orange-400" : "bg-border"}`}>
                    <img src={s.avatar} alt={s.name} className="w-full h-full rounded-full object-cover border-2 border-white" />
                  </div>
                  <span className="text-xs text-muted-foreground">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Feed Posts */}
          {feedJournals.map(j => (
            <div key={j.id} className="bg-white rounded-2xl shadow-card border border-border/30 overflow-hidden">
              <div className="flex items-center gap-3 p-4">
                <img src={j.travelerAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <Link to={`/traveler/${j.travelerUsername}`} className="font-semibold text-forest text-sm hover:text-coral">{j.travelerName}</Link>
                  <p className="text-xs text-muted-foreground">{j.flag} {j.destination} · {j.startDate}</p>
                </div>
              </div>
              <Link to={`/journal/${j.id}`}>
                <div className="photo-zoom h-56 overflow-hidden">
                  <img loading="lazy" decoding="async" src={j.coverPhoto} alt={j.title} className="w-full h-full object-cover" />
                </div>
              </Link>
              <div className="p-4">
                <Link to={`/journal/${j.id}`} className="font-display font-bold text-forest hover:text-coral transition-colors">{j.title}</Link>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{j.excerpt}</p>
                <div className="flex items-center gap-4 mt-3">
                  <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-coral"><Heart className="w-4 h-4" />{j.likes.toLocaleString()}</button>
                  <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-forest"><MessageCircle className="w-4 h-4" />{j.comments}</button>
                  <button className="flex items-center gap-1.5 text-sm text-muted-foreground"><Share2 className="w-4 h-4" /></button>
                  <button aria-label="Save journal" aria-pressed={bookmarks.includes(j.id)} onClick={() => toggleBookmark(j.id)} className="ml-auto text-muted-foreground hover:text-forest aria-pressed:text-forest">
                    <Bookmark className="w-4 h-4" fill={bookmarks.includes(j.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Sidebar */}
        <div className="hidden lg:block w-72 space-y-5">
          <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30">
            <h3 className="font-display font-bold text-forest mb-4">Suggested Travelers</h3>
            <div className="space-y-3">
              {suggestedTravelers.map(t => (
                <div key={t.id} className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-forest text-sm truncate">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.mutualFollowers} mutual</p>
                  </div>
                  <button className="px-3 py-1.5 rounded-xl bg-forest text-sand text-xs font-semibold hover:bg-forest-light">Follow</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
