export interface HistoricalPerson {
  id: string;
  slug: string;
  name: string;
  title: string;
  era: string;
  birth?: string;
  death?: string;
  dynasty?: string;
  region: string;
  category:
    | "King"
    | "Queen"
    | "Emperor"
    | "Empress"
    | "Warrior"
    | "Freedom Fighter"
    | "Scholar"
    | "Saint"
    | "Scientist"
    | "Reformer";

  image: string;
  banner: string;

  shortDescription: string;
  biography: string;

  achievements: string[];
  legacy: string[];

  timeline: {
    year: string;
    event: string;
  }[];

  gallery: string[];

  documentary: {
    title: string;
    duration: string;
    trailer: string;
    watch: string;
  };

  quotes: string[];

  references: string[];

  featured: boolean;
}

export const people: HistoricalPerson[] = [
  {
    id: "1",
    slug: "ashoka",
    name: "Ashoka",
    title: "Emperor of the Maurya Empire",
    era: "Ancient India",
    birth: "304 BCE",
    death: "232 BCE",
    dynasty: "Maurya Dynasty",
    region: "Magadha",

    category: "Emperor",

    image: "/images/people/ashoka.jpg",
    banner: "/images/banners/ashoka-banner.jpg",

    shortDescription:
      "One of India's greatest emperors who transformed from conqueror to promoter of peace and Buddhism.",

    biography:
      "Ashoka ruled one of the largest empires in Indian history. After the devastating Kalinga War, he embraced Buddhism and dedicated his reign to peace, justice, and welfare.",

    achievements: [
      "Unified a vast Indian empire",
      "Spread Buddhism across Asia",
      "Established hospitals and roads",
      "Created Ashokan Edicts",
      "Promoted religious tolerance"
    ],

    legacy: [
      "Lion Capital of Ashoka became India's National Emblem.",
      "Ashoka Chakra appears on the Indian National Flag.",
      "Remembered as one of history's greatest rulers."
    ],

    timeline: [
      {
        year: "304 BCE",
        event: "Born"
      },
      {
        year: "268 BCE",
        event: "Crowned Emperor"
      },
      {
        year: "261 BCE",
        event: "Kalinga War"
      },
      {
        year: "260 BCE",
        event: "Accepted Buddhism"
      },
      {
        year: "232 BCE",
        event: "Death"
      }
    ],

    gallery: [
      "/images/gallery/ashoka-1.jpg",
      "/images/gallery/ashoka-2.jpg",
      "/images/gallery/ashoka-3.jpg"
    ],

    documentary: {
      title: "Ashoka: The Emperor of Peace",
      duration: "52 Minutes",
      trailer: "/videos/trailers/ashoka.mp4",
      watch: "/watch/ashoka"
    },

    quotes: [
      "All men are my children.",
      "Victory through Dharma is the greatest victory."
    ],

    references: [
      "Ashokan Edicts",
      "Archaeological Survey Reports",
      "Historical Research"
    ],

    featured: true
  },

  {
    id: "2",
    slug: "shivaji-maharaj",
    name: "Chhatrapati Shivaji Maharaj",
    title: "Founder of the Maratha Empire",
    era: "Medieval India",
    birth: "1630",
    death: "1680",
    dynasty: "Bhonsle",

    region: "Maharashtra",

    category: "King",

    image: "/images/people/shivaji.jpg",
    banner: "/images/banners/shivaji-banner.jpg",

    shortDescription:
      "A visionary king known for military strategy, naval strength, and self-rule.",

    biography:
      "Shivaji Maharaj established the Maratha Empire and introduced progressive governance, effective administration, and strong fortifications.",

    achievements: [
      "Founded the Maratha Empire",
      "Built India's first organized navy",
      "Captured numerous forts",
      "Promoted efficient administration"
    ],

    legacy: [
      "Symbol of courage and leadership.",
      "Inspired generations of freedom fighters."
    ],

    timeline: [
      {
        year: "1630",
        event: "Birth"
      },
      {
        year: "1645",
        event: "Captured Torna Fort"
      },
      {
        year: "1674",
        event: "Coronation"
      },
      {
        year: "1680",
        event: "Death"
      }
    ],

    gallery: [
      "/images/gallery/shivaji-1.jpg",
      "/images/gallery/shivaji-2.jpg"
    ],

    documentary: {
      title: "Rise of the Marathas",
      duration: "60 Minutes",
      trailer: "/videos/trailers/shivaji.mp4",
      watch: "/watch/shivaji-maharaj"
    },

    quotes: [
      "Freedom is a blessing."
    ],

    references: [
      "Maratha Chronicles",
      "Historical Records"
    ],

    featured: true
  },

  {
    id: "3",
    slug: "rani-lakshmibai",
    name: "Rani Lakshmibai",
    title: "Queen of Jhansi",
    era: "Colonial India",
    birth: "1828",
    death: "1858",

    dynasty: "Maratha",

    region: "Jhansi",

    category: "Queen",

    image: "/images/people/lakshmibai.jpg",
    banner: "/images/banners/lakshmibai-banner.jpg",

    shortDescription:
      "Fearless queen who became a symbol of resistance during the 1857 uprising.",

    biography:
      "Rani Lakshmibai led her forces with remarkable courage against the British during the First War of Independence.",

    achievements: [
      "Led Jhansi during the 1857 rebellion",
      "Inspired women across generations",
      "Became an icon of Indian resistance"
    ],

    legacy: [
      "National symbol of bravery."
    ],

    timeline: [
      {
        year: "1828",
        event: "Birth"
      },
      {
        year: "1857",
        event: "Revolt of 1857"
      },
      {
        year: "1858",
        event: "Martyrdom"
      }
    ],

    gallery: [
      "/images/gallery/lakshmibai-1.jpg"
    ],

    documentary: {
      title: "The Warrior Queen",
      duration: "48 Minutes",
      trailer: "/videos/trailers/lakshmibai.mp4",
      watch: "/watch/rani-lakshmibai"
    },

    quotes: [
      "I shall not surrender my Jhansi."
    ],

    references: [
      "British Records",
      "Indian Historical Archives"
    ],

    featured: true
  }
];

export const featuredPeople = people.filter(
  (person) => person.featured
);

export const kings = people.filter(
  (person) =>
    person.category === "King" ||
    person.category === "Emperor"
);

export const queens = people.filter(
  (person) =>
    person.category === "Queen" ||
    person.category === "Empress"
);

export const freedomFighters = people.filter(
  (person) => person.category === "Freedom Fighter"
);

export function getPersonBySlug(slug: string) {
  return people.find((person) => person.slug === slug);
}

export function searchPeople(query: string) {
  const keyword = query.toLowerCase();

  return people.filter(
    (person) =>
      person.name.toLowerCase().includes(keyword) ||
      person.title.toLowerCase().includes(keyword) ||
      person.region.toLowerCase().includes(keyword) ||
      person.era.toLowerCase().includes(keyword)
  );
}

export default people;