import { useState } from "react";
import { Search } from "lucide-react";
import { destinations } from "@/data/destinations";
import DestinationCard from "@/components/DestinationCard";
import Footer from "@/components/layout/Footer";

const continents = ["All", "Africa", "Asia", "Europe", "Americas", "Oceania"];

export default function Destinations() {
  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState("All");

  const filtered = destinations.filter(d => {
    if (continent !== "All" && d.continent !== continent) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.country.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const featured = destinations.find(d => d.featured) || destinations[0];

  return (
    <div className="min-h-screen pt-16">
      <section className="relative h-64 flex items-end pb-10">
        <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&h=500&fit=crop&auto=format&q=75" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/30 to-forest-dark/85" />
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="font-display text-4xl font-bold text-white mb-5">Explore Destinations</h1>
          <div className="max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search destinations..." className="w-full pl-11 pr-4 py-3 rounded-xl glass text-white placeholder:text-white/50 focus:outline-none text-sm" />
          </div>
        </div>
      </section>
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {continents.map(c => (
            <button key={c} onClick={() => setContinent(c)} className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${continent === c ? "bg-forest text-sand shadow-forest" : "bg-white border border-sand text-foreground/70 hover:border-forest"}`}>{c}</button>
          ))}
        </div>
        {/* Featured */}
        <div className="relative rounded-2xl overflow-hidden h-72 mb-10 photo-zoom shadow-card-hover">
          <img src={featured.coverPhoto} alt={featured.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-card" />
          <div className="absolute bottom-0 left-0 p-6">
            <span className="px-3 py-1 rounded-full bg-coral text-white text-xs font-bold mb-3 inline-block">⭐ Destination of the Week</span>
            <h2 className="font-display text-3xl font-bold text-white">{featured.flag} {featured.name}, {featured.country}</h2>
            <p className="text-sand/80 text-sm mt-1">{featured.journalCount.toLocaleString()} journals · {featured.travelersCount.toLocaleString()} travelers</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(d => <DestinationCard key={d.id} destination={d} />)}
        </div>
        {filtered.length === 0 && <div className="text-center py-20"><p className="text-muted-foreground">No destinations found</p></div>}
      </div>
      <Footer />
    </div>
  );
}
