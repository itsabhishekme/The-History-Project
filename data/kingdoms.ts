// ===============================================
// The History Project
// File: data/kingdoms.ts
// Description: Historical Kingdoms Data
// ===============================================

export interface Kingdom {
  id: number;
  slug: string;
  name: string;
  dynasty: string;
  capital: string;
  founder: string;
  ruler: string;
  period: string;
  region: string;
  presentDay: string[];
  language: string[];
  religion: string[];
  area: string;
  description: string;
  achievements: string[];
  legacy: string[];
  image: string;
  banner: string;
  map: string;
  featured: boolean;
}

export const kingdoms: Kingdom[] = [
  {
    id: 1,
    slug: "maurya-empire",
    name: "Maurya Empire",
    dynasty: "Maurya Dynasty",
    capital: "Pataliputra",
    founder: "Chandragupta Maurya",
    ruler: "Ashoka the Great",
    period: "322 BCE – 185 BCE",
    region: "Indian Subcontinent",
    presentDay: [
      "India",
      "Pakistan",
      "Bangladesh",
      "Nepal",
      "Afghanistan"
    ],
    language: [
      "Prakrit",
      "Sanskrit"
    ],
    religion: [
      "Hinduism",
      "Buddhism",
      "Jainism"
    ],
    area: "Approx. 5 Million km²",
    description:
      "The Maurya Empire became one of the largest empires in ancient Indian history and is remembered for administrative excellence and the reign of Emperor Ashoka.",
    achievements: [
      "Largest empire in ancient India",
      "Ashokan Edicts",
      "Efficient administration",
      "Expansion of Buddhism",
      "Road and trade development"
    ],
    legacy: [
      "National Symbol of India",
      "Ashoka Chakra",
      "Rock Edicts",
      "Ancient governance model"
    ],
    image: "/images/kingdoms/maurya.jpg",
    banner: "/images/banners/maurya-banner.jpg",
    map: "/maps/maurya-map.jpg",
    featured: true
  },

  {
    id: 2,
    slug: "gupta-empire",
    name: "Gupta Empire",
    dynasty: "Gupta Dynasty",
    capital: "Pataliputra",
    founder: "Sri Gupta",
    ruler: "Chandragupta II",
    period: "320 CE – 550 CE",
    region: "Northern India",
    presentDay: [
      "India",
      "Bangladesh"
    ],
    language: [
      "Sanskrit"
    ],
    religion: [
      "Hinduism",
      "Buddhism",
      "Jainism"
    ],
    area: "Approx. 3.5 Million km²",
    description:
      "Known as the Golden Age of India because of remarkable achievements in science, mathematics, astronomy, literature, and art.",
    achievements: [
      "Decimal Number System",
      "Aryabhata's discoveries",
      "Kalidasa's literature",
      "Temple architecture",
      "Economic prosperity"
    ],
    legacy: [
      "Golden Age of India",
      "Scientific advancement",
      "Classical Sanskrit literature"
    ],
    image: "/images/kingdoms/gupta.jpg",
    banner: "/images/banners/gupta-banner.jpg",
    map: "/maps/gupta-map.jpg",
    featured: true
  },

  {
    id: 3,
    slug: "chola-empire",
    name: "Chola Empire",
    dynasty: "Chola Dynasty",
    capital: "Thanjavur",
    founder: "Vijayalaya Chola",
    ruler: "Rajaraja Chola I",
    period: "848 CE – 1279 CE",
    region: "Southern India",
    presentDay: [
      "India",
      "Sri Lanka",
      "Malaysia",
      "Indonesia"
    ],
    language: [
      "Tamil"
    ],
    religion: [
      "Hinduism"
    ],
    area: "Maritime Empire",
    description:
      "The Cholas developed one of Asia's most influential naval powers and expanded trade across Southeast Asia.",
    achievements: [
      "Powerful Navy",
      "Brihadeeswara Temple",
      "International Trade",
      "Efficient Local Governance",
      "Temple Architecture"
    ],
    legacy: [
      "UNESCO Heritage Monuments",
      "Tamil Culture",
      "Naval Expansion"
    ],
    image: "/images/kingdoms/chola.jpg",
    banner: "/images/banners/chola-banner.jpg",
    map: "/maps/chola-map.jpg",
    featured: true
  },

  {
    id: 4,
    slug: "vijayanagara-empire",
    name: "Vijayanagara Empire",
    dynasty: "Sangama Dynasty",
    capital: "Hampi",
    founder: "Harihara I",
    ruler: "Krishnadevaraya",
    period: "1336 CE – 1646 CE",
    region: "South India",
    presentDay: [
      "India"
    ],
    language: [
      "Kannada",
      "Telugu",
      "Tamil",
      "Sanskrit"
    ],
    religion: [
      "Hinduism"
    ],
    area: "Southern Peninsula",
    description:
      "A prosperous South Indian empire renowned for architecture, literature, commerce, and military strength.",
    achievements: [
      "Hampi City",
      "Temple Architecture",
      "Cultural Renaissance",
      "Trade with Europe",
      "Strong Economy"
    ],
    legacy: [
      "UNESCO World Heritage Site",
      "South Indian Heritage"
    ],
    image: "/images/kingdoms/vijayanagara.jpg",
    banner: "/images/banners/vijayanagara-banner.jpg",
    map: "/maps/vijayanagara-map.jpg",
    featured: true
  },

  {
    id: 5,
    slug: "maratha-empire",
    name: "Maratha Empire",
    dynasty: "Bhonsle Dynasty",
    capital: "Raigad",
    founder: "Chhatrapati Shivaji Maharaj",
    ruler: "Shivaji Maharaj",
    period: "1674 CE – 1818 CE",
    region: "Western & Central India",
    presentDay: [
      "India"
    ],
    language: [
      "Marathi"
    ],
    religion: [
      "Hinduism"
    ],
    area: "Large Confederacy",
    description:
      "The Maratha Empire emerged as a major political and military power in early modern India with a focus on regional administration and strategic warfare.",
    achievements: [
      "Fort Architecture",
      "Naval Defence",
      "Guerrilla Warfare",
      "Administrative Reforms",
      "Regional Expansion"
    ],
    legacy: [
      "Maratha Confederacy",
      "Historic Forts",
      "Military Strategy"
    ],
    image: "/images/kingdoms/maratha.jpg",
    banner: "/images/banners/maratha-banner.jpg",
    map: "/maps/maratha-map.jpg",
    featured: true
  },

  {
    id: 6,
    slug: "mughal-empire",
    name: "Mughal Empire",
    dynasty: "Timurid Dynasty",
    capital: "Agra",
    founder: "Babur",
    ruler: "Akbar",
    period: "1526 CE – 1857 CE",
    region: "Indian Subcontinent",
    presentDay: [
      "India",
      "Pakistan",
      "Bangladesh"
    ],
    language: [
      "Persian",
      "Urdu"
    ],
    religion: [
      "Islam"
    ],
    area: "Approx. 4 Million km²",
    description:
      "The Mughal Empire influenced architecture, administration, literature, agriculture, and urban development across much of the Indian subcontinent.",
    achievements: [
      "Taj Mahal",
      "Red Fort",
      "Administrative Reforms",
      "Art & Architecture",
      "Revenue System"
    ],
    legacy: [
      "Indo-Islamic Architecture",
      "Historic Monuments"
    ],
    image: "/images/kingdoms/mughal.jpg",
    banner: "/images/banners/mughal-banner.jpg",
    map: "/maps/mughal-map.jpg",
    featured: false
  }
];

/**
 * Featured Kingdoms
 */
export const featuredKingdoms = kingdoms.filter(
  (kingdom) => kingdom.featured
);

/**
 * Find by Slug
 */
export const getKingdomBySlug = (slug: string) =>
  kingdoms.find((kingdom) => kingdom.slug === slug);

/**
 * Search Kingdoms
 */
export const searchKingdoms = (query: string) => {
  const value = query.toLowerCase();

  return kingdoms.filter(
    (kingdom) =>
      kingdom.name.toLowerCase().includes(value) ||
      kingdom.ruler.toLowerCase().includes(value) ||
      kingdom.founder.toLowerCase().includes(value) ||
      kingdom.region.toLowerCase().includes(value) ||
      kingdom.dynasty.toLowerCase().includes(value)
  );
};

/**
 * Total Kingdom Count
 */
export const totalKingdoms = kingdoms.length;