import { Link, useParams } from "react-router-dom";
import { Calendar, Clock, BookOpen, Users, MapPin, CheckCircle } from "lucide-react";
import { getDestinationById, getNearbyDestinations } from "@/data/destinations";
import { getJournalsByDestinationId } from "@/data/journals";
import { travelers } from "@/data/travelers";
import JournalCard from "@/components/JournalCard";
import DestinationCard from "@/components/DestinationCard";
import Footer from "@/components/layout/Footer";

export default function DestinationDetail() {
  const { id } = useParams();
  const dest = getDestinationById(id || "1");
  const journals = getJournalsByDestinationId(dest.id);
  const nearby = getNearbyDestinations(dest.id, 4);

  return (
    <div className="min-h-screen pt-16">
      <div className="relative h-80">
        <img src={dest.coverPhoto} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 container mx-auto max-w-5xl">
          <span className="text-4xl mr-3">{dest.flag}</span>
          <h1 className="font-display text-5xl font-bold text-white inline">{dest.name}</h1>
          <p className="text-sand/80 mt-2 text-lg">{dest.country} · {dest.continent}</p>
        </div>
      </div>
      <div className="container mx-auto px-4 max-w-5xl py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: BookOpen, label: "Journals", value: dest.journalCount.toLocaleString() },
            { icon: Users, label: "Travelers", value: dest.travelersCount.toLocaleString() },
            { icon: Calendar, label: "Best Season", value: dest.bestSeason },
            { icon: Clock, label: "Avg Duration", value: dest.avgDuration },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-4 shadow-card border border-border/30 text-center">
              <s.icon className="w-5 h-5 text-coral mx-auto mb-2" />
              <p className="font-display text-xl font-bold text-forest">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-forest mb-3">About {dest.name}</h2>
              <p className="text-foreground/75 leading-relaxed">{dest.description}</p>
            </div>
            <div className="bg-sand-light rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-forest mb-4">Travel Tips</h3>
              <ul className="space-y-3">
                {dest.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle className="w-4 h-4 text-forest mt-0.5 flex-shrink-0" />{tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-forest mb-3">Top Travelers</h3>
            <div className="space-y-3">
              {travelers.slice(0, 5).map(t => (
                <Link to={`/traveler/${t.username}`} key={t.id} className="flex items-center gap-3 p-3 rounded-xl bg-white hover:bg-sand-light transition-colors shadow-sm border border-border/20">
                  <img loading="lazy" src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-forest text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.journals} journals</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        {journals.length > 0 && (
          <div className="mb-12">
            <h2 className="font-display text-2xl font-bold text-forest mb-6">Top Journals from {dest.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {journals.slice(0, 6).map(j => <JournalCard key={j.id} journal={j} />)}
            </div>
          </div>
        )}
        <div>
          <h2 className="font-display text-2xl font-bold text-forest mb-6">Nearby Destinations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {nearby.map(d => <DestinationCard key={d.id} destination={d} />)}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
