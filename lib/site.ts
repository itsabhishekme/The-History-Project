export const siteConfig = {
  // =====================================
  // Basic Information
  // =====================================
  name: "The History Project",
  shortName: "THP",
  tagline: "Documenting Humanity. Preserving Truth.",
  description:
    "The History Project is a cinematic documentary platform dedicated to preserving history, culture, civilizations, forgotten kingdoms, remarkable people, and untold stories through films, articles, archives, research, and visual storytelling.",

  creator: "Soulful Chronicles Production",
  author: "Soulful Chronicles Production",

  url: "https://www.thehistoryproject.com",

  logo: "/logo/logo.png",
  favicon: "/favicon.ico",
  ogImage: "/images/og-image.jpg",

  email: "contact@thehistoryproject.com",

  phone: "+91-0000000000",

  location: {
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
  },

  language: "en",
  locale: "en_IN",

  copyright: `© ${new Date().getFullYear()} The History Project. All Rights Reserved.`,

  // =====================================
  // SEO
  // =====================================

  seo: {
    title: "The History Project | Documentary Platform",

    description:
      "Explore documentaries, forgotten kingdoms, historical archives, research articles, interviews, maps, podcasts, and cinematic storytelling.",

    keywords: [
      "History",
      "Documentary",
      "Historical Documentary",
      "Ancient India",
      "World History",
      "Kings",
      "Queens",
      "Civilizations",
      "Archives",
      "Research",
      "Culture",
      "Heritage",
      "Storytelling",
      "Films",
      "Podcast",
      "Timeline",
      "Historical Maps",
      "History Project",
    ],
  },

  // =====================================
  // Navigation
  // =====================================

  navigation: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Documentaries",
      href: "/documentaries",
    },
    {
      title: "History",
      href: "/history",
    },
    {
      title: "People",
      href: "/people",
    },
    {
      title: "Kingdoms",
      href: "/kingdoms",
    },
    {
      title: "Timeline",
      href: "/timeline",
    },
    {
      title: "Archive",
      href: "/archive",
    },
    {
      title: "Maps",
      href: "/maps",
    },
    {
      title: "Articles",
      href: "/articles",
    },
    {
      title: "Research",
      href: "/research",
    },
    {
      title: "Podcast",
      href: "/podcast",
    },
    {
      title: "Gallery",
      href: "/gallery",
    },
    {
      title: "Watch",
      href: "/watch",
    },
    {
      title: "Contact",
      href: "/contact",
    },
  ],

  // =====================================
  // Footer Links
  // =====================================

  footer: [
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Resources",
      href: "/resources",
    },
    {
      title: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      title: "Terms",
      href: "/terms",
    },
  ],

  // =====================================
  // Social Links
  // =====================================

  social: {
    youtube: "",
    instagram: "",
    facebook: "",
    x: "",
    linkedin: "",
    github: "",
  },

  // =====================================
  // Homepage Statistics
  // =====================================

  stats: [
    {
      title: "Documentaries",
      value: "100+",
    },
    {
      title: "Historical Articles",
      value: "1,000+",
    },
    {
      title: "Archives",
      value: "5,000+",
    },
    {
      title: "Research Papers",
      value: "250+",
    },
  ],

  // =====================================
  // Categories
  // =====================================

  categories: [
    "Ancient Civilizations",
    "Kingdoms",
    "Empires",
    "Freedom Movement",
    "World Wars",
    "Historical Personalities",
    "Archaeology",
    "Culture",
    "Religion",
    "Architecture",
    "Science",
    "Philosophy",
    "Mythology",
    "Maps",
    "Rare Documents",
  ],

  // =====================================
  // Feature Sections
  // =====================================

  features: [
    "Award-winning documentaries",
    "Interactive historical timeline",
    "Historical archive",
    "Expert interviews",
    "Historical maps",
    "Research papers",
    "Podcast episodes",
    "Photo galleries",
    "Educational resources",
  ],

  // =====================================
  // Theme
  // =====================================

  theme: {
    default: "dark",
    accent: "#B8860B",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export default siteConfig;