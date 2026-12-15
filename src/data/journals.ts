export interface JournalEntry {
  id: string;
  date: string;
  location: string;
  title: string;
  story: string;
  photos: string[];
  mood: "Excited" | "Relaxed" | "Adventurous" | "Tired" | "Amazed";
  weather: "sunny" | "rainy" | "cloudy" | "snowy";
  tags: string[];
}

export interface Journal {
  id: string;
  title: string;
  travelerId: string;
  travelerUsername: string;
  travelerName: string;
  travelerAvatar: string;
  destination: string;
  destinationId: string;
  country: string;
  flag: string;
  tripType: "Adventure" | "Cultural" | "Beach" | "Business" | "Solo" | "Family";
  coverPhoto: string;
  excerpt: string;
  startDate: string;
  endDate: string;
  duration: string;
  travelersCount: number;
  budget: string;
  likes: number;
  comments: number;
  views: number;
  bookmarks: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  privacy: "Public" | "Private" | "Friends Only";
  status: "Published" | "Draft";
  entries: JournalEntry[];
  tags: string[];
}

export const journals: Journal[] = [
  {
    id: "1",
    title: "Lost in the Temples of Kyoto",
    travelerId: "2",
    travelerUsername: "miatravels",
    travelerName: "Mia Chen",
    travelerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Kyoto",
    destinationId: "1",
    country: "Japan",
    flag: "🇯🇵",
    tripType: "Cultural",
    coverPhoto: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "Cherry blossoms drifted like pink snow through Maruyama Park as I sipped matcha in a 300-year-old teahouse. Every step in Kyoto felt like walking through a living museum...",
    startDate: "April 1, 2024",
    endDate: "April 8, 2024",
    duration: "7 days",
    travelersCount: 2,
    budget: "$1,800",
    likes: 2847,
    comments: 143,
    views: 18900,
    bookmarks: 634,
    privacy: "Public",
    status: "Published",
    tags: ["Japan", "Culture", "Temples", "Cherry Blossoms", "Food"],
    entries: [
      {
        id: "e1",
        date: "April 1, 2024",
        location: "Gion District, Kyoto",
        title: "Arrival in the Ancient Capital",
        story: "Stepping off the Shinkansen at Kyoto Station felt like time travel. The city greeted us with the scent of cherry blossoms and the distant clang of temple bells. We dropped our bags at a traditional machiya townhouse in Gion — wooden beams, tatami floors, and a tiny stone garden out back. The narrow cobblestone lanes of Hanamikoji Street were just minutes away, where geisha in full kimono floated past lantern-lit teahouses as dusk fell. We ate at a tiny izakaya that had no English menu, ordered by pointing, and ate the best skewers of our lives.",
        photos: [
          "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&h=400&fit=crop&auto=format&q=75",
        ],
        mood: "Excited",
        weather: "cloudy",
        tags: ["Gion", "Arrival", "Food", "Geisha"],
      },
      {
        id: "e2",
        date: "April 2, 2024",
        location: "Fushimi Inari Taisha",
        title: "10,000 Torii Gates at Dawn",
        story: "We set our alarms for 5:15am. Madness, we thought, dragging ourselves up in the cold dark. But as we began the hike through the thousands of vermillion torii gates as first light filtered through, with no one but a few crows and the distant toll of a bell... it was completely worth it. The gates stretch 4km up the mountain, each donated by a business wishing for prosperity. The higher we climbed, the more surreal it became — shrines, fox statues, moss-covered stone, and at the summit, a view of Kyoto spreading out below like a detailed miniature.",
        photos: [
          "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=600&h=400&fit=crop&auto=format&q=75",
        ],
        mood: "Amazed",
        weather: "sunny",
        tags: ["Shrine", "Hiking", "Sunrise", "Photography"],
      },
      {
        id: "e3",
        date: "April 5, 2024",
        location: "Arashiyama Bamboo Grove",
        title: "Walking Through the Bamboo Cathedral",
        story: "The bamboo grove at Arashiyama is one of those places you've seen in a thousand photos and think it can't possibly live up to expectations. It does. The stalks tower 20 meters above you, creaking softly in the wind, diffusing the sunlight into pale gold. We arrived by bicycle, pedaling along the river just as the morning mist lifted off the water. Afterwards we found Tenryu-ji temple garden, sat by the pond, and watched koi the size of cats drift languidly through the water. A Zen moment in the fullest sense.",
        photos: [
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1519817914152-22d216bb9170?w=600&h=400&fit=crop&auto=format&q=75",
        ],
        mood: "Relaxed",
        weather: "sunny",
        tags: ["Bamboo", "Cycling", "Zen", "Garden"],
      },
    ],
  },
  {
    id: "2",
    title: "Chasing Sunsets in Santorini",
    travelerId: "4",
    travelerUsername: "sophialux",
    travelerName: "Sophia Laurent",
    travelerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Santorini",
    destinationId: "2",
    country: "Greece",
    flag: "🇬🇷",
    tripType: "Beach",
    coverPhoto: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "The moment the sun dissolved into the Aegean as we sat on our terrace in Oia, glasses of Assyrtiko catching the last amber light — I understood why this island has captivated the world for centuries...",
    startDate: "June 10, 2024",
    endDate: "June 16, 2024",
    duration: "6 days",
    travelersCount: 2,
    budget: "$4,200",
    likes: 5621,
    comments: 287,
    views: 34200,
    bookmarks: 1230,
    privacy: "Public",
    status: "Published",
    tags: ["Greece", "Islands", "Sunset", "Beach", "Romance"],
    entries: [
      {
        id: "e4",
        date: "June 10, 2024",
        location: "Oia, Santorini",
        title: "First Steps on the Caldera's Edge",
        story: "Our villa in Oia clung to the caldera rim with a private infinity pool gazing out over the volcanic crater filled with impossible blue water. Santorini arrives as it should — by small propeller plane, banking steeply so the entire island fills the window like a white and blue illustration. The village of Oia is a warren of staircases, blooming bougainvillea, and boutiques selling olive oil soap. We found a table at a cliff-edge taverna and ordered grilled octopus fresh from the morning catch.",
        photos: [
          "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&h=400&fit=crop&auto=format&q=75",
        ],
        mood: "Relaxed",
        weather: "sunny",
        tags: ["Oia", "Villa", "Caldera", "Food"],
      },
    ],
  },
  {
    id: "3",
    title: "Wild Patagonia: The W Trek",
    travelerId: "1",
    travelerUsername: "alexwanders",
    travelerName: "Alex Rivera",
    travelerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Patagonia",
    destinationId: "4",
    country: "Chile",
    flag: "🇨🇱",
    tripType: "Adventure",
    coverPhoto: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "Day three on the W Trek. Legs burning, pack digging into my shoulders, wind threatening to knock me off the ridge... and then the clouds parted and the Torres rose above me like three fingers pointed at heaven. Pure revelation.",
    startDate: "November 15, 2023",
    endDate: "November 28, 2023",
    duration: "13 days",
    travelersCount: 1,
    budget: "$2,800",
    likes: 3944,
    comments: 201,
    views: 24100,
    bookmarks: 891,
    privacy: "Public",
    status: "Published",
    tags: ["Trekking", "Patagonia", "Adventure", "Nature", "Solo"],
    entries: [
      {
        id: "e5",
        date: "November 16, 2023",
        location: "Puerto Natales, Chile",
        title: "The Last Town Before the Wild",
        story: "Puerto Natales is the last outpost of civilization before the park swallows you whole. I spent the day checking gear, waterproofing my boots, eating an enormous steak (fuel for the days ahead), and trying not to look too nervously at the weather forecast showing four consecutive days of wind and rain. The Patagonia wind is legendary — locals tell tales of hikers being literally lifted off their feet. I've been warned. I bought extra gaffer tape for my rain cover.",
        photos: [
          "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=400&fit=crop&auto=format&q=75",
          "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&h=400&fit=crop&auto=format&q=75",
        ],
        mood: "Adventurous",
        weather: "cloudy",
        tags: ["Preparation", "Gear", "Solo", "Patagonia"],
      },
    ],
  },
  {
    id: "4",
    title: "Medina Magic: 5 Days in Marrakech",
    travelerId: "2",
    travelerUsername: "miatravels",
    travelerName: "Mia Chen",
    travelerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Marrakech",
    destinationId: "3",
    country: "Morocco",
    flag: "🇲🇦",
    tripType: "Cultural",
    coverPhoto: "https://images.unsplash.com/photo-1489493887464-892be6d1daae?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "I got lost in the medina on day one. Intentionally. The lanes twist and double back, revealing tiny workshops where artisans pound brass by hand, dye wool in pools of saffron yellow, and weave carpets that take months to complete...",
    startDate: "February 5, 2024",
    endDate: "February 10, 2024",
    duration: "5 days",
    travelersCount: 3,
    budget: "$1,400",
    likes: 2189,
    comments: 98,
    views: 15600,
    bookmarks: 445,
    privacy: "Public",
    status: "Published",
    tags: ["Morocco", "Medina", "Culture", "Souks", "Food"],
    entries: [],
  },
  {
    id: "5",
    title: "Bali Soul Reset: 10 Days of Slow Travel",
    travelerId: "5",
    travelerUsername: "jakesolos",
    travelerName: "Jake Thompson",
    travelerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Bali",
    destinationId: "5",
    country: "Indonesia",
    flag: "🇮🇩",
    tripType: "Solo",
    coverPhoto: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "I came to Bali burned out, laptop-chained, and in dire need of a reset. Ten days later, after sunrise yoga, jungle waterfalls, Ubud rice terrace walks, and long evenings with a Bintang watching the temple ceremonies...",
    startDate: "March 1, 2024",
    endDate: "March 11, 2024",
    duration: "10 days",
    travelersCount: 1,
    budget: "$1,100",
    likes: 1876,
    comments: 76,
    views: 12400,
    bookmarks: 321,
    privacy: "Public",
    status: "Published",
    tags: ["Bali", "Digital Nomad", "Yoga", "Solo", "Wellness"],
    entries: [],
  },
  {
    id: "6",
    title: "Iceland Ring Road: 9 Days, Infinite Wonder",
    travelerId: "1",
    travelerUsername: "alexwanders",
    travelerName: "Alex Rivera",
    travelerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Iceland",
    destinationId: "6",
    country: "Iceland",
    flag: "🇮🇸",
    tripType: "Adventure",
    coverPhoto: "https://images.unsplash.com/photo-1520769945061-0a448c463865?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "Night three camping under the Northern Lights outside Kirkjufell. The aurora started as a faint green smear on the horizon and within twenty minutes was a full curtain of fire dancing overhead. I forgot to take photos — I just watched.",
    startDate: "September 8, 2023",
    endDate: "September 17, 2023",
    duration: "9 days",
    travelersCount: 2,
    budget: "$3,600",
    likes: 4780,
    comments: 234,
    views: 29800,
    bookmarks: 1100,
    privacy: "Public",
    status: "Published",
    tags: ["Iceland", "Northern Lights", "Road Trip", "Adventure", "Nature"],
    entries: [],
  },
  {
    id: "7",
    title: "The Ancient City of Petra",
    travelerId: "3",
    travelerUsername: "tombackpacks",
    travelerName: "Tom Mitchell",
    travelerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Petra",
    destinationId: "7",
    country: "Jordan",
    flag: "🇯🇴",
    tripType: "Adventure",
    coverPhoto: "https://images.unsplash.com/photo-1558680480-868749f16212?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "The Siq is just a narrow canyon — or so you think, for the 1.2km walk. Then the slot of rock ahead lightens, widens, and suddenly the Treasury fills your entire field of view. Every person around you stops mid-sentence. Absolute silence for three seconds.",
    startDate: "October 20, 2023",
    endDate: "October 23, 2023",
    duration: "3 days",
    travelersCount: 1,
    budget: "$600",
    likes: 1345,
    comments: 67,
    views: 9800,
    bookmarks: 230,
    privacy: "Public",
    status: "Published",
    tags: ["Jordan", "History", "Archaeology", "Solo", "Desert"],
    entries: [],
  },
  {
    id: "8",
    title: "Safari Days: Great Migration in the Serengeti",
    travelerId: "4",
    travelerUsername: "sophialux",
    travelerName: "Sophia Laurent",
    travelerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face&auto=format&q=75",
    destination: "Serengeti",
    destinationId: "8",
    country: "Tanzania",
    flag: "🇹🇿",
    tripType: "Adventure",
    coverPhoto: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=700&fit=crop&auto=format&q=75",
    excerpt: "Dawn game drive, day two. Our guide Moses stopped the Land Cruiser and cut the engine. A cheetah, not twenty meters away, sat on a termite mound scanning the golden plains with amber eyes. The world held its breath.",
    startDate: "July 10, 2024",
    endDate: "July 17, 2024",
    duration: "7 days",
    travelersCount: 2,
    budget: "$8,500",
    likes: 6234,
    comments: 312,
    views: 41200,
    bookmarks: 1540,
    privacy: "Public",
    status: "Published",
    tags: ["Safari", "Africa", "Wildlife", "Luxury", "Photography"],
    entries: [],
  },
];

export const getJournalById = (id: string) =>
  journals.find((j) => j.id === id) || journals[0];

export const getJournalsByTravelerId = (travelerId: string) =>
  journals.filter((j) => j.travelerId === travelerId);

export const getJournalsByDestinationId = (destinationId: string) =>
  journals.filter((j) => j.destinationId === destinationId);
