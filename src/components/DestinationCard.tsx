import { Link } from "react-router-dom";
import { BookOpen, Users } from "lucide-react";
import type { Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
  variant?: "default" | "small";
}

export default function DestinationCard({ destination, variant = "default" }: DestinationCardProps) {
  if (variant === "small") {
    return (
      <Link to={`/destinations/${destination.id}`} className="group block">
        <div className="flex gap-3 items-center p-3 rounded-xl hover:bg-sand-light transition-colors">
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 photo-zoom">
            <img loading="lazy" decoding="async" src={destination.coverPhoto} alt={destination.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="font-semibold text-forest text-sm group-hover:text-coral transition-colors">
              {destination.flag} {destination.name}
            </p>
            <p className="text-xs text-muted-foreground">{destination.country}</p>
            <p className="text-xs text-coral font-medium mt-0.5">{destination.journalCount.toLocaleString()} journals</p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/destinations/${destination.id}`} className="group block">
      <div className="relative rounded-2xl overflow-hidden photo-zoom h-64 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
        <img
          loading="lazy"
          decoding="async"
          src={destination.coverPhoto}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-card" />

        {/* Content overlay */}
        <div className="absolute inset-0 p-4 flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">{destination.flag}</span>
            <div>
              <h3 className="font-display font-bold text-white text-lg leading-tight group-hover:text-sand transition-colors">
                {destination.name}
              </h3>
              <p className="text-sand/80 text-xs">{destination.country} · {destination.continent}</p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-xs text-sand/80">
                <BookOpen className="w-3 h-3" />
                {destination.journalCount.toLocaleString()}
              </span>
              <span className="flex items-center gap-1 text-xs text-sand/80">
                <Users className="w-3 h-3" />
                {destination.travelersCount.toLocaleString()}
              </span>
            </div>

            {/* Overlapping avatars */}
            <div className="flex -space-x-2">
              {destination.topTravelerAvatars.slice(0, 3).map((avatar, i) => (
                <img
                  loading="lazy"
                  decoding="async"
                  key={i}
                  src={avatar}
                  alt=""
                  className="w-7 h-7 rounded-full border-2 border-white/40 object-cover"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Explore button on hover */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="bg-coral text-white text-center py-2 rounded-xl text-sm font-semibold">
            Explore →
          </div>
        </div>
      </div>
    </Link>
  );
}
