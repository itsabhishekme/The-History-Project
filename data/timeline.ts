export interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  category:
    | "Civilization"
    | "Kingdom"
    | "Empire"
    | "Science"
    | "Culture"
    | "Religion"
    | "Freedom"
    | "Modern";
  location: string;
  description: string;
  image: string;
  featured: boolean;
}

export const timeline: TimelineEvent[] = [
  {
    id: 1,
    year: "c. 7000 BCE",
    title: "Mehrgarh Settlement",
    category: "Civilization",
    location: "Balochistan",
    description:
      "Mehrgarh is among the earliest known farming settlements in South Asia, showing evidence of agriculture, domestication, and early village life.",
    image: "/images/timeline/mehrgarh.jpg",
    featured: true,
  },
  {
    id: 2,
    year: "c. 3300–1300 BCE",
    title: "Indus Valley Civilization",
    category: "Civilization",
    location: "Harappa & Mohenjo-daro",
    description:
      "One of the world's earliest urban civilizations, known for planned cities, drainage systems, standardized weights, and long-distance trade.",
    image: "/images/timeline/indus-valley.jpg",
    featured: true,
  },
  {
    id: 3,
    year: "c. 1500 BCE",
    title: "Vedic Period",
    category: "Culture",
    location: "Northern India",
    description:
      "The Vedic period saw the composition of the Vedas and the development of early philosophical, cultural, and social traditions.",
    image: "/images/timeline/vedic-period.jpg",
    featured: false,
  },
  {
    id: 4,
    year: "563 BCE",
    title: "Birth of Gautama Buddha",
    category: "Religion",
    location: "Lumbini",
    description:
      "Siddhartha Gautama, later known as Buddha, founded Buddhism, influencing spiritual thought across Asia.",
    image: "/images/timeline/buddha.jpg",
    featured: true,
  },
  {
    id: 5,
    year: "327 BCE",
    title: "Alexander's Campaign",
    category: "Kingdom",
    location: "Northwest India",
    description:
      "Alexander the Great entered the northwestern Indian subcontinent, encountering local kingdoms including that of King Porus.",
    image: "/images/timeline/alexander.jpg",
    featured: false,
  },
  {
    id: 6,
    year: "321 BCE",
    title: "Mauryan Empire Established",
    category: "Empire",
    location: "Pataliputra",
    description:
      "Chandragupta Maurya founded the Mauryan Empire, creating one of the largest political entities in ancient India.",
    image: "/images/timeline/maurya.jpg",
    featured: true,
  },
  {
    id: 7,
    year: "268 BCE",
    title: "Reign of Ashoka",
    category: "Empire",
    location: "Mauryan Empire",
    description:
      "Following the Kalinga War, Ashoka promoted principles associated with dhamma and supported the spread of Buddhism.",
    image: "/images/timeline/ashoka.jpg",
    featured: true,
  },
  {
    id: 8,
    year: "320 CE",
    title: "Gupta Empire",
    category: "Empire",
    location: "Northern India",
    description:
      "The Gupta period is associated with major developments in mathematics, astronomy, literature, and the arts.",
    image: "/images/timeline/gupta.jpg",
    featured: true,
  },
  {
    id: 9,
    year: "499 CE",
    title: "Aryabhata's Contributions",
    category: "Science",
    location: "Kusumapura",
    description:
      "Aryabhata made influential contributions to mathematics and astronomy, including work on place value and planetary motion.",
    image: "/images/timeline/aryabhata.jpg",
    featured: false,
  },
  {
    id: 10,
    year: "985 CE",
    title: "Chola Maritime Expansion",
    category: "Empire",
    location: "Southern India",
    description:
      "The Chola Empire expanded maritime trade and influence across the Indian Ocean and Southeast Asia.",
    image: "/images/timeline/chola.jpg",
    featured: true,
  },
  {
    id: 11,
    year: "1526",
    title: "First Battle of Panipat",
    category: "Empire",
    location: "Panipat",
    description:
      "Babur defeated Ibrahim Lodi, marking the beginning of the Mughal Empire in northern India.",
    image: "/images/timeline/panipat.jpg",
    featured: false,
  },
  {
    id: 12,
    year: "1674",
    title: "Coronation of Shivaji",
    category: "Kingdom",
    location: "Raigad Fort",
    description:
      "Shivaji Maharaj was crowned and established the Maratha kingdom, which later became a major regional power.",
    image: "/images/timeline/shivaji.jpg",
    featured: true,
  },
  {
    id: 13,
    year: "1757",
    title: "Battle of Plassey",
    category: "Modern",
    location: "Plassey",
    description:
      "The Battle of Plassey marked a turning point in the expansion of the British East India Company's influence.",
    image: "/images/timeline/plassey.jpg",
    featured: false,
  },
  {
    id: 14,
    year: "1857",
    title: "Revolt of 1857",
    category: "Freedom",
    location: "Northern India",
    description:
      "A major uprising against the East India Company involving soldiers, rulers, and civilians across several regions.",
    image: "/images/timeline/1857.jpg",
    featured: true,
  },
  {
    id: 15,
    year: "1885",
    title: "Indian National Congress Founded",
    category: "Freedom",
    location: "Bombay",
    description:
      "The Indian National Congress was established and later became central to the movement for independence.",
    image: "/images/timeline/congress.jpg",
    featured: false,
  },
  {
    id: 16,
    year: "1930",
    title: "Salt March",
    category: "Freedom",
    location: "Gujarat",
    description:
      "The Salt March was a major act of civil disobedience against the British salt laws.",
    image: "/images/timeline/salt-march.jpg",
    featured: true,
  },
  {
    id: 17,
    year: "1942",
    title: "Quit India Movement",
    category: "Freedom",
    location: "India",
    description:
      "A nationwide movement demanding an end to British rule during World War II.",
    image: "/images/timeline/quit-india.jpg",
    featured: true,
  },
  {
    id: 18,
    year: "15 August 1947",
    title: "India Becomes Independent",
    category: "Modern",
    location: "New Delhi",
    description:
      "India achieved independence, ending British colonial rule and beginning a new chapter as a sovereign nation.",
    image: "/images/timeline/independence.jpg",
    featured: true,
  },
  {
    id: 19,
    year: "26 January 1950",
    title: "Constitution Comes into Force",
    category: "Modern",
    location: "New Delhi",
    description:
      "The Constitution of India came into effect, establishing India as a democratic republic.",
    image: "/images/timeline/constitution.jpg",
    featured: true,
  },
  {
    id: 20,
    year: "Present",
    title: "Preserving History Through Documentary",
    category: "Modern",
    location: "India",
    description:
      "Ongoing research, archaeology, archives, museums, and documentary filmmaking continue to expand and preserve understanding of India's diverse history.",
    image: "/images/timeline/documentary.jpg",
    featured: true,
  },
];

export const featuredTimeline = timeline.filter((event) => event.featured);

export const sortedTimeline = [...timeline].sort((a, b) =>
  a.year.localeCompare(b.year)
);

export const getTimelineByCategory = (
  category: TimelineEvent["category"]
): TimelineEvent[] => {
  return timeline.filter((event) => event.category === category);
};

export const getTimelineById = (
  id: number
): TimelineEvent | undefined => {
  return timeline.find((event) => event.id === id);
};

export default timeline;