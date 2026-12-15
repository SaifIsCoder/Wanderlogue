export interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "new_journal";
  actorName: string;
  actorUsername: string;
  actorAvatar: string;
  message: string;
  journalTitle?: string;
  journalId?: string;
  timeAgo: string;
  isRead: boolean;
}

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "like",
    actorName: "Sophia Laurent",
    actorUsername: "sophialux",
    actorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "liked your journal",
    journalTitle: "Lost in the Temples of Kyoto",
    journalId: "1",
    timeAgo: "5 min ago",
    isRead: false,
  },
  {
    id: "n2",
    type: "comment",
    actorName: "Alex Rivera",
    actorUsername: "alexwanders",
    actorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "commented on your journal",
    journalTitle: "Lost in the Temples of Kyoto",
    journalId: "1",
    timeAgo: "1 hour ago",
    isRead: false,
  },
  {
    id: "n3",
    type: "follow",
    actorName: "Tom Mitchell",
    actorUsername: "tombackpacks",
    actorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "started following you",
    timeAgo: "3 hours ago",
    isRead: false,
  },
  {
    id: "n4",
    type: "new_journal",
    actorName: "Sophia Laurent",
    actorUsername: "sophialux",
    actorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "published a new journal",
    journalTitle: "Safari Days: Great Migration in the Serengeti",
    journalId: "8",
    timeAgo: "Yesterday",
    isRead: true,
  },
  {
    id: "n5",
    type: "like",
    actorName: "Jake Thompson",
    actorUsername: "jakesolos",
    actorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "liked your journal",
    journalTitle: "Medina Magic: 5 Days in Marrakech",
    journalId: "4",
    timeAgo: "Yesterday",
    isRead: true,
  },
  {
    id: "n6",
    type: "comment",
    actorName: "Emma Wilson",
    actorUsername: "emmawanders",
    actorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "replied to your comment",
    journalTitle: "Lost in the Temples of Kyoto",
    journalId: "1",
    timeAgo: "2 days ago",
    isRead: true,
  },
  {
    id: "n7",
    type: "follow",
    actorName: "Kai Nakamura",
    actorUsername: "kaitreks",
    actorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "started following you",
    timeAgo: "3 days ago",
    isRead: true,
  },
  {
    id: "n8",
    type: "new_journal",
    actorName: "Alex Rivera",
    actorUsername: "alexwanders",
    actorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    message: "published a new journal",
    journalTitle: "Iceland Ring Road: 9 Days, Infinite Wonder",
    journalId: "6",
    timeAgo: "1 week ago",
    isRead: true,
  },
];
