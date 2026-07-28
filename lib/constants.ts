// ============================================
// File: lib/constants.ts
// Project: The History Project
// A Soulful Chronicles Production
// ============================================

export const SITE_CONFIG = {
  name: "The History Project",
  shortName: "THP",
  tagline: "Documenting Humanity. Preserving Truth.",
  description:
    "The History Project is a documentary platform dedicated to preserving history through documentaries, research, archives, interviews, timelines, and educational storytelling.",

  url: "https://thehistoryproject.com",

  creator: "Soulful Chronicles Production",

  author: "Abhishek Shrivastava",

  email: "contact@thehistoryproject.com",

  supportEmail: "support@thehistoryproject.com",

  language: "en",

  locale: "en-IN",

  copyright: `© ${new Date().getFullYear()} The History Project. All Rights Reserved.`,

  keywords: [
    "History",
    "Documentary",
    "Historical Documentary",
    "India",
    "World History",
    "Civilizations",
    "Kings",
    "Queens",
    "Empire",
    "Culture",
    "Heritage",
    "Research",
    "Archaeology",
    "Museum",
    "Ancient History",
    "Modern History",
    "Storytelling",
    "Timeline",
    "Soulful Chronicles Production"
  ]
} as const;

export const NAVIGATION = [
  {
    title: "Home",
    href: "/"
  },
  {
    title: "About",
    href: "/about"
  },
  {
    title: "Documentaries",
    href: "/documentaries"
  },
  {
    title: "History",
    href: "/history"
  },
  {
    title: "People",
    href: "/people"
  },
  {
    title: "Kingdoms",
    href: "/kingdoms"
  },
  {
    title: "Timeline",
    href: "/timeline"
  },
  {
    title: "Archive",
    href: "/archive"
  },
  {
    title: "Maps",
    href: "/maps"
  },
  {
    title: "Articles",
    href: "/articles"
  },
  {
    title: "Interviews",
    href: "/interviews"
  },
  {
    title: "Research",
    href: "/research"
  },
  {
    title: "Resources",
    href: "/resources"
  },
  {
    title: "Podcast",
    href: "/podcast"
  },
  {
    title: "Gallery",
    href: "/gallery"
  },
  {
    title: "Watch",
    href: "/watch"
  },
  {
    title: "Contact",
    href: "/contact"
  }
] as const;

export const FOOTER_LINKS = [
  {
    title: "Privacy Policy",
    href: "/privacy-policy"
  },
  {
    title: "Terms & Conditions",
    href: "/terms"
  },
  {
    title: "Research",
    href: "/research"
  },
  {
    title: "Archive",
    href: "/archive"
  },
  {
    title: "Contact",
    href: "/contact"
  }
] as const;

export const SOCIAL_LINKS = {
  youtube: "",
  instagram: "",
  facebook: "",
  x: "",
  linkedin: "",
  github: ""
} as const;

export const HERO_CONTENT = {
  badge: "Documentary Platform",

  title: "Preserving History Through Documentary Storytelling",

  subtitle:
    "Explore civilizations, forgotten kingdoms, remarkable people, cultural heritage, and historical events through cinematic documentaries and carefully researched archives.",

  primaryButton: "Explore Documentaries",

  secondaryButton: "Learn More"
} as const;

export const FEATURED_SECTIONS = [
  {
    id: 1,
    title: "Historical Documentaries",
    description:
      "Watch carefully researched documentary films from around the world."
  },
  {
    id: 2,
    title: "Historical Timeline",
    description:
      "Discover important moments from ancient civilizations to modern history."
  },
  {
    id: 3,
    title: "Kings & Queens",
    description:
      "Learn about influential rulers, leaders, and historical personalities."
  },
  {
    id: 4,
    title: "Historical Archive",
    description:
      "Access historical records, photographs, manuscripts, and rare collections."
  },
  {
    id: 5,
    title: "Research Library",
    description:
      "Explore scholarly articles, references, and educational resources."
  },
  {
    id: 6,
    title: "Interactive Maps",
    description:
      "Understand historical events through geographical exploration."
  }
] as const;

export const STATS = [
  {
    value: "5000+",
    label: "Years of History"
  },
  {
    value: "100+",
    label: "Documentaries"
  },
  {
    value: "1000+",
    label: "Historical Articles"
  },
  {
    value: "250+",
    label: "Research Sources"
  }
] as const;

export const DOCUMENTARY_CATEGORIES = [
  "Ancient History",
  "Medieval History",
  "Modern History",
  "Civilizations",
  "Empires",
  "Kings",
  "Queens",
  "Culture",
  "Heritage",
  "Archaeology",
  "Architecture",
  "Freedom Movement",
  "World Wars",
  "Biographies",
  "Religion",
  "Science",
  "Exploration",
  "Politics"
] as const;

export const HISTORY_PERIODS = [
  "Prehistoric",
  "Ancient",
  "Classical",
  "Medieval",
  "Early Modern",
  "Industrial",
  "Modern",
  "Contemporary"
] as const;

export const IMAGE_PATHS = {
  hero: "/images/hero.jpg",
  logo: "/logo/logo.png",
  favicon: "/icons/favicon.ico",
  placeholder: "/images/placeholder.jpg"
} as const;

export const API_ROUTES = {
  documentaries: "/api/documentaries",
  articles: "/api/articles",
  history: "/api/history",
  timeline: "/api/timeline",
  people: "/api/people",
  kingdoms: "/api/kingdoms",
  research: "/api/research",
  contact: "/api/contact"
} as const;

export const PAGINATION = {
  pageSize: 12,
  maxVisiblePages: 5
} as const;

export const ANIMATION = {
  duration: 0.5,
  delay: 0.15
} as const;

export const APP = {
  version: "1.0.0",
  environment: process.env.NODE_ENV ?? "development"
} as const;