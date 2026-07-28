/**
 * ==========================================================
 * The History Project
 * A Soulful Chronicles Production
 * File: data/history.ts
 * ==========================================================
 */

export interface HistoryCategory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  period: string;
  startYear: number;
  endYear: number;
  image: string;
  featured: boolean;
}

export const historyCategories: HistoryCategory[] = [
  {
    id: "1",
    slug: "indus-valley-civilization",
    title: "Indus Valley Civilization",
    subtitle: "One of the World's Oldest Civilizations",
    description:
      "Explore the remarkable urban planning, trade, culture, and innovations of the Indus Valley Civilization.",
    period: "3300 BCE - 1300 BCE",
    startYear: -3300,
    endYear: -1300,
    image: "/images/history/indus-valley.jpg",
    featured: true,
  },
  {
    id: "2",
    slug: "vedic-period",
    title: "Vedic Period",
    subtitle: "The Foundation of Ancient India",
    description:
      "Discover the emergence of Vedic traditions, philosophy, literature, and early kingdoms.",
    period: "1500 BCE - 500 BCE",
    startYear: -1500,
    endYear: -500,
    image: "/images/history/vedic.jpg",
    featured: true,
  },
  {
    id: "3",
    slug: "maurya-empire",
    title: "Maurya Empire",
    subtitle: "India's First Great Empire",
    description:
      "Learn about Chandragupta Maurya, Ashoka, governance, diplomacy, and the spread of Buddhism.",
    period: "322 BCE - 185 BCE",
    startYear: -322,
    endYear: -185,
    image: "/images/history/maurya.jpg",
    featured: true,
  },
  {
    id: "4",
    slug: "gupta-empire",
    title: "Gupta Empire",
    subtitle: "The Golden Age of India",
    description:
      "An era known for achievements in science, mathematics, literature, astronomy, and art.",
    period: "320 CE - 550 CE",
    startYear: 320,
    endYear: 550,
    image: "/images/history/gupta.jpg",
    featured: true,
  },
  {
    id: "5",
    slug: "south-indian-kingdoms",
    title: "South Indian Kingdoms",
    subtitle: "Dynasties that Shaped Southern India",
    description:
      "Explore the Cholas, Cheras, Pandyas, Pallavas, and Vijayanagara Empire.",
    period: "300 BCE - 1700 CE",
    startYear: -300,
    endYear: 1700,
    image: "/images/history/chola.jpg",
    featured: true,
  },
  {
    id: "6",
    slug: "rajput-kingdoms",
    title: "Rajput Kingdoms",
    subtitle: "Warriors of Courage and Honor",
    description:
      "Discover legendary Rajput rulers, forts, architecture, and military traditions.",
    period: "600 CE - 1800 CE",
    startYear: 600,
    endYear: 1800,
    image: "/images/history/rajput.jpg",
    featured: false,
  },
  {
    id: "7",
    slug: "maratha-empire",
    title: "Maratha Empire",
    subtitle: "Rise of Swarajya",
    description:
      "Follow the rise of the Marathas under Chhatrapati Shivaji Maharaj and their successors.",
    period: "1674 CE - 1818 CE",
    startYear: 1674,
    endYear: 1818,
    image: "/images/history/maratha.jpg",
    featured: true,
  },
  {
    id: "8",
    slug: "freedom-movement",
    title: "Indian Freedom Movement",
    subtitle: "The Journey to Independence",
    description:
      "Explore the people, movements, and events that shaped India's independence.",
    period: "1857 CE - 1947 CE",
    startYear: 1857,
    endYear: 1947,
    image: "/images/history/freedom.jpg",
    featured: true,
  },
];

export const featuredHistory = historyCategories.filter(
  (item) => item.featured
);

export const getHistoryBySlug = (
  slug: string
): HistoryCategory | undefined => {
  return historyCategories.find((item) => item.slug === slug);
};

export const getHistoryById = (
  id: string
): HistoryCategory | undefined => {
  return historyCategories.find((item) => item.id === id);
};

export const getHistoryByPeriod = (
  period: string
): HistoryCategory[] => {
  return historyCategories.filter((item) =>
    item.period.toLowerCase().includes(period.toLowerCase())
  );
};

export const searchHistory = (
  keyword: string
): HistoryCategory[] => {
  const query = keyword.toLowerCase();

  return historyCategories.filter(
    (item) =>
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
  );
};

export const latestHistory = [...historyCategories].sort(
  (a, b) => b.startYear - a.startYear
);

export default historyCategories;