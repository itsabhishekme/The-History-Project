// data/documentaries.ts

export interface Documentary {
  id: string;
  slug: string;

  title: string;
  subtitle: string;
  tagline: string;
  synopsis: string;
  description: string;

  category:
    | "History"
    | "Civilization"
    | "Kingdom"
    | "Biography"
    | "Culture"
    | "Archaeology"
    | "War"
    | "Freedom"
    | "Religion"
    | "Society";

  featured: boolean;

  duration: string;
  language: string;
  country: string;
  releaseYear: number;

  status: "Released" | "Coming Soon" | "In Production";

  poster: string;
  banner: string;
  thumbnail: string;
  trailer: string;
  video: string;

  director: string;
  producer: string;
  production: string;
  narrator: string;

  writers: string[];
  cinematographers: string[];
  editors: string[];
  composers: string[];

  cast: string[];

  filmingLocations: string[];

  tags: string[];

  timeline: {
    period: string;
    year: string;
  };

  gallery: string[];

  streaming: {
    youtube?: string;
    netflix?: string;
    amazon?: string;
    website?: string;
  };

  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const documentaries: Documentary[] = [
  {
    id: "DOC-001",

    slug: "rise-of-bharat",

    title: "Rise of Bharat",

    subtitle: "The Untold Story of an Ancient Civilization",

    tagline: "Every civilization leaves an echo.",

    synopsis:
      "A cinematic journey through India's forgotten kingdoms, innovations, philosophy, and cultural legacy.",

    description:
      "Rise of Bharat explores thousands of years of Indian history through archaeology, historical evidence, ancient literature, architecture, and expert insights. From the Indus Valley Civilization to the rise of powerful kingdoms, the documentary uncovers stories that shaped one of the world's oldest civilizations.",

    category: "History",

    featured: true,

    duration: "90 Minutes",

    language: "English",

    country: "India",

    releaseYear: 2027,

    status: "Coming Soon",

    poster: "/images/documentaries/rise-of-bharat/poster.jpg",

    banner: "/images/documentaries/rise-of-bharat/banner.jpg",

    thumbnail: "/images/documentaries/rise-of-bharat/thumb.jpg",

    trailer: "/videos/trailers/rise-of-bharat.mp4",

    video: "/videos/documentaries/rise-of-bharat.mp4",

    director: "Abhishek Shrivastava",

    producer: "Soulful Chronicles Production",

    production: "Soulful Chronicles Production",

    narrator: "Coming Soon",

    writers: [
      "Abhishek Shrivastava"
    ],

    cinematographers: [
      "TBA"
    ],

    editors: [
      "TBA"
    ],

    composers: [
      "TBA"
    ],

    cast: [],

    filmingLocations: [
      "Delhi",
      "Bihar",
      "Uttar Pradesh",
      "Rajasthan",
      "Tamil Nadu",
      "Karnataka",
      "Madhya Pradesh",
      "Odisha"
    ],

    tags: [
      "India",
      "History",
      "Documentary",
      "Civilization",
      "Ancient India",
      "Culture",
      "Kings",
      "Heritage"
    ],

    timeline: {
      period: "3000 BCE - Present",
      year: "3000 BCE - 2027"
    },

    gallery: [
      "/images/gallery/history-1.jpg",
      "/images/gallery/history-2.jpg",
      "/images/gallery/history-3.jpg",
      "/images/gallery/history-4.jpg",
      "/images/gallery/history-5.jpg"
    ],

    streaming: {
      youtube: "",
      netflix: "",
      amazon: "",
      website: "/watch/rise-of-bharat"
    },

    seo: {
      title:
        "Rise of Bharat | The History Project",

      description:
        "Explore the forgotten history of India through a cinematic documentary experience.",

      keywords: [
        "India",
        "History",
        "Documentary",
        "Ancient India",
        "Indian Kings",
        "Civilization",
        "The History Project"
      ]
    }
  },

  {
    id: "DOC-002",

    slug: "forgotten-kingdoms",

    title: "Forgotten Kingdoms",

    subtitle: "Empires That Changed History",

    tagline:
      "History remembers the victors. We remember everyone.",

    synopsis:
      "Discover remarkable kingdoms whose stories deserve wider recognition.",

    description:
      "Forgotten Kingdoms explores influential dynasties, remarkable architecture, governance, trade, and cultural achievements through historical research and expert commentary.",

    category: "Kingdom",

    featured: false,

    duration: "75 Minutes",

    language: "English",

    country: "India",

    releaseYear: 2027,

    status: "In Production",

    poster: "/images/documentaries/forgotten-kingdoms/poster.jpg",

    banner: "/images/documentaries/forgotten-kingdoms/banner.jpg",

    thumbnail: "/images/documentaries/forgotten-kingdoms/thumb.jpg",

    trailer: "",

    video: "",

    director: "Abhishek Shrivastava",

    producer: "Soulful Chronicles Production",

    production: "Soulful Chronicles Production",

    narrator: "TBA",

    writers: [
      "Research Team"
    ],

    cinematographers: [
      "TBA"
    ],

    editors: [
      "TBA"
    ],

    composers: [
      "TBA"
    ],

    cast: [],

    filmingLocations: [
      "Hampi",
      "Chittorgarh",
      "Konark",
      "Khajuraho"
    ],

    tags: [
      "Kingdom",
      "Empire",
      "History",
      "Architecture"
    ],

    timeline: {
      period: "600 BCE - 1800 CE",
      year: "600 BCE - 1800 CE"
    },

    gallery: [],

    streaming: {
      website: "/watch/forgotten-kingdoms"
    },

    seo: {
      title:
        "Forgotten Kingdoms | The History Project",

      description:
        "Explore powerful kingdoms and their lasting contributions to history.",

      keywords: [
        "Kingdoms",
        "Empires",
        "History",
        "Documentary"
      ]
    }
  },

  {
    id: "DOC-003",

    slug: "echoes-of-history",

    title: "Echoes of History",

    subtitle: "Stories Written in Stone",

    tagline:
      "Every monument tells a story.",

    synopsis:
      "Travel across historic sites to uncover evidence preserved through architecture, inscriptions, and archaeology.",

    description:
      "Echoes of History examines forts, temples, monuments, inscriptions, and archaeological discoveries that illuminate different chapters of India's past.",

    category: "Archaeology",

    featured: false,

    duration: "60 Minutes",

    language: "English",

    country: "India",

    releaseYear: 2028,

    status: "Coming Soon",

    poster: "/images/documentaries/echoes/poster.jpg",

    banner: "/images/documentaries/echoes/banner.jpg",

    thumbnail: "/images/documentaries/echoes/thumb.jpg",

    trailer: "",

    video: "",

    director: "Abhishek Shrivastava",

    producer: "Soulful Chronicles Production",

    production: "Soulful Chronicles Production",

    narrator: "TBA",

    writers: [
      "Research Team"
    ],

    cinematographers: [
      "TBA"
    ],

    editors: [
      "TBA"
    ],

    composers: [
      "TBA"
    ],

    cast: [],

    filmingLocations: [
      "Ajanta",
      "Ellora",
      "Nalanda",
      "Sanchi"
    ],

    tags: [
      "Archaeology",
      "Monuments",
      "History"
    ],

    timeline: {
      period: "Ancient India",
      year: "500 BCE - Present"
    },

    gallery: [],

    streaming: {
      website: "/watch/echoes-of-history"
    },

    seo: {
      title:
        "Echoes of History | The History Project",

      description:
        "A documentary exploring India's monuments and archaeological heritage.",

      keywords: [
        "Archaeology",
        "Monuments",
        "History",
        "India"
      ]
    }
  }
];

export const featuredDocumentaries = documentaries.filter(
  (documentary) => documentary.featured
);

export const releasedDocumentaries = documentaries.filter(
  (documentary) => documentary.status === "Released"
);

export const comingSoonDocumentaries = documentaries.filter(
  (documentary) => documentary.status === "Coming Soon"
);

export const inProductionDocumentaries = documentaries.filter(
  (documentary) => documentary.status === "In Production"
);

export const getDocumentaryBySlug = (
  slug: string
): Documentary | undefined => {
  return documentaries.find(
    (documentary) => documentary.slug === slug
  );
};

export const getDocumentariesByCategory = (
  category: Documentary["category"]
): Documentary[] => {
  return documentaries.filter(
    (documentary) => documentary.category === category
  );
};

export default documentaries;