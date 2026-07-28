"use client";

import { Calendar, MapPin, Landmark, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface HistoricalEventProps {
  id: string;
  title: string;
  year: string;
  location: string;
  era: string;
  description: string;
  image?: string;
  href?: string;
}

export default function HistoricalEvent({
  id,
  title,
  year,
  location,
  era,
  description,
  image,
  href = `/history/${id}`,
}: HistoricalEventProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-gray-800 dark:bg-gray-900"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image ?? "/images/history-placeholder.jpg"}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute left-5 top-5">
          <span className="rounded-full bg-amber-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow">
            {era}
          </span>
        </div>

        <div className="absolute bottom-5 left-5 right-5">
          <h2 className="text-2xl font-bold text-white">{title}</h2>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-5 p-6">
        <div className="flex flex-wrap gap-5 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-amber-600" />
            <span>{year}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-600" />
            <span>{location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Landmark className="h-4 w-4 text-amber-600" />
            <span>{era}</span>
          </div>
        </div>

        <p className="leading-7 text-gray-700 dark:text-gray-300">
          {description}
        </p>

        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-3 font-semibold text-white transition hover:bg-amber-700"
        >
          Explore Event
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}