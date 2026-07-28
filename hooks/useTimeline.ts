"use client";

import { useEffect, useMemo, useState } from "react";

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  category:
    | "Ancient"
    | "Medieval"
    | "Colonial"
    | "Modern"
    | "Culture"
    | "Documentary";
  location: string;
  image?: string;
  featured?: boolean;
}

const DEFAULT_TIMELINE: TimelineEvent[] = [
  {
    id: "1",
    year: "3300 BCE",
    title: "Indus Valley Civilization",
    description:
      "One of the world's earliest urban civilizations flourished across northwestern India and present-day Pakistan.",
    category: "Ancient",
    location: "Harappa & Mohenjo-daro",
    featured: true,
  },
  {
    id: "2",
    year: "563 BCE",
    title: "Birth of Gautama Buddha",
    description:
      "The birth of Siddhartha Gautama, whose teachings shaped Buddhism across Asia.",
    category: "Ancient",
    location: "Lumbini",
  },
  {
    id: "3",
    year: "322 BCE",
    title: "Mauryan Empire",
    description:
      "Chandragupta Maurya established one of India's first great empires.",
    category: "Ancient",
    location: "Pataliputra",
    featured: true,
  },
  {
    id: "4",
    year: "268 BCE",
    title: "Reign of Ashoka",
    description:
      "Emperor Ashoka embraced Buddhism after the Kalinga War and promoted peace throughout his empire.",
    category: "Ancient",
    location: "Mauryan Empire",
  },
  {
    id: "5",
    year: "320 CE",
    title: "Gupta Empire",
    description:
      "The Gupta period is often regarded as a golden age of science, mathematics, literature, and art.",
    category: "Ancient",
    location: "Northern India",
  },
  {
    id: "6",
    year: "1526",
    title: "Battle of Panipat",
    description:
      "Babur defeated Ibrahim Lodi, marking the beginning of the Mughal Empire.",
    category: "Medieval",
    location: "Panipat",
  },
  {
    id: "7",
    year: "1674",
    title: "Coronation of Shivaji Maharaj",
    description:
      "Shivaji Maharaj was crowned as Chhatrapati and established the Maratha Kingdom.",
    category: "Medieval",
    location: "Raigad Fort",
    featured: true,
  },
  {
    id: "8",
    year: "1757",
    title: "Battle of Plassey",
    description:
      "The East India Company gained significant political control in India.",
    category: "Colonial",
    location: "Plassey",
  },
  {
    id: "9",
    year: "1857",
    title: "First War of Independence",
    description:
      "A major uprising against British rule that became a defining moment in Indian history.",
    category: "Colonial",
    location: "India",
    featured: true,
  },
  {
    id: "10",
    year: "1947",
    title: "Indian Independence",
    description:
      "India achieved independence after nearly two centuries of British rule.",
    category: "Modern",
    location: "New Delhi",
    featured: true,
  },
];

export function useTimeline() {
  const [timeline, setTimeline] =
    useState<TimelineEvent[]>(DEFAULT_TIMELINE);

  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] =
    useState<string>("All");

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(timeline.map((event) => event.category)),
    ];
  }, [timeline]);

  const filteredTimeline = useMemo(() => {
    return timeline.filter((event) => {
      const matchesCategory =
        selectedCategory === "All" ||
        event.category === selectedCategory;

      const matchesSearch =
        event.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        event.description
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        event.location
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        event.year
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [timeline, selectedCategory, searchTerm]);

  const featuredTimeline = useMemo(() => {
    return timeline.filter((event) => event.featured);
  }, [timeline]);

  const addEvent = (event: TimelineEvent) => {
    setTimeline((previous) => [...previous, event]);
  };

  const removeEvent = (id: string) => {
    setTimeline((previous) =>
      previous.filter((event) => event.id !== id)
    );
  };

  const updateEvent = (
    id: string,
    updatedEvent: Partial<TimelineEvent>
  ) => {
    setTimeline((previous) =>
      previous.map((event) =>
        event.id === id
          ? { ...event, ...updatedEvent }
          : event
      )
    );
  };

  const resetTimeline = () => {
    setTimeline(DEFAULT_TIMELINE);
    setSelectedCategory("All");
    setSearchTerm("");
  };

  return {
    loading,
    timeline,
    filteredTimeline,
    featuredTimeline,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    addEvent,
    removeEvent,
    updateEvent,
    resetTimeline,
  };
}

export default useTimeline;