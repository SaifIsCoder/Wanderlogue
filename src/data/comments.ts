export interface Comment {
  id: string;
  journalId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  text: string;
  timeAgo: string;
  likes: number;
  replies?: Comment[];
}

export const comments: Comment[] = [
  {
    id: "c1",
    journalId: "1",
    authorName: "Emma Wilson",
    authorUsername: "emmawanders",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&crop=face&auto=format&q=75",
    text: "This is absolutely stunning, Mia! The way you described Fushimi Inari at dawn gave me literal chills. Going there next April and this has convinced me to wake up at 5am 😂",
    timeAgo: "2 hours ago",
    likes: 47,
    replies: [
      {
        id: "c1r1",
        journalId: "1",
        authorName: "Mia Chen",
        authorUsername: "miatravels",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face&auto=format&q=75",
        text: "Do it!! The 5am alarm is so worth it. You'll have the whole mountain practically to yourself 🌅",
        timeAgo: "1 hour ago",
        likes: 23,
      },
    ],
  },
  {
    id: "c2",
    journalId: "1",
    authorName: "Kai Nakamura",
    authorUsername: "kaitreks",
    authorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=60&h=60&fit=crop&crop=face&auto=format&q=75",
    text: "As a Japanese native, it genuinely warms my heart when visitors appreciate the depth of Kyoto beyond just the famous spots. Your writing captures the soul of the city beautifully.",
    timeAgo: "5 hours ago",
    likes: 89,
  },
  {
    id: "c3",
    journalId: "1",
    authorName: "Laura Gomez",
    authorUsername: "lauraglobetrots",
    authorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&h=60&fit=crop&crop=face&auto=format&q=75",
    text: "The bamboo grove section made me tear up a little. I visited 3 years ago and reading this brought it all back. Time to return! Thanks for the inspiration ✨",
    timeAgo: "1 day ago",
    likes: 61,
  },
  {
    id: "c4",
    journalId: "1",
    authorName: "Raj Patel",
    authorUsername: "rajexplores",
    authorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop&crop=face&auto=format&q=75",
    text: "Quick question — which machiya did you stay at in Gion? Looking for something authentic for my trip in October.",
    timeAgo: "2 days ago",
    likes: 12,
  },
  {
    id: "c5",
    journalId: "1",
    authorName: "Sophie Anderson",
    authorUsername: "sophieadventures",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&h=60&fit=crop&crop=face&auto=format&q=75",
    text: "Your photography is incredible! What camera/lens combo did you use for the temple shots? The golden hour light is perfect.",
    timeAgo: "3 days ago",
    likes: 34,
  },
];

export const getCommentsByJournalId = (journalId: string) =>
  comments.filter((c) => c.journalId === journalId);
