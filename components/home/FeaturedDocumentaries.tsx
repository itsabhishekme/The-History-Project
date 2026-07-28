"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ArrowRight,
  PlayCircle,
  Globe,
  Landmark,
  Users,
} from "lucide-react";

type Documentary = {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  year: string;
  slug: string;
  icon: React.ReactNode;
};

const documentaries: Documentary[] = [
  {
    id: 1,
    title: "The Forgotten Kings of India",
    description:
      "Discover the untold stories of powerful rulers whose legacy shaped the Indian subcontinent.",
    category: "History",
    duration: "58 Min",
    year: "2026",
    slug: "/watch/forgotten-kings-of-india",
    icon: <Landmark className="h-8 w-8" />,
  },
  {
    id: 2,
    title: "Echoes of the Indus Civilization",
    description:
      "Journey through one of the world's oldest urban civilizations using archaeology and modern research.",
    category: "Ancient Civilization",
    duration: "72 Min",
    year: "2026",
    slug: "/watch/echoes-of-the-indus",
    icon: <Globe className="h-8 w-8" />,
  },
  {
    id: 3,
    title: "Unsung Heroes",
    description:
      "The remarkable stories of ordinary people who changed history but were rarely remembered.",
    category: "Biography",
    duration: "48 Min",
    year: "2026",
    slug: "/watch/unsung-heroes",
    icon: <Users className="h-8 w-8" />,
  },
];

export default function FeaturedDocumentaries() {
  return (
    <section className="bg-white py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
            Featured Documentaries
          </span>

          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
            Stories That Preserve History
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Explore carefully researched documentary films that uncover
            forgotten civilizations, remarkable leaders, historical events, and
            inspiring human stories.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {documentaries.map((film, index) => (
            <motion.article
              key={film.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Thumbnail */}
              <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-red-600">
                <div className="absolute inset-0 bg-black/20" />

                <PlayCircle className="absolute h-16 w-16 text-white transition group-hover:scale-110" />

                <div className="relative text-white">{film.icon}</div>
              </div>

              {/* Content */}
              <div className="space-y-5 p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {film.category}
                  </span>

                  <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Calendar className="h-4 w-4" />
                    {film.year}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 transition group-hover:text-amber-600 dark:text-white">
                  {film.title}
                </h3>

                <p className="leading-7 text-slate-600 dark:text-slate-400">
                  {film.description}
                </p>

                <div className="flex items-center justify-between border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Clock className="h-4 w-4" />
                    {film.duration}
                  </div>

                  <Link
                    href={film.slug}
                    className="inline-flex items-center gap-2 font-semibold text-amber-600 transition hover:gap-3"
                  >
                    Watch Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Link
            href="/documentaries"
            className="inline-flex items-center gap-3 rounded-full bg-amber-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-amber-700"
          >
            View All Documentaries
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}