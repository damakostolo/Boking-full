export const seedUsers = [
  {
    id: "usr_demo",
    fullName: "Debra Holt",
    email: "demo@hotel4you.app",
    password: "DemoPass123!",
    role: "User",
    verified: true,
    phone: "+33155550101",
    country: "France",
    preferredCurrency: "EUR",
    birthday: "1996-08-20",
    favorites: ["hot_paris_lumiere", "hot_paris_montmartre"]
  },
  {
    id: "usr_admin",
    fullName: "Admin Paris",
    email: "admin@hotel4you.app",
    password: "AdminPass123!",
    role: "Admin",
    verified: true,
    phone: "+33155550199",
    country: "France",
    preferredCurrency: "EUR",
    birthday: "1992-01-14",
    favorites: []
  }
];

const parisImages = {
  lobby:
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=80",
  room:
    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
  suite:
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
  breakfast:
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=80",
  boutique:
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
  family:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
  business:
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=80"
};

const lumiereRoomImage =
  "https://plus.unsplash.com/premium_photo-1676823553207-758c7a66e9bb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0 ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cm9vbXxlbnwwfHwwfHx8MA%3D%3D";

function facilities(extra = []) {
  return [
    {
      title: "General",
      icon: "general",
      items: ["24-hour front desk", "Concierge service", "Room service", ...extra]
    },
    {
      title: "Parking",
      icon: "parking",
      items: ["Private parking", "Valet parking"]
    },
    {
      title: "Safety",
      icon: "safety",
      items: ["Smoke alarms", "Key card access", "Safety deposit box"]
    }
  ];
}

function scores(location = 9.5, comfort = 9.1) {
  return [
    { label: "Facilities", value: 9.2 },
    { label: "Staff", value: 9.4 },
    { label: "Cleanliness", value: 9.3 },
    { label: "Comfort", value: comfort },
    { label: "Location", value: location },
    { label: "Value for money", value: 8.8 }
  ];
}

export const seedHotels = [
  {
    id: "hot_paris_lumiere",
    name: "Lumiere Paris Central",
    city: "Paris",
    country: "France",
    address: "Rue de la Paix, Paris, France",
    pricePerNight: 214,
    rating: 4.9,
    reviewCount: 955,
    distanceToCenterKm: 0.3,
    tags: ["Luxury", "Top rated"],
    amenities: ["Wi-Fi", "Spa", "Restaurant", "Valet parking"],
    description:
      "Five-star city retreat with curated dining and premium service in the center of Paris.",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=1400&q=80"
    ],
    scoreItems: [
      { label: "Facilities", value: 9.8 },
      { label: "Staff", value: 7.9 },
      { label: "Cleanliness", value: 9.2 },
      { label: "Comfort", value: 9.5 },
      { label: "Location", value: 9.2 },
      { label: "Value for money", value: 9.8 }
    ],
    facilities: [
      {
        title: "General",
        icon: "general",
        items: ["Shuttle service", "Additional charge", "Grocery deliveries"]
      },
      {
        title: "Parking",
        icon: "parking",
        items: ["Parking garage"]
      }
    ],
    importantInfo: ["Check-in from 14:00", "Check-out until 11:00", "Pets allowed on request"],
    nearby: ["Palais Garnier - 350 m", "Louvre Museum - 1.1 km", "Metro Opera - 250 m"],
    faqs: [
      { question: "Is breakfast included?", answer: "Breakfast is included in selected rooms." },
      { question: "Is airport transfer available?", answer: "Yes, on request." }
    ],
    rooms: [
      {
        id: "room_paris_signature",
        name: "Signature Suite",
        beds: "King bed 1",
        price: 296,
        maxGuests: 3,
        freeCancellation: false,
        image: lumiereRoomImage
      },
      {
        id: "room_paris_deluxe",
        name: "Deluxe Room",
        beds: "Queen bed 1",
        price: 214,
        maxGuests: 2,
        freeCancellation: true,
        image: lumiereRoomImage
      }
    ]
  },
  {
    id: "hot_paris_montmartre",
    name: "Montmartre Maison Boutique",
    city: "Paris",
    country: "France",
    address: "8 Rue Lepic, 75018 Paris",
    pricePerNight: 156,
    rating: 4.7,
    reviewCount: 3,
    distanceToCenterKm: 2.1,
    tags: ["Boutique", "Romantic", "Breakfast included"],
    amenities: ["Wi-Fi", "Breakfast", "Bar", "Laundry", "24/7"],
    description:
      "Boutique stay in Montmartre with quiet rooms, local art, breakfast, and easy metro access.",
    images: [parisImages.boutique, parisImages.room, parisImages.breakfast],
    scoreItems: scores(9.1, 9.0),
    facilities: facilities(["Art lounge", "Luggage storage"]),
    importantInfo: ["Check-in from 15:00", "No smoking", "City tax paid at property"],
    nearby: ["Sacré-Cœur - 650 m", "Moulin Rouge - 450 m", "Metro Blanche - 300 m"],
    faqs: [
      { question: "Does it have a bar?", answer: "Yes, the hotel has a lobby bar." }
    ],
    rooms: [
      {
        id: "room_montmartre_classic",
        name: "Classic Artist Room",
        beds: "Double bed 1",
        price: 156,
        maxGuests: 2,
        freeCancellation: true,
        image: parisImages.boutique
      },
      {
        id: "room_montmartre_rooftop",
        name: "Rooftop Studio",
        beds: "Queen bed 1",
        price: 198,
        maxGuests: 2,
        freeCancellation: true,
        image: parisImages.suite
      }
    ]
  },
  {
    id: "hot_paris_latin_family",
    name: "Latin Quarter Family Stay",
    city: "Paris",
    country: "France",
    address: "21 Boulevard Saint-Michel, 75005 Paris",
    pricePerNight: 132,
    rating: 4.5,
    reviewCount: 2,
    distanceToCenterKm: 1.4,
    tags: ["Family favorite", "Affordable", "Near landmarks"],
    amenities: ["Wi-Fi", "Breakfast", "Children's area", "Kitchenette", "Laundry"],
    description:
      "Comfortable family hotel near Notre-Dame and Luxembourg Gardens with practical rooms and kitchenette options.",
    images: [parisImages.family, parisImages.room, parisImages.breakfast],
    scoreItems: scores(9.0, 8.8),
    facilities: facilities(["Family rooms", "Kids' outdoor play equipment"]),
    importantInfo: ["Children of all ages are welcome", "Check-in from 14:00"],
    nearby: ["Notre-Dame - 800 m", "Luxembourg Gardens - 700 m", "RER Luxembourg - 450 m"],
    faqs: [
      { question: "Are family rooms available?", answer: "Yes, family rooms fit up to 5 guests." }
    ],
    rooms: [
      {
        id: "room_latin_family",
        name: "Family Studio",
        beds: "Queen bed 1 | Sofa bed 2",
        price: 174,
        maxGuests: 5,
        freeCancellation: true,
        image: parisImages.family
      },
      {
        id: "room_latin_compact",
        name: "Compact Double",
        beds: "Double bed 1",
        price: 132,
        maxGuests: 2,
        freeCancellation: true,
        image: parisImages.room
      }
    ]
  },
  {
    id: "hot_paris_business_hub",
    name: "La Defense Business Hub",
    city: "Paris",
    country: "France",
    address: "4 Esplanade de La Défense, 92400 Courbevoie",
    pricePerNight: 188,
    rating: 4.4,
    reviewCount: 2,
    distanceToCenterKm: 5.2,
    tags: ["Business", "Conference center", "Late check-in"],
    amenities: ["Wi-Fi", "Coworking", "Gym", "Restaurant", "24/7", "Airport transfer"],
    description:
      "Business-ready hotel with coworking areas, conference rooms, gym, and fast metro links to central Paris.",
    images: [parisImages.business, parisImages.suite, parisImages.room],
    scoreItems: scores(8.7, 9.2),
    facilities: facilities(["Conference rooms", "Coworking lounge", "Gym"]),
    importantInfo: ["Late check-in available", "Invoice provided"],
    nearby: ["Grande Arche - 300 m", "Metro La Défense - 350 m", "CNIT - 200 m"],
    faqs: [
      { question: "Can I book a meeting room?", answer: "Yes, meeting rooms are available." }
    ],
    rooms: [
      {
        id: "room_business_exec",
        name: "Executive Room",
        beds: "King bed 1",
        price: 188,
        maxGuests: 2,
        freeCancellation: true,
        image: parisImages.business
      },
      {
        id: "room_business_suite",
        name: "Boardroom Suite",
        beds: "King bed 1 | Sofa bed 1",
        price: 248,
        maxGuests: 3,
        freeCancellation: false,
        image: parisImages.suite
      }
    ]
  }
];

export const seedReviews = [
  {
    id: "rev_lumiere_1",
    hotelId: "hot_paris_lumiere",
    userId: "usr_demo",
    author: "Debra Holt",
    rating: 5,
    text: "Perfect location for a first Paris trip. The booking flow and check-in were both smooth.",
    daysAgo: 4
  },
  {
    id: "rev_lumiere_2",
    hotelId: "hot_paris_lumiere",
    author: "Marc",
    rating: 5,
    text: "Beautiful room, excellent breakfast, and the concierge helped with museum tickets.",
    daysAgo: 9
  },
  {
    id: "rev_montmartre_1",
    hotelId: "hot_paris_montmartre",
    author: "Anika",
    rating: 5,
    text: "Cozy boutique atmosphere and very close to the metro.",
    daysAgo: 7
  },
  {
    id: "rev_latin_1",
    hotelId: "hot_paris_latin_family",
    author: "Oleh",
    rating: 4,
    text: "Good value for family travel. The kitchenette was useful.",
    daysAgo: 12
  },
  {
    id: "rev_business_1",
    hotelId: "hot_paris_business_hub",
    author: "Clara",
    rating: 4,
    text: "Great for meetings and quick access to La Defense offices.",
    daysAgo: 16
  }
];

export const seedBookings = [
  {
    id: "bok_demo_1",
    userId: "usr_demo",
    hotelId: "hot_paris_lumiere",
    roomId: "room_paris_deluxe",
    checkIn: "2026-06-10",
    checkOut: "2026-06-12",
    guests: 2,
    status: "confirmed",
    totalPrice: 428,
    currency: "EUR",
    travelerName: "Debra Holt",
    contactEmail: "demo@hotel4you.app",
    contactPhone: "+33155550101",
    country: "France"
  },
  {
    id: "bok_demo_2",
    userId: "usr_demo",
    hotelId: "hot_paris_latin_family",
    roomId: "room_latin_family",
    checkIn: "2026-04-08",
    checkOut: "2026-04-11",
    guests: 4,
    status: "completed",
    totalPrice: 522,
    currency: "EUR",
    travelerName: "Debra Holt",
    contactEmail: "demo@hotel4you.app",
    contactPhone: "+33155550101",
    country: "France"
  }
];
