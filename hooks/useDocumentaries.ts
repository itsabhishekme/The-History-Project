"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * Documentary Category
 */
export type DocumentaryCategory =
  | "History"
  | "Kings & Queens"
  | "Civilizations"
  | "Culture"
  | "Archaeology"
  | "Freedom Movement"
  | "Biography"
  | "War"
  | "Spirituality"
  | "Research";

/**
 * Documentary Interface
 */
export interface Documentary {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;

  category: DocumentaryCategory;

  duration: number;

  releaseYear: number;

  featured: boolean;

  thumbnail: string;

  banner: string;

  trailer: string;

  director: string;

  producer: string;

  language: string;

  rating: number;

  views: number;

  tags: string[];
}

/**
 * Sample Documentary Data
 */

const DOCUMENTARIES: Documentary[] = [
  {
    id: "1",
    slug: "rise-of-maurya",
    title: "Rise of the Maurya Empire",
    subtitle: "The Beginning of Imperial India",
    description:
      "Explore the rise of the Mauryan Empire and the vision that transformed the Indian subcontinent.",
    category: "History",
    duration: 92,
    releaseYear: 2026,
    featured: true,
    thumbnail: "/images/maurya.jpg",
    banner: "/images/banners/maurya.jpg",
    trailer: "/videos/maurya.mp4",
    director: "Soulful Chronicles Production",
    producer: "Soulful Chronicles Production",
    language: "English",
    rating: 4.9,
    views: 180000,
    tags: ["Maurya", "Empire", "India"],
  },
  {
    id: "2",
    slug: "forgotten-kings",
    title: "Forgotten Kings of India",
    subtitle: "Stories History Almost Lost",
    description:
      "Discover remarkable rulers whose stories deserve global recognition.",
    category: "Kings & Queens",
    duration: 74,
    releaseYear: 2026,
    featured: true,
    thumbnail: "/images/kings.jpg",
    banner: "/images/banners/kings.jpg",
    trailer: "/videos/kings.mp4",
    director: "Soulful Chronicles Production",
    producer: "Soulful Chronicles Production",
    language: "English",
    rating: 4.8,
    views: 120000,
    tags: ["Kings", "Heritage", "History"],
  },
  {
    id: "3",
    slug: "indus-civilization",
    title: "Indus Valley Civilization",
    subtitle: "The World's Earliest Urban Society",
    description:
      "Journey into one of the most advanced ancient civilizations.",
    category: "Civilizations",
    duration: 88,
    releaseYear: 2025,
    featured: false,
    thumbnail: "/images/indus.jpg",
    banner: "/images/banners/indus.jpg",
    trailer: "/videos/indus.mp4",
    director: "Soulful Chronicles Production",
    producer: "Soulful Chronicles Production",
    language: "English",
    rating: 4.7,
    views: 94000,
    tags: ["Indus", "Archaeology", "Civilization"],
  },
];

/**
 * Hook
 */

export default function useDocumentaries() {
  const [documentaries, setDocumentaries] =
    useState<Documentary[]>(DOCUMENTARIES);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState<
    DocumentaryCategory | "All"
  >("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const filteredDocumentaries = useMemo(() => {
    return documentaries.filter((documentary) => {
      const matchesSearch =
        documentary.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        documentary.description
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        documentary.tags.some((tag) =>
          tag.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        category === "All"
          ? true
          : documentary.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [documentaries, search, category]);

  const featuredDocumentaries = useMemo(() => {
    return documentaries.filter(
      (documentary) => documentary.featured
    );
  }, [documentaries]);

  const latestDocumentaries = useMemo(() => {
    return [...documentaries].sort(
      (a, b) => b.releaseYear - a.releaseYear
    );
  }, [documentaries]);

  const categories = useMemo(
    () => [
      "All",
      "History",
      "Kings & Queens",
      "Civilizations",
      "Culture",
      "Archaeology",
      "Freedom Movement",
      "Biography",
      "War",
      "Spirituality",
      "Research",
    ] as const,
    []
  );

  const totalDocumentaries = documentaries.length;

  const totalViews = documentaries.reduce(
    (total, documentary) => total + documentary.views,
    0
  );

  const averageRating =
    documentaries.reduce(
      (total, documentary) => total + documentary.rating,
      0
    ) / documentaries.length;

  return {
    loading,

    documentaries,

    filteredDocumentaries,

    featuredDocumentaries,

    latestDocumentaries,

    categories,

    totalDocumentaries,

    totalViews,

    averageRating,

    search,

    setSearch,

    category,

    setCategory,

    setDocumentaries,
  };
}