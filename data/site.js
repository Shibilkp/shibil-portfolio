// Everything the site says lives here. Edit this file to update the site.

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const me = {
  name: "Shibil KP",
  role: "React Native developer",
  place: "Calicut, Kerala, India",
  intro:
    "I'm a React Native developer in Calicut, Kerala. I build iPhone and Android apps and take them all the way to the App Store and Google Play.",
  email: "shibilkp645@gmail.com",
  phone: "+91 97440 56114",
  phoneHref: "tel:+919744056114",
  linkedin: "https://www.linkedin.com/in/shibil-kp-525a82295/",
  github: "https://github.com/Shibilkp",
  cv: "/shibil-kp-cv.pdf",
  // Experience is counted from this month, so it never goes out of date.
  startedYear: 2023,
  startedMonth: 8,
};

export const apps = [
  {
    id: "horseoss",
    name: "Horseoss",
    kind: "Marketplace for horse products and services",
    about:
      "Connects horse owners, and people looking for horse services, with service providers around the world.",
    work: [
      "Connected products and services through GraphQL APIs",
      "Built animated, interactive screens with Reanimated",
      "Added charts with react-native-gifted-charts",
      "Tuned long lists so they scroll smoothly",
    ],
    tech: ["React Native", "GraphQL", "Reanimated", "Gifted Charts"],
    appStore: "https://apps.apple.com/in/app/horseoss/id1668680114",
    playStore: "", // paste the Google Play link here and the button appears
    tile: "#f6b08a", ink: "#3d1a0b", app: "#8a4626",
  },
  {
    id: "safrh",
    name: "Safrh",
    kind: "Travel packages and activity booking",
    about:
      "Travellers book all-inclusive trips and get quick confirmation from local providers. There is one app for customers and one for providers.",
    work: [
      "Built both the customer app and the provider app",
      "Made every screen work in Arabic and English, right to left and left to right",
      "Built the booking and activity management flows",
      "Handled separate roles for travel agents and activity providers",
    ],
    tech: ["React Native", "REST APIs", "RTL and LTR", "User roles"],
    appStore: "https://apps.apple.com/in/app/safrh/id6739208318",
    playStore: "",
    tile: "#a9d3ff", ink: "#0a2850", app: "#1a5fc4",
  },
  {
    id: "nadena",
    name: "Nadena",
    kind: "Fitness, memberships and shopping",
    about:
      "Personal workout and nutrition plans, progress tracking and coaches, with gym memberships and a store in the same app.",
    work: [
      "Built the membership and product purchase flows",
      "Integrated payment gateways and bookings",
      "Connected content and user accounts through REST APIs",
      "Improved performance on both Android and iOS",
    ],
    tech: ["React Native", "REST APIs", "Payments", "Bookings"],
    appStore: "https://apps.apple.com/in/app/nadena/id1589893375",
    playStore: "",
    tile: "#ffc1cb", ink: "#4d0d22", app: "#c22f55",
  },
  {
    id: "ufurno",
    name: "uFurno",
    kind: "Buying and selling pre-owned furniture",
    about:
      "Sellers submit their furniture, and uFurno handles pickup, storage, photos and finding a buyer. Buyers get checked, ready-to-use pieces delivered to their door.",
    // The CV has no details for uFurno. Add what you built here, one line each.
    work: [],
    tech: ["React Native", "iOS"],
    appStore: "https://apps.apple.com/in/app/ufurno/id6748490312",
    playStore: "",
    tile: "#a5e3c9", ink: "#05352b", app: "#0d6e58",
  },
];

export const release = [
  { title: "Build", text: "React Native CLI, one codebase for iPhone and Android, checked in Xcode and Android Studio." },
  { title: "Connect", text: "Firebase set up for both platforms, then APIs and payments wired in." },
  { title: "Test", text: "Builds go to testers through TestFlight, and problems get fixed before release." },
  { title: "Release", text: "Store listing, submission and updates on the App Store and Google Play." },
];

export const skills = [
  { group: "Mobile", items: ["React Native CLI", "Reanimated", "React Navigation", "RTL and LTR layouts", "Performance tuning"] },
  { group: "Code", items: ["JavaScript ES6+", "React", "Next.js", "Redux", "Context API"] },
  { group: "Data", items: ["REST APIs", "GraphQL", "Firebase", "Payment gateways", "Real-time updates"] },
  { group: "Shipping", items: ["App Store", "Google Play", "TestFlight", "Xcode", "Android Studio"] },
  { group: "Tools", items: ["Git and GitHub", "Postman", "Flipper", "Claude", "ChatGPT", "Cursor", "Antigravity"] },
];

export const job = {
  company: "Adox Solutions",
  title: "React Native developer",
  place: "Mukkom, Calicut",
  dates: "August 2023 to now",
  points: [
    "Build and maintain production React Native apps for Android and iOS",
    "Build payment and booking flows that real customers use",
    "Cut unnecessary re-renders and tuned FlatList, so Android scrolls more smoothly",
    "Ship Arabic and English interfaces from the same codebase",
    "Plan features and API work together with backend developers",
    "Find and fix production issues on both platforms",
  ],
};

export const education = {
  title: "Bachelor of Computer Application",
  place: "MES College of Arts and Sciences, Chathamangalam",
  detail: "Calicut University",
  dates: "2019 to 2022",
};

export const marquee = [
  "React Native", "iOS", "Android", "GraphQL", "Firebase", "TestFlight", "App Store", "Google Play",
  "Reanimated", "REST APIs", "Arabic RTL", "Redux", "Payments", "Next.js",
];
