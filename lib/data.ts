export type EventCategory = "workshop" | "cleanup" | "expo" | "hackathon";

export type CommunityEvent = {
  id: string;
  day: string;
  month: string;
  category: EventCategory;
  title: string;
  location: string;
  time: string;
  description: string;
  about: string;
  agenda: string[];
  organizer: string;
  contact: string;
  visual: string;
};

export const events: CommunityEvent[] = [
  {
    id: "urban-gardening",
    day: "28",
    month: "May",
    category: "workshop",
    title: "Urban Gardening Workshop",
    location: "Viharamahadevi Park, Colombo",
    time: "9:00 AM – 12:00 PM",
    description: "Learn how to create vertical gardens and grow your own food in limited urban spaces. Experts will share techniques suitable for apartments and small yards.",
    about: "This hands-on workshop will teach participants how to create and maintain gardens in limited urban spaces. Learn techniques for vertical gardening, container gardening, and growing food in small spaces.",
    agenda: ["9:00 AM – Welcome and introduction", "9:15 AM – Principles of urban gardening", "10:00 AM – Container gardening demonstration", "10:45 AM – Break with refreshments", "11:00 AM – Vertical gardening techniques", "11:45 AM – Q&A session"],
    organizer: "Green Thumbs Sri Lanka",
    contact: "greenthumbssl@example.com",
    visual: "from-emerald-950 via-green-800 to-lime-600",
  },
  {
    id: "beach-cleanup",
    day: "05",
    month: "Jun",
    category: "cleanup",
    title: "Wellawatte Beach Cleanup Drive",
    location: "Wellawatte Beach, Colombo",
    time: "7:00 AM – 10:00 AM",
    description: "Join us in cleaning up Wellawatte Beach and learn about sustainable waste management practices. Equipment and refreshments will be provided.",
    about: "Join a community beach cleanup to help protect the coastal environment. This event aims to remove trash from the beach area while raising awareness about marine pollution and waste management.",
    agenda: ["7:00 AM – Registration and equipment distribution", "7:15 AM – Safety briefing and team formation", "7:30 AM – Beach cleanup activity", "9:30 AM – Waste sorting and recycling demonstration", "10:00 AM – Conclusion and refreshments"],
    organizer: "Clean Coasts Sri Lanka",
    contact: "cleancoasts@example.com",
    visual: "from-cyan-950 via-sky-800 to-teal-500",
  },
  {
    id: "tech-expo",
    day: "15",
    month: "Jun",
    category: "expo",
    title: "Smart City Technologies Expo",
    location: "BMICH, Colombo",
    time: "10:00 AM – 6:00 PM",
    description: "Explore cutting-edge technologies transforming cities worldwide. Experience interactive demonstrations of IoT devices, smart traffic systems, and renewable energy solutions.",
    about: "Explore smart-city technology through interactive demonstrations, expert presentations, and practical examples of how technology is reshaping urban living.",
    agenda: ["10:00 AM – Exhibition opens", "11:00 AM – Future of Smart Cities in South Asia", "1:00 PM – Sustainable Urban Development panel", "3:00 PM – IoT Solutions for Traffic Management demo", "4:30 PM – Smart Home Integration workshop", "6:00 PM – Exhibition closes"],
    organizer: "Tech Innovation Council",
    contact: "smartcityexpo@example.com",
    visual: "from-indigo-950 via-blue-800 to-cyan-500",
  },
  {
    id: "hackathon",
    day: "22",
    month: "Jun",
    category: "hackathon",
    title: "Urban Innovation Hackathon",
    location: "University of Colombo",
    time: "9:00 AM – 9:00 PM",
    description: "A full-day coding and design challenge to create innovative solutions for Colombo's urban problems. Open to students, professionals, and tech enthusiasts.",
    about: "A full-day coding challenge for developers, designers, and urban planners to create innovative solutions for urban challenges. Form teams and compete while making a positive impact on your city.",
    agenda: ["9:00 AM – Registration and team formation", "9:30 AM – Challenge announcement and rules", "10:00 AM – Hackathon begins", "1:00 PM – Lunch break and progress check", "6:00 PM – Coding ends", "6:30 PM – Project presentations", "8:30 PM – Judging and awards"],
    organizer: "Code for Sri Lanka",
    contact: "hackathon@example.com",
    visual: "from-violet-950 via-purple-800 to-fuchsia-500",
  },
  {
    id: "rainwater-workshop",
    day: "30",
    month: "Jun",
    category: "workshop",
    title: "Rainwater Harvesting Workshop",
    location: "Diyatha Uyana, Battaramulla",
    time: "2:00 PM – 5:00 PM",
    description: "Learn how to design and build simple rainwater collection systems for homes and small businesses. Practical demonstrations and take-home guides included.",
    about: "Learn practical techniques for collecting, storing, and using rainwater. The workshop covers systems suitable for homes and small businesses, helping conserve water and reduce bills.",
    agenda: ["2:00 PM – Welcome and introduction", "2:15 PM – Benefits of rainwater harvesting", "2:45 PM – Simple harvesting systems demonstration", "3:30 PM – Break with refreshments", "3:45 PM – Filtration and storage methods", "4:30 PM – Q&A session"],
    organizer: "Water Conservation Network",
    contact: "waterconservation@example.com",
    visual: "from-blue-950 via-blue-700 to-cyan-400",
  },
  {
    id: "canal-cleanup",
    day: "08",
    month: "Jul",
    category: "cleanup",
    title: "Dehiwala Canal Restoration Project",
    location: "Dehiwala Canal, Colombo",
    time: "8:00 AM – 12:00 PM",
    description: "Help clean the Dehiwala Canal and learn about the importance of urban waterways for flood prevention and ecosystem health. Gloves and tools provided.",
    about: "Help clean and restore an important urban waterway for flood control. The event focuses on removing debris, learning about waterway health, and planting along canal banks.",
    agenda: ["8:00 AM – Registration and equipment distribution", "8:15 AM – Safety briefing and team formation", "8:30 AM – Cleanup and debris removal", "10:30 AM – Break with refreshments", "11:00 AM – Bank stabilisation and planting", "12:00 PM – Conclusion and next steps"],
    organizer: "Urban Waterways Initiative",
    contact: "canalrestoration@example.com",
    visual: "from-teal-950 via-emerald-800 to-green-500",
  },
];

export type ForumReply = {
  id: number;
  name: string;
  date: string;
  content: string;
  likes: number;
  userLiked: boolean;
};

export type ForumPost = {
  id: number;
  name: string;
  date: string;
  topic: "traffic" | "waste" | "energy" | "water" | "general";
  title: string;
  content: string;
  likes: number;
  userLiked: boolean;
  replies: ForumReply[];
};

export const initialPosts: ForumPost[] = [
  {
    id: 1,
    name: "Dasun Perera",
    date: "2025-04-15T10:30:00",
    topic: "traffic",
    title: "One-way system needed for Galle Road",
    content: "The traffic congestion along Galle Road, especially between Bambalapitiya and Wellawatte, has become unbearable during peak hours. I believe implementing a one-way system during peak hours (6–9 AM and 4–7 PM) could significantly improve traffic flow. What do others think about this suggestion?",
    likes: 12,
    userLiked: false,
    replies: [
      { id: 1, name: "Amali Fernando", date: "2025-04-15T11:45:00", content: "I agree this could help! But we would need good alternative routes for the opposite direction. Maybe Marine Drive could be optimised for the reverse flow?", likes: 8, userLiked: false },
      { id: 2, name: "Roshan Silva", date: "2025-04-15T14:20:00", content: "I'm not sure this would work without substantial changes to connecting roads. Perhaps we should consider a dedicated bus lane instead?", likes: 5, userLiked: false },
    ],
  },
  {
    id: 2,
    name: "Priya Gunawardena",
    date: "2025-04-12T09:15:00",
    topic: "waste",
    title: "Need for separated waste bins in public areas",
    content: "I've noticed that most public waste bins in Colombo don't allow for separating recyclables from general waste. Bins with separate sections for plastic, paper, and general waste in high-traffic areas like parks and bus stops could improve recycling rates and help municipalities collect pre-sorted materials more efficiently.",
    likes: 20,
    userLiked: false,
    replies: [{ id: 1, name: "Nimal Jayasuriya", date: "2025-04-12T10:30:00", content: "Great idea! We should also have educational campaigns to teach people how to sort waste correctly.", likes: 7, userLiked: false }],
  },
  {
    id: 3,
    name: "Thilini Rajapakse",
    date: "2025-04-10T16:45:00",
    topic: "energy",
    title: "Solar panels for government buildings",
    content: "With rising electricity costs, I think government buildings should be equipped with solar panels. This would reduce operational costs in the long run and set an example for the private sector. Schools, hospitals, and administrative buildings have large roof areas that are suitable for solar installation.",
    likes: 15,
    userLiked: false,
    replies: [],
  },
  {
    id: 4,
    name: "Kumara Bandara",
    date: "2025-04-08T15:20:00",
    topic: "water",
    title: "Flood prevention through porous paving",
    content: "Flooding during monsoon season is getting worse. Porous paving for sidewalks, parking lots, and less-trafficked roads allows rainwater to seep through, reducing runoff and helping replenish groundwater. Could this be implemented in flood-prone areas?",
    likes: 18,
    userLiked: false,
    replies: [
      { id: 1, name: "Sampath Perera", date: "2025-04-08T16:10:00", content: "The initial cost might be higher than traditional paving, but reduced flood damage could make it worthwhile. Proper maintenance would be important.", likes: 6, userLiked: false },
      { id: 2, name: "Dilini Fonseka", date: "2025-04-09T09:25:00", content: "We would need to combine porous paving with improved drainage systems and retention ponds to make a significant difference.", likes: 9, userLiked: false },
    ],
  },
  {
    id: 5,
    name: "Malith Gunathilaka",
    date: "2025-04-05T11:05:00",
    topic: "general",
    title: "Pedestrian-friendly city centres",
    content: "Pedestrian-only zones can create vibrant spaces for community interaction, outdoor dining, and cultural activities. Could we implement something similar in parts of Colombo, perhaps starting with sections of Pettah or Fort on weekends?",
    likes: 25,
    userLiked: false,
    replies: [{ id: 1, name: "Lakshmi Perera", date: "2025-04-05T12:30:00", content: "The arcade area would be perfect for a pedestrian zone. It could boost local businesses and create a more pleasant environment for shoppers.", likes: 8, userLiked: false }],
  },
];

export const topicLabels: Record<ForumPost["topic"], string> = {
  traffic: "Traffic Management",
  waste: "Waste Management",
  energy: "Energy Solutions",
  water: "Water Management",
  general: "General Discussion",
};
