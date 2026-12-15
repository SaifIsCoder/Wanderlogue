export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: string;
  flag: string;
  coverPhoto: string;
  journalCount: number;
  travelersCount: number;
  bestSeason: string;
  avgDuration: string;
  description: string;
  tips: string[];
  tags: string[];
  featured?: boolean;
  topTravelerAvatars: string[];
}

export const destinations: Destination[] = [
  {
    id: "1",
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    flag: "🇯🇵",
    coverPhoto: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 1243,
    travelersCount: 5600,
    bestSeason: "Spring (March–May)",
    avgDuration: "5–7 days",
    description: "Ancient temples, geisha districts, and cherry blossoms — Kyoto is the soul of Japan. Walk stone-paved lanes of Gion, witness dawn rituals at Fushimi Inari, and meditate in bamboo groves. A city where every turn reveals centuries of tradition alive in the present.",
    tips: [
      "Visit Fushimi Inari before 7am to beat crowds",
      "Book a tea ceremony experience in advance",
      "Use the IC card for all public transport",
      "Rent a bicycle to explore Arashiyama",
      "Wear comfortable shoes — Kyoto involves a lot of walking",
    ],
    tags: ["Culture", "Temples", "Cherry Blossoms", "Food", "History"],
    featured: true,
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "2",
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    flag: "🇬🇷",
    coverPhoto: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 2105,
    travelersCount: 8900,
    bestSeason: "Late Spring / Early Fall",
    avgDuration: "4–6 days",
    description: "Perched on volcanic cliffs above the Aegean Sea, Santorini's iconic blue-domed churches and whitewashed cycladic architecture create the world's most photographed panorama. Watch the legendary Oia sunset, explore volcanic beaches, and indulge in fresh seafood.",
    tips: [
      "Book accommodations 3+ months ahead for peak season",
      "Hire an ATV to explore the island independently",
      "Visit Akrotiri archaeological site for history lovers",
      "Sunrise in Oia is just as spectacular as sunset, with fewer crowds",
      "Try local Assyrtiko wine from the volcanic soil",
    ],
    tags: ["Beach", "Romance", "Sunset", "Architecture", "Islands"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "3",
    name: "Marrakech",
    country: "Morocco",
    continent: "Africa",
    flag: "🇲🇦",
    coverPhoto: "https://images.unsplash.com/photo-1489493887464-892be6d1daae?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 876,
    travelersCount: 3200,
    bestSeason: "October–April",
    avgDuration: "3–5 days",
    description: "A sensory overload in the best possible way. Marrakech's medina is a labyrinth of souks, riads, and ancient mosques. Lose yourself in Djemaa el-Fna's evening circus of storytellers and musicians, then retreat to a palace-like riad.",
    tips: [
      "Bargain respectfully in the souks — it's expected",
      "Stay in a traditional riad for the full experience",
      "Visit Jardin Majorelle early morning before tour buses",
      "Hire a licensed local guide for the medina",
      "Dress modestly out of respect for local culture",
    ],
    tags: ["Culture", "Souks", "Architecture", "Food", "Adventure"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "4",
    name: "Patagonia",
    country: "Chile/Argentina",
    continent: "Americas",
    flag: "🇨🇱",
    coverPhoto: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 654,
    travelersCount: 2100,
    bestSeason: "November–March",
    avgDuration: "10–14 days",
    description: "Earth's last wilderness. Towering granite spires, electric-blue glaciers, and roaring winds define this remote corner of South America. Torres del Paine circuit is the ultimate trekking achievement, rewarding with surreal landscapes at every bend.",
    tips: [
      "Book the W Trek huts 12+ months in advance",
      "Pack for all 4 seasons in one day",
      "Bring a high-quality windproof jacket — the wind is legendary",
      "Fly into Punta Arenas and rent a car for flexibility",
      "The sunrise at Las Torres basecamp is life-changing",
    ],
    tags: ["Adventure", "Trekking", "Nature", "Glaciers", "Wildlife"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "5",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    flag: "🇮🇩",
    coverPhoto: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 3456,
    travelersCount: 12000,
    bestSeason: "May–September",
    avgDuration: "7–10 days",
    description: "The Island of the Gods enchants with emerald rice terraces, ancient Hindu temples, world-class surf breaks, and a spiritual depth that transforms every visitor. From Ubud's jungle retreats to Seminyak's beach clubs, Bali has something for every soul.",
    tips: [
      "Rent a scooter to explore hidden temples",
      "Dress respectfully when visiting temples (sarong provided)",
      "Ubud is for culture; Seminyak is for beach vibes",
      "Mount Batur sunrise hike is absolutely worth it",
      "Support local warungs over touristy restaurants",
    ],
    tags: ["Beach", "Culture", "Spirituality", "Surf", "Jungle"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "6",
    name: "Iceland",
    country: "Iceland",
    continent: "Europe",
    flag: "🇮🇸",
    coverPhoto: "https://images.unsplash.com/photo-1520769945061-0a448c463865?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 987,
    travelersCount: 4300,
    bestSeason: "June–August (midnight sun) or Sep–Mar (Northern Lights)",
    avgDuration: "7–10 days",
    description: "Where fire meets ice. Iceland's otherworldly landscape of volcanic craters, geysers, thundering waterfalls, and glaciers feels like another planet. Chase the Northern Lights in winter or drive the Ring Road under the midnight sun.",
    tips: [
      "Ring Road trip takes 7–10 days minimum",
      "Book the Blue Lagoon in advance",
      "Fill up gas whenever you can — stations are sparse",
      "Weather changes in minutes — always have rain gear",
      "Rent a 4x4 if planning highland or winter driving",
    ],
    tags: ["Nature", "Northern Lights", "Adventure", "Waterfalls", "Glaciers"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "7",
    name: "Petra",
    country: "Jordan",
    continent: "Asia",
    flag: "🇯🇴",
    coverPhoto: "https://images.unsplash.com/photo-1558680480-868749f16212?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 542,
    travelersCount: 1800,
    bestSeason: "March–May, September–November",
    avgDuration: "2–3 days",
    description: "The Rose-Red City carved into sandstone cliffs by the Nabataeans 2,000 years ago. Walking through the Siq canyon to emerge before the Treasury is one of the world's great travel moments.",
    tips: [
      "Arrive at opening time (6am) for the best photos",
      "Buy a 2 or 3-day pass to explore beyond the Treasury",
      "The monastery Al-Deir is the hidden gem — fewer crowds",
      "Petra by Night candlelit experience is magical",
      "Wear closed-toe shoes — lots of rocky terrain",
    ],
    tags: ["History", "Archaeology", "Adventure", "Desert", "UNESCO"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
  {
    id: "8",
    name: "Serengeti",
    country: "Tanzania",
    continent: "Africa",
    flag: "🇹🇿",
    coverPhoto: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop&auto=format&q=75",
    journalCount: 423,
    travelersCount: 1500,
    bestSeason: "June–October (Great Migration)",
    avgDuration: "5–8 days",
    description: "Witness the greatest wildlife spectacle on Earth — the Great Migration of 1.5 million wildebeest across the endless golden plains of the Serengeti. A safari here rewires your sense of what's real.",
    tips: [
      "July–September offers the Mara River crossing spectacle",
      "Choose a reputable safari operator",
      "Stay in a mobile camp that moves with the migration",
      "Binoculars are essential for game drives",
      "Always follow your guide's safety instructions",
    ],
    tags: ["Safari", "Wildlife", "Nature", "Adventure", "Photography"],
    topTravelerAvatars: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face&auto=format&q=75",
    ],
  },
];

export const getDestinationById = (id: string) =>
  destinations.find((d) => d.id === id) || destinations[0];

export const getNearbyDestinations = (id: string, count = 4) =>
  destinations.filter((d) => d.id !== id).slice(0, count);
