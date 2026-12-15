import { journals } from "./journals";

export const feedJournals = journals.slice(0, 6);

export const storiesData = [
  {
    id: "s1",
    username: "sophialux",
    name: "Sophia",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    hasNew: true,
  },
  {
    id: "s2",
    username: "alexwanders",
    name: "Alex",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    hasNew: true,
  },
  {
    id: "s3",
    username: "tombackpacks",
    name: "Tom",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    hasNew: false,
  },
  {
    id: "s4",
    username: "jakesolos",
    name: "Jake",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    hasNew: true,
  },
  {
    id: "s5",
    username: "emmawanders",
    name: "Emma",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    hasNew: false,
  },
];

export const suggestedTravelers = [
  {
    id: "sg1",
    username: "kaitreks",
    name: "Kai Nakamura",
    avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    journals: 18,
    mutualFollowers: 3,
  },
  {
    id: "sg2",
    username: "lauraglobetrots",
    name: "Laura Gomez",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    journals: 25,
    mutualFollowers: 7,
  },
  {
    id: "sg3",
    username: "rajexplores",
    name: "Raj Patel",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    journals: 12,
    mutualFollowers: 2,
  },
];
