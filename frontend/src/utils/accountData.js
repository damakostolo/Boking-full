const newsletterImages = [
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80"
];

export const accountTabs = [
  { label: "Account", to: "/account" },
  { label: "Payment method", to: "/account/payment-method" },
  { label: "Travel information", to: "/account/travel-information" },
  { label: "Newsletters", to: "/account/newsletters" },
  { label: "Security", to: "/account/security" }
];

export const paymentCardTypes = ["Visa", "Mastercard", "American Express", "Maestro"];

export const travelSections = [
  {
    title: "General",
    column: 0,
    items: [
      "Shuttle service",
      "Additional charge",
      "Grocery deliveries",
      "Minimarket on site",
      "Designated smoking area",
      "Air conditioning",
      "Mosquito net",
      "Wake-up service",
      "Heating",
      "Interconnected room(s) available",
      "Lift",
      "Family rooms",
      "Barber/beauty shop",
      "Airport shuttle",
      "Additional charge",
      "Non-smoking rooms",
      "Wake up service/Alarm clock",
      "Room service"
    ]
  },
  {
    title: "Accessibility",
    column: 0,
    items: [
      "Upper floors accessible by stairs only",
      "Upper floors accessible by elevator"
    ]
  },
  {
    title: "Languages spoken",
    column: 0,
    items: ["English", "Russian", "Ukrainian"]
  },
  {
    title: "Parking",
    column: 1,
    items: ["Parking garage"]
  },
  {
    title: "Reception services",
    column: 1,
    items: [
      "Fire extinguishers",
      "CCTV outside property",
      "CCTV in common areas",
      "Smoke alarms",
      "Security alarm",
      "Key card access",
      "24-hour security",
      "Safety deposit box"
    ]
  },
  {
    title: "Cleaning services",
    column: 1,
    items: ["Daily housekeeping", "Laundry", "Additional charge"]
  },
  {
    title: "Entertainment and family services",
    column: 1,
    items: ["Kids' outdoor play equipment"]
  },
  {
    title: "Safety & security",
    column: 1,
    items: [
      "Invoice provided",
      "Private check-in/check-out",
      "Concierge service",
      "Luggage storage",
      "Express check-in/check-out",
      "24-hour front desk"
    ]
  }
];

export const newsletterTopics = [
  {
    id: "seasonal-offers",
    title: "Seasonal offers",
    description:
      "Discover the finest offers for every season. Every season has its own uniqueness, and we are here to assist you in finding the most exceptional deals.",
    image: newsletterImages[0]
  },
  {
    id: "favorite-cities",
    title: "Favorite cities",
    description:
      "We curate a collection of top-rated hotels in the cities you frequent the most, so you don't have to spend time searching for great deals. Let us take care of it for you!",
    image: newsletterImages[1]
  },
  {
    id: "across-the-world",
    title: "Across the world",
    description:
      "Are you a frequent traveler across the world? Let us help you find the best international deals! Enjoy your vacation at a beautiful resort without breaking the bank.",
    image: newsletterImages[2]
  },
  {
    id: "affordable-travel",
    title: "Affordable travel",
    description:
      "Looking for affordable travel options? Let us find the best budget deals for you in your preferred country. You will be amazed at how easy it is to travel comfortably now!",
    image: newsletterImages[3]
  }
];

export const newsletterContent = {
  bannerImage: newsletterImages[0],
  bannerText:
    "We curate a daily selection of topics based on your interests and send them straight to your email address.",
  infoText:
    "Discover captivating travel articles crafted by our expert team. Each week, we curate the most relevant and fascinating texts on selected topics, ensuring our site users enjoy a captivating reading experience. Delve into inspiring stories, helpful travel tips, and exciting destinations to fuel your wanderlust. Stay tuned for our weekly updates and embark on a journey through our engaging articles. Happy reading!",
  infoImage: newsletterImages[4]
};

export const securityItems = [
  {
    key: "email",
    value: "debra.holt@example.com",
    hint: "Is it still your email address?",
    action: "Change"
  },
  {
    key: "phone",
    value: "(219) 555-0114",
    hint: "Is it still your phone number?",
    action: "Change"
  },
  {
    key: "password",
    value: "****************",
    hint: "Forgot your passwords?",
    action: "Restore password"
  }
];
