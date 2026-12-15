import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Calendar, Globe, Heart, BookOpen, Users } from "lucide-react";
import { getTravelerByUsername } from "@/data/travelers";
import { getJournalsByTravelerId } from "@/data/journals";
import JournalCard from "@/components/JournalCard";
import Footer from "@/components/layout/Footer";

export default function TravelerProfile() {
  const { username } = useParams();
  const traveler = getTravelerByUsername(username || "miatravels");
  const journals = getJournalsByTravelerId(traveler.id);
  const [tab, setTab] = useState("journals");
  const [following, setFollowing] = useState(false);

  return (
    <div className="min-h-screen pt-16">
      <div className="relative h-64">
        <img src={traveler.coverPhoto} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-forest-dark/50" />
      </div>
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="relative -mt-16 mb-8 flex flex-col md:flex-row items-start md:items-end gap-5">
          <img src={traveler.avatar} alt={traveler.name} className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl" />
          <div className="flex-1">
            <h1 className="font-display text-3xl font-bold text-forest">{traveler.name}</h1>
            <p className="text-muted-foreground">@{traveler.username}</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{traveler.location}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />Joined {traveler.joinedDate}</span>
              <span className="px-3 py-1 rounded-full bg-sand text-forest text-xs font-semibold">{traveler.travelStyle}</span>
            </div>
          </div>
          <button onClick={() => setFollowing(!following)} className={`px-6 py-2.5 rounded-xl font-semibold transition-all ${following ? "bg-sand text-forest border border-sand-dark" : "bg-forest text-sand"}`}>
            {following ? "Following" : "Follow"}
          </button>
        </div>
        <p className="text-foreground/75 mb-6 max-w-2xl">{traveler.bio}</p>
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Journals", value: traveler.journals, icon: BookOpen },
            { label: "Countries", value: traveler.countries, icon: Globe },
            { label: "Likes", value: traveler.totalLikes.toLocaleString(), icon: Heart },
            { label: "Followers", value: traveler.followers.toLocaleString(), icon: Users },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-4 text-center shadow-card border border-border/30">
              <s.icon className="w-5 h-5 text-coral mx-auto mb-2" />
              <p className="font-display text-2xl font-bold text-forest">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-4 border-b border-border mb-8">
          {["journals", "countries", "about"].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`pb-3 px-2 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab === t ? "border-forest text-forest" : "border-transparent text-muted-foreground hover:text-forest"}`}>{t === "countries" ? "Countries Visited" : t === "about" ? "About" : "Published Journals"}</button>
          ))}
        </div>
        {tab === "journals" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {journals.map(j => <JournalCard key={j.id} journal={j} />)}
          </div>
        )}
        {tab === "countries" && (
          <div className="bg-white rounded-2xl p-6 shadow-card border border-border/30 mb-12">
            <div className="relative rounded-xl overflow-hidden h-64 bg-sand-light mb-5">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=400&fit=crop&auto=format&q=75" alt="Map" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-dark rounded-xl px-6 py-4 text-sand text-sm font-semibold">🌍 {traveler.countries} Countries Visited</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">{traveler.visitedCountries.map(c => <span key={c} className="px-3 py-1.5 rounded-full bg-sand-light text-forest text-sm font-medium">{c}</span>)}</div>
          </div>
        )}
        {tab === "about" && (
          <div className="bg-white rounded-2xl p-6 shadow-card border border-border/30 mb-12 space-y-5">
            <div><h3 className="font-display font-bold text-forest mb-2">Bio</h3><p className="text-foreground/75 text-sm leading-relaxed">{traveler.bio}</p></div>
            <div><h3 className="font-display font-bold text-forest mb-2">Travel Style</h3><span className="px-3 py-1 rounded-full bg-coral/10 text-coral text-sm font-semibold">{traveler.travelStyle}</span></div>
            <div><h3 className="font-display font-bold text-forest mb-3">Bucket List</h3><div className="flex flex-wrap gap-2">{traveler.bucketList.map(b => <span key={b} className="px-3 py-1 rounded-full bg-sand-light text-forest text-sm">✈️ {b}</span>)}</div></div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
