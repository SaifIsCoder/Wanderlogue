import { Link } from "react-router-dom";
import { useState } from "react";
import { m } from "framer-motion";
import { Search, SlidersHorizontal, ChevronDown, TrendingUp, Award } from "lucide-react";
import { journals } from "@/data/journals";
import { destinations } from "@/data/destinations";
import { travelers } from "@/data/travelers";
import JournalCard from "@/components/JournalCard";
import DestinationCard from "@/components/DestinationCard";
import Footer from "@/components/layout/Footer";

const continents = ["All", "Africa", "Asia", "Europe", "Americas", "Oceania"];
const tripTypes = ["All", "Adventure", "Cultural", "Beach", "Business", "Solo", "Family"];
const sortOptions = ["Most Recent", "Most Liked", "Most Viewed"];

const trendingTags = [...new Set(journals.flatMap(journal => journal.tags))].slice(0, 15);
const continentById = new Map(destinations.map(d => [d.id, d.continent]));

export default function Explore() {
  const [search, setSearch] = useState("");
  const [continent, setContinent] = useState("All");
  const [tripType, setTripType] = useState("All");
  const [sortBy, setSortBy] = useState("Most Recent");
  const [visibleCount, setVisibleCount] = useState(6);

  const query = search.trim().toLowerCase();
  const filtered = journals.filter((j) => {
    if (continent !== "All" && continentById.get(j.destinationId) !== continent) return false;
    if (query && ![j.title, j.destination, j.country, j.travelerName, j.travelerUsername, ...j.tags].some(value => value.toLowerCase().includes(query))) return false;
    if (tripType !== "All" && j.tripType !== tripType) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Most Liked") return b.likes - a.likes;
    if (sortBy === "Most Viewed") return b.views - a.views;
    return Date.parse(b.startDate) - Date.parse(a.startDate);
  });

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative h-72 flex items-end pb-12 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&h=600&fit=crop&auto=format&q=75"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/40 to-forest-dark/80" />
        <div className="relative z-10 container mx-auto px-4 w-full">
          <h1 className="font-display text-4xl font-bold text-white mb-6">Discover Journals</h1>
          <div className="max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations, stories, travelers..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-coral/50 font-body text-sm"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container mx-auto px-4 py-10">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 items-center">
          {/* Continent */}
          <div className="flex flex-wrap gap-2">
            {continents.map((c) => (
              <button
                key={c}
                onClick={() => setContinent(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  continent === c
                    ? "bg-forest text-sand shadow-forest"
                    : "bg-white border border-sand text-foreground/70 hover:border-forest"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="h-8 w-px bg-border ml-2" />

          {/* Trip Type */}
          <div className="flex flex-wrap gap-2">
            {tripTypes.slice(1).map((t) => (
              <button
                key={t}
                onClick={() => setTripType(tripType === t ? "All" : t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  tripType === t
                    ? "bg-coral text-white"
                    : "bg-sand-light text-forest hover:bg-sand"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="ml-auto relative group">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-sand text-sm text-foreground/70 hover:border-forest transition-colors">
              <SlidersHorizontal className="w-4 h-4" />
              {sortBy}
              <ChevronDown className="w-3 h-3" />
            </button>
            <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-card-hover border border-sand/50 overflow-hidden z-10 hidden group-hover:block">
              {sortOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setSortBy(opt)}
                  className={`block w-full px-4 py-2.5 text-left text-sm hover:bg-sand-light transition-colors ${sortBy === opt ? "text-forest font-semibold" : "text-foreground/70"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Grid */}
          <div className="flex-1">
            <div className="masonry-grid">
              {sorted.slice(0, visibleCount).map((journal) => (
                <m.div
                  key={journal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="masonry-item"
                >
                  <JournalCard journal={journal} />
                </m.div>
              ))}
            </div>

            {visibleCount < sorted.length && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setVisibleCount((v) => v + 6)}
                  className="px-8 py-3 bg-forest text-sand rounded-2xl font-semibold hover:bg-forest-light transition-colors"
                >
                  Load More Stories
                </button>
              </div>
            )}

            {sorted.length === 0 && (
              <div className="text-center py-20">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-display text-xl text-forest mb-2">No journals found</h3>
                <p className="text-muted-foreground text-sm">Try adjusting your filters</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-72 space-y-6">
            {/* Trending Tags */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-coral" />
                <h3 className="font-display font-bold text-forest">Trending Tags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearch(search === tag ? "" : tag)}
                    className="px-3 py-1 rounded-full bg-sand-light text-forest text-xs font-medium hover:bg-sand transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Top Travelers */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-coral" />
                <h3 className="font-display font-bold text-forest">Top Travelers</h3>
                <span className="text-xs text-muted-foreground ml-auto">This Month</span>
              </div>
              <div className="space-y-3">
                {travelers.slice(0, 5).map((t, i) => (
                  <Link to={`/traveler/${t.username}`} key={t.id} className="flex items-center gap-3 hover:bg-sand-light p-2 rounded-xl transition-colors">
                    <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                    <img loading="lazy" src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-forest truncate">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.journals} journals</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Popular Destinations */}
            <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30">
              <h3 className="font-display font-bold text-forest mb-4">Popular Destinations</h3>
              <div className="space-y-1">
                {destinations.slice(0, 5).map((d) => (
                  <DestinationCard key={d.id} destination={d} variant="small" />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
