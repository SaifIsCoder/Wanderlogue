export interface Traveler {
  id: string;
  username: string;
  name: string;
  avatar: string;
  coverPhoto: string;
  bio: string;
  location: string;
  joinedDate: string;
  travelStyle: string;
  journals: number;
  countries: number;
  totalLikes: number;
  followers: number;
  following: number;
  website?: string;
  bucketList: string[];
  visitedCountries: string[];
}

export const travelers: Traveler[] = [
  {
    id: "1",
    username: "alexwanders",
    name: "Alex Rivera",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format&q=75",
    coverPhoto: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&h=400&fit=crop&auto=format&q=75",
    bio: "Adventure seeker & coffee addict. 47 countries down, the world to go. Living for sunsets and street food.",
    location: "Barcelona, Spain",
    joinedDate: "March 2021",
    travelStyle: "Adventure",
    journals: 34,
    countries: 47,
    totalLikes: 12450,
    followers: 8200,
    following: 340,
    website: "alexwanders.com",
    bucketList: ["Patagonia", "Antarctica", "Mongolia", "Faroe Islands"],
    visitedCountries: ["Spain","France","Italy","Japan","Thailand","Peru","Morocco","Iceland","Norway","Kenya"],
  },
  {
    id: "2",
    username: "miatravels",
    name: "Mia Chen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face&auto=format&q=75",
    coverPhoto: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop&auto=format&q=75",
    bio: "Cultural explorer & photographer. I chase authentic moments, not tourist traps. Currently obsessed with Southeast Asia.",
    location: "Singapore",
    joinedDate: "June 2020",
    travelStyle: "Cultural",
    journals: 56,
    countries: 62,
    totalLikes: 28900,
    followers: 15600,
    following: 890,
    website: "miachenphoto.com",
    bucketList: ["Bhutan", "Maldives", "Ethiopia", "New Zealand"],
    visitedCountries: ["Singapore","Vietnam","Cambodia","Laos","Myanmar","Indonesia","Philippines","India","Nepal","Sri Lanka"],
  },
  {
    id: "3",
    username: "tombackpacks",
    name: "Tom Mitchell",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format&q=75",
    coverPhoto: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&h=400&fit=crop&auto=format&q=75",
    bio: "Backpacker on a budget. Proving that travel doesn't have to cost a fortune. Hostel reviews & travel hacks.",
    location: "Melbourne, Australia",
    joinedDate: "January 2022",
    travelStyle: "Backpacker",
    journals: 22,
    countries: 31,
    totalLikes: 6780,
    followers: 4200,
    following: 560,
    bucketList: ["Silk Road", "Trans-Siberian Railway", "Patagonia"],
    visitedCountries: ["Australia","New Zealand","Fiji","Indonesia","Malaysia","Thailand","India","Nepal","Turkey","Greece"],
  },
  {
    id: "4",
    username: "sophialux",
    name: "Sophia Laurent",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face&auto=format&q=75",
    coverPhoto: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1200&h=400&fit=crop&auto=format&q=75",
    bio: "Luxury travel curator. Boutique hotels, private villas, and Michelin-starred dining. Life is too short for bad pillows.",
    location: "Paris, France",
    joinedDate: "August 2019",
    travelStyle: "Luxury",
    journals: 48,
    countries: 55,
    totalLikes: 35200,
    followers: 22100,
    following: 120,
    website: "sophialuxurytravel.com",
    bucketList: ["Maldives Overwater Villa", "Amalfi Coast", "Seychelles"],
    visitedCountries: ["France","Italy","Monaco","Switzerland","UAE","Maldives","Seychelles","Bali","Japan","USA"],
  },
  {
    id: "5",
    username: "jakesolos",
    name: "Jake Thompson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format&q=75",
    coverPhoto: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&h=400&fit=crop&auto=format&q=75",
    bio: "Solo traveler & digital nomad. Working remotely from 6 continents. Documenting the nomadic life.",
    location: "Always Somewhere New",
    joinedDate: "April 2020",
    travelStyle: "Solo",
    journals: 41,
    countries: 38,
    totalLikes: 9800,
    followers: 6700,
    following: 450,
    bucketList: ["North Korea (someday?)", "Yemen", "Greenland"],
    visitedCountries: ["Portugal","Spain","Georgia","Armenia","Colombia","Mexico","Vietnam","Japan","South Korea","Egypt"],
  },
];

export const getTravelerByUsername = (username: string) =>
  travelers.find((t) => t.username === username) || travelers[0];
