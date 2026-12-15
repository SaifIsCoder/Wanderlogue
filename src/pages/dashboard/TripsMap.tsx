import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { readJournals } from "@/data/localJournals";

export default function DashboardTripsMap() {
  const [places] = useState(() => {
    try {
      return [...new Set(readJournals().map(journal => journal.destination))];
    } catch {
      return null;
    }
  });

  return (
    <DashboardLayout>
      <div className="relative rounded-2xl overflow-hidden h-52 bg-forest mb-6">
        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=400&fit=crop&auto=format&q=75" alt="" className="w-full h-full object-cover opacity-40" />
        <h2 className="absolute bottom-6 left-6 text-3xl font-bold text-white">My destinations</h2>
      </div>
      {!places && <p role="alert">Could not read journals from this browser.</p>}
      {places?.length === 0 && <Link className="underline text-forest" to="/dashboard/journals?new=1">Create a journal to add your first destination</Link>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {places?.map(place => (
          <a key={place} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`}
            target="_blank" rel="noopener noreferrer"
            className="bg-white rounded-xl p-5 shadow-card text-forest hover:underline flex gap-2 items-center">
            <MapPin className="text-coral shrink-0" />
            <span className="truncate">View {place} on a map</span>
          </a>
        ))}
      </div>
    </DashboardLayout>
  );
}
