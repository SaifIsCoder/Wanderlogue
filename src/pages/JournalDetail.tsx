import { toggleBookmark, useBookmarks } from "@/data/bookmarks";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { m } from "framer-motion";
import {
  Heart, Bookmark, Share2, MapPin, Calendar, Clock, Users, DollarSign,
  MessageCircle, Send, ThumbsUp, ChevronRight, Sun, Cloud, CloudRain, Snowflake,
} from "lucide-react";
import { getJournalById, getJournalsByDestinationId } from "@/data/journals";
import { getTravelerByUsername } from "@/data/travelers";
import { getCommentsByJournalId } from "@/data/comments";
import JournalCard from "@/components/JournalCard";
import Footer from "@/components/layout/Footer";

const weatherIcons: Record<string, React.ReactNode> = {
  sunny: <Sun className="w-4 h-4 text-yellow-500" />,
  cloudy: <Cloud className="w-4 h-4 text-gray-400" />,
  rainy: <CloudRain className="w-4 h-4 text-blue-400" />,
  snowy: <Snowflake className="w-4 h-4 text-blue-300" />,
};

const moodEmoji: Record<string, string> = {
  Excited: "🤩",
  Relaxed: "😌",
  Adventurous: "🏔️",
  Tired: "😴",
  Amazed: "🤯",
};

const moodColor: Record<string, string> = {
  Excited: "bg-yellow-100 text-yellow-700",
  Relaxed: "bg-green-100 text-green-700",
  Adventurous: "bg-orange-100 text-orange-700",
  Tired: "bg-gray-100 text-gray-600",
  Amazed: "bg-purple-100 text-purple-700",
};

export default function JournalDetail() {
  const { id } = useParams();
  const journal = getJournalById(id || "1");
  const traveler = getTravelerByUsername(journal.travelerUsername);
  const comments = getCommentsByJournalId(journal.id);
  const relatedJournals = getJournalsByDestinationId(journal.destinationId).filter((j) => j.id !== journal.id).slice(0, 3);
  const [liked, setLiked] = useState(false);
  const bookmarked = useBookmarks().includes(journal.id);
  const [likeCount, setLikeCount] = useState(journal.likes);
  const [comment, setComment] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this journal link", url);
    }
  }
  const [following, setFollowing] = useState(false);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px]">
        <img src={journal.coverPhoto} alt={journal.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="container mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-2xl">{journal.flag}</span>
              <span className="text-sand/90 font-semibold">{journal.destination}, {journal.country}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-coral/80 text-white backdrop-blur-sm">
                {journal.tripType}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {journal.title}
            </h1>
            <p className="text-white/70 text-base max-w-2xl leading-relaxed">{journal.excerpt}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-10">
        {/* Traveler + Stats Row */}
        <div className="flex flex-col md:flex-row gap-6 mb-10">
          {/* Traveler Card */}
          <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30 flex items-start gap-4 flex-1">
            <img src={journal.travelerAvatar} alt={journal.travelerName} className="w-14 h-14 rounded-full object-cover border-2 border-sand/40" />
            <div className="flex-1 min-w-0">
              <Link to={`/traveler/${journal.travelerUsername}`} className="font-display font-bold text-forest hover:text-coral transition-colors">
                {journal.travelerName}
              </Link>
              <p className="text-muted-foreground text-xs mt-0.5">@{journal.travelerUsername} · {traveler.journals} journals · {traveler.countries} countries</p>
              <p className="text-sm text-foreground/70 mt-1.5 line-clamp-2">{traveler.bio}</p>
            </div>
            <button
              onClick={() => setFollowing(!following)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex-shrink-0 ${
                following ? "bg-sand text-forest border border-sand-dark" : "bg-forest text-sand hover:bg-forest-light"
              }`}
            >
              {following ? "Following" : "Follow"}
            </button>
          </div>

          {/* Stats Bar */}
          <div className="bg-white rounded-2xl p-5 shadow-card border border-border/30 flex flex-wrap gap-4 flex-1">
            {[
              { icon: MapPin, label: "Destination", value: journal.destination },
              { icon: Calendar, label: "Dates", value: `${journal.startDate}` },
              { icon: Clock, label: "Duration", value: journal.duration },
              { icon: Users, label: "Travelers", value: journal.travelersCount },
              { icon: DollarSign, label: "Budget", value: journal.budget },
            ].map((stat) => (
              <div key={stat.label} className="flex items-start gap-2 min-w-[120px]">
                <stat.icon className="w-4 h-4 text-coral mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-sm font-semibold text-forest">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Journal Entries Timeline */}
        {journal.entries.length > 0 && (
          <div className="mb-12">
            <h2 className="font-display text-2xl font-bold text-forest mb-8">Journal Entries</h2>
            <div className="relative timeline-line pl-10 space-y-8">
              {journal.entries.map((entry, i) => (
                <m.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  {/* Date badge */}
                  <div className="absolute -left-10 w-10 h-10 rounded-full bg-forest border-2 border-sand/30 flex items-center justify-center shadow-forest">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-card border border-border/30">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-xs text-muted-foreground bg-sand-light px-2 py-1 rounded-lg">{entry.date}</span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="w-3 h-3 text-coral" />
                        {entry.location}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${moodColor[entry.mood]}`}>
                        {moodEmoji[entry.mood]} {entry.mood}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        {weatherIcons[entry.weather]}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-forest mb-3">{entry.title}</h3>
                    <p className="text-foreground/75 text-sm leading-relaxed mb-5">{entry.story}</p>

                    {/* Photos */}
                    {entry.photos.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {entry.photos.map((photo, pi) => (
                          <div key={pi} className="aspect-video rounded-xl overflow-hidden photo-zoom">
                            <img loading="lazy" decoding="async" src={photo} alt="" className="w-full h-full object-cover" />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full bg-sand-light text-forest text-xs">#{tag}</span>
                      ))}
                    </div>
                  </div>
                </m.div>
              ))}
            </div>
          </div>
        )}

        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(journal.destination + ", " + journal.country)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mb-8 text-forest font-semibold hover:underline"
        >
          <MapPin className="w-4 h-4" /> View {journal.destination} on a map
        </a>

        {/* Engagement Bar */}
        <div className="flex flex-wrap gap-2 items-center justify-between py-4 border-y border-border/30 mb-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => { setLiked(!liked); setLikeCount(liked ? likeCount - 1 : likeCount + 1); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                liked ? "bg-coral text-white shadow-coral" : "bg-sand-light text-forest hover:bg-sand"
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? "fill-white" : ""}`} />
              {likeCount.toLocaleString()}
            </button>
            <button
              aria-pressed={bookmarked}
              onClick={() => toggleBookmark(journal.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                bookmarked ? "bg-forest text-sand" : "bg-sand-light text-forest hover:bg-sand"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-sand" : ""}`} />
              Save
            </button>
          </div>

          <button
            onClick={copyLink}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sand-light text-forest font-semibold text-sm hover:bg-sand transition-all"
          >
            <Share2 className="w-4 h-4" />
            {copied ? "Link copied" : "Copy link"}
          </button>
        </div>

        {/* Comments */}
        <div className="mb-12">
          <h2 className="font-display text-2xl font-bold text-forest mb-6">
            Comments ({journal.comments})
          </h2>

          {/* Comment Input */}
          <div className="flex gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-sand flex-shrink-0 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face&auto=format&q=75" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex gap-2">
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-forest/20 text-sm"
                />
                <button
                  onClick={() => setComment("")}
                  className="px-4 py-2.5 bg-forest text-sand rounded-xl hover:bg-forest-light transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Comment List */}
          <div className="space-y-5">
            {comments.map((c) => (
              <div key={c.id} className="flex gap-3">
                <img src={c.authorAvatar} alt={c.authorName} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1">
                  <div className="bg-sand-light rounded-2xl rounded-tl-none px-4 py-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-forest text-sm">{c.authorName}</span>
                      <span className="text-xs text-muted-foreground">{c.timeAgo}</span>
                    </div>
                    <p className="text-sm text-foreground/80">{c.text}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-1.5 px-2">
                    <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-coral transition-colors">
                      <ThumbsUp className="w-3 h-3" /> {c.likes}
                    </button>
                    <button className="text-xs text-muted-foreground hover:text-forest transition-colors">Reply</button>
                  </div>

                  {/* Replies */}
                  {c.replies?.map((reply) => (
                    <div key={reply.id} className="flex gap-3 mt-3 ml-4">
                      <img src={reply.authorAvatar} alt={reply.authorName} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                      <div className="flex-1 bg-sand-light/50 rounded-2xl rounded-tl-none px-4 py-2.5 border border-border/20">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-forest text-xs">{reply.authorName}</span>
                          <span className="text-xs text-muted-foreground">{reply.timeAgo}</span>
                        </div>
                        <p className="text-xs text-foreground/80">{reply.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Journals */}
        {relatedJournals.length > 0 && (
          <div>
            <h2 className="font-display text-2xl font-bold text-forest mb-6">
              More from {journal.destination}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedJournals.map((j) => (
                <JournalCard key={j.id} journal={j} />
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
