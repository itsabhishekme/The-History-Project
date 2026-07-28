"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Film,
  PlayCircle,
  ArrowRight,
} from "lucide-react";

interface Documentary {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  duration: string;
  year: string;
  category: string;
  featured: boolean;
}

const documentaries: Documentary[] = [
  {
    id: 1,
    title: "The Forgotten Kings of India",
    slug: "forgotten-kings-of-india",
    description:
      "Discover the untold stories of India's forgotten rulers who shaped civilizations, culture, and history.",
    thumbnail: "/images/documentaries/forgotten-kings.jpg",
    duration: "1h 28m",
    year: "2026",
    category: "History",
    featured: true,
  },
  {
    id: 2,
    title: "Echoes of Ancient Civilizations",
    slug: "echoes-of-ancient-civilizations",
    description:
      "Journey through India's earliest civilizations, archaeological discoveries, and timeless heritage.",
    thumbnail: "/images/documentaries/ancient-civilizations.jpg",
    duration: "58m",
    year: "2026",
    category: "Archaeology",
    featured: true,
  },
  {
    id: 3,
    title: "The Living Temples",
    slug: "the-living-temples",
    description:
      "Exploring India's magnificent temples, architecture, engineering, and cultural significance.",
    thumbnail: "/images/documentaries/living-temples.jpg",
    duration: "46m",
    year: "2025",
    category: "Culture",
    featured: false,
  },
  {
    id: 4,
    title: "Warriors of Bharat",
    slug: "warriors-of-bharat",
    description:
      "Stories of legendary warriors whose courage changed the course of history.",
    thumbnail: "/images/documentaries/warriors.jpg",
    duration: "1h 12m",
    year: "2025",
    category: "Military History",
    featured: false,
  },
  {
    id: 5,
    title: "Mysteries of Lost Kingdoms",
    slug: "mysteries-of-lost-kingdoms",
    description:
      "An investigation into forgotten kingdoms buried beneath time and history.",
    thumbnail: "/images/documentaries/lost-kingdoms.jpg",
    duration: "1h 05m",
    year: "2024",
    category: "History",
    featured: false,
  },
  {
    id: 6,
    title: "Beyond the Monuments",
    slug: "beyond-the-monuments",
    description:
      "The human stories behind India's iconic monuments and historical landmarks.",
    thumbnail: "/images/documentaries/monuments.jpg",
    duration: "52m",
    year: "2024",
    category: "Heritage",
    featured: false,
  },
];

export default function DocumentaryGrid() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-red-100 px-4 py-1 text-sm font-semibold text-red-600 dark:bg-red-900/20 dark:text-red-400">
            Documentary Collection
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Discover Stories That Matter
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Every documentary is carefully researched and crafted to preserve
            history, culture, and human stories for future generations.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {documentaries.map((film, index) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Thumbnail */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={film.thumbnail}
                  alt={film.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm text-white backdrop-blur">
                  <Film size={15} />
                  {film.category}
                </div>

                <div className="absolute right-5 top-5">
                  <button className="rounded-full bg-red-600 p-3 text-white transition hover:scale-110 hover:bg-red-700">
                    <PlayCircle size={24} />
                  </button>
                </div>

                {film.featured && (
                  <div className="absolute left-5 top-5 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold uppercase text-black">
                    Featured
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 transition group-hover:text-red-600 dark:text-white">
                  {film.title}
                </h3>

                <p className="mt-4 text-slate-600 dark:text-slate-300">
                  {film.description}
                </p>

                {/* Meta */}
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {film.year}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {film.duration}
                  </div>
                </div>

                {/* Button */}
                <Link
                  href={`/documentaries/${film.slug}`}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-red-600 transition hover:gap-3"
                >
                  Watch Documentary
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link
            href="/watch"
            className="inline-flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-red-700"
          >
            Explore All Documentaries
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}