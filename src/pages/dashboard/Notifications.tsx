import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { notifications as allNotifs } from "@/data/notifications";
import { Heart, MessageCircle, UserPlus, Map } from "lucide-react";

const icons: Record<string, React.ReactNode> = {
  like: <Heart className="w-4 h-4 text-coral" />,
  comment: <MessageCircle className="w-4 h-4 text-blue-500" />,
  follow: <UserPlus className="w-4 h-4 text-green-500" />,
  new_journal: <Map className="w-4 h-4 text-amber-500" />,
};

export default function DashboardNotifications() {
  const [notifs, setNotifs] = useState(allNotifs);
  const markAllRead = () => setNotifs(n => n.map(x => ({...x, isRead: true})));
  const unread = notifs.filter(n => !n.isRead).length;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-forest">Notifications {unread > 0 && <span className="ml-2 px-2.5 py-0.5 rounded-full bg-coral text-white text-sm">{unread}</span>}</h2>
        {unread > 0 && <button onClick={markAllRead} className="text-sm text-forest hover:text-coral font-semibold transition-colors">Mark all as read</button>}
      </div>
      <div className="max-w-2xl space-y-2">
        {notifs.map(n => (
          <div key={n.id} className={`flex items-start gap-4 p-4 rounded-2xl transition-all border ${n.isRead ? "bg-white border-border/20" : "bg-sand-light/60 border-sand"}`}>
            <div className="relative">
              <img src={n.actorAvatar} alt={n.actorName} className="w-11 h-11 rounded-full object-cover" />
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white border border-border flex items-center justify-center">
                {icons[n.type]}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm"><span className="font-semibold text-forest">{n.actorName}</span> <span className="text-foreground/70">{n.message}</span></p>
              {n.journalTitle && <p className="text-xs text-coral mt-0.5 truncate">"{n.journalTitle}"</p>}
              <p className="text-xs text-muted-foreground mt-1">{n.timeAgo}</p>
            </div>
            {!n.isRead && <div className="w-2 h-2 rounded-full bg-coral mt-1.5 flex-shrink-0" />}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
