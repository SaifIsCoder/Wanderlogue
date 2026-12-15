import { useBookmarks } from "@/data/bookmarks";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { journals } from "@/data/journals";
import { Bookmark, Compass } from "lucide-react";
import JournalCard from "@/components/JournalCard";
import { Link } from "react-router-dom";

export default function DashboardBookmarks() {
  const savedIds = useBookmarks();
  const bookmarked = journals.filter(journal => savedIds.includes(journal.id));
  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-forest">Saved Journals</h2>
        <span className="text-sm text-muted-foreground">{bookmarked.length} saved</span>
      </div>
      {bookmarked.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bookmarked.map(j => <JournalCard key={j.id} journal={j} />)}
        </div>
      ) : (
        <div className="text-center py-24">
          <Bookmark className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="font-display text-xl text-forest mb-2">No bookmarks yet</h3>
          <p className="text-muted-foreground text-sm mb-6">Save journals you want to read later</p>
          <Link to="/explore" className="inline-flex items-center gap-2 px-6 py-3 bg-forest text-sand rounded-xl font-semibold hover:bg-forest-light">
            <Compass className="w-4 h-4" /> Explore Journals
          </Link>
        </div>
      )}
    </DashboardLayout>
  );
}
