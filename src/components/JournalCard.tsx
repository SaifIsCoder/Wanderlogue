import { toggleBookmark, useBookmarks } from "@/data/bookmarks";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Bookmark, Eye, MapPin } from "lucide-react";
import { useState } from "react";
import type { Journal } from "@/data/journals";

interface JournalCardProps {
  journal: Journal;
  variant?: "default" | "compact" | "horizontal";
}

export default function JournalCard({ journal, variant = "default" }: JournalCardProps) {
  const [liked, setLiked] = useState(journal.isLiked || false);
  const bookmarked = useBookmarks().includes(journal.id);
  const [likeCount, setLikeCount] = useState(journal.likes);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleBookmark(journal.id);
  };

  if (variant === "compact") {
    return (
      <Link to={`/journal/${journal.id}`} className="group block">
        <div className="flex gap-3 items-start p-3 rounded-xl hover:bg-sand-light transition-colors">
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 photo-zoom">
            <img loading="lazy" decoding="async" src={journal.coverPhoto.replace("w=1200&h=700", "w=144&h=144")} alt={journal.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-forest text-sm line-clamp-2 group-hover:text-coral transition-colors">
              {journal.title}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {journal.flag} {journal.destination}
            </p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-coral flex items-center gap-1">
                <Heart className="w-3 h-3" /> {likeCount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/journal/${journal.id}`} className="group block">
      <div className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border/30">
        {/* Cover Photo */}
        <div className="relative photo-zoom h-52 overflow-hidden">
          <img
            loading="lazy"
            decoding="async"
            src={journal.coverPhoto.replace("w=1200&h=700", "w=760&h=440")}
            alt={journal.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-card" />

          {/* Trip Type Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-forest/80 text-sand backdrop-blur-sm">
              {journal.tripType}
            </span>
          </div>

          {/* Bookmark */}
          <button
            aria-label="Save journal"
            aria-pressed={bookmarked}
            onClick={handleBookmark}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50 transition-colors"
          >
            <Bookmark
              className={`w-4 h-4 ${bookmarked ? "fill-sand text-sand" : "text-white"}`}
            />
          </button>

          {/* Destination */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-1.5">
              <span className="text-xl">{journal.flag}</span>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-sand/90" />
                <span className="text-sand text-sm font-semibold">{journal.destination}, {journal.country}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-display font-bold text-forest text-base leading-snug mb-2 group-hover:text-coral transition-colors line-clamp-2">
            {journal.title}
          </h3>
          <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3">
            {journal.excerpt}
          </p>

          {/* Traveler */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                loading="lazy"
                decoding="async"
                src={journal.travelerAvatar}
                alt={journal.travelerName}
                className="w-7 h-7 rounded-full object-cover border-2 border-sand/40"
              />
              <div>
                <p className="text-xs font-semibold text-forest">{journal.travelerName}</p>
                <p className="text-xs text-muted-foreground">{journal.startDate}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-coral transition-colors"
              >
                <Heart className={`w-3.5 h-3.5 ${liked ? "fill-coral text-coral" : ""}`} />
                <span>{likeCount.toLocaleString()}</span>
              </button>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{journal.comments}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Eye className="w-3.5 h-3.5" />
                <span>{(journal.views / 1000).toFixed(1)}k</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
