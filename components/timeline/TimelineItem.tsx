"use client";

import { Calendar, MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export interface TimelineItemProps {
  id: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  location?: string;
  image?: string;
  href?: string;
  category?: string;
  featured?: boolean;
}

export default function TimelineItem({
  year,
  title,
  subtitle,
  description,
  location,
  href = "#",
  category,
  featured = false,
}: TimelineItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative pl-10"
    >
      {/* Timeline Line */}
      <div className="absolute left-4 top-0 h-full w-[2px] bg-gray-200 dark:bg-gray-700" />

      {/* Timeline Dot */}
      <div
        className={`absolute left-1 top-6 h-6 w-6 rounded-full border-4 ${
          featured
            ? "border-amber-500 bg-amber-500"
            : "border-blue-600 bg-white dark:bg-slate-900"
        }`}
      />

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        {/* Header */}
        <div className="border-b border-gray-100 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white dark:border-slate-700">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-amber-500 px-4 py-1 text-sm font-semibold text-black">
              {year}
            </span>

            {category && (
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                {category}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-bold">{title}</h3>

          {subtitle && (
            <p className="mt-2 text-gray-300">{subtitle}</p>
          )}
        </div>

        {/* Content */}
        <div className="space-y-5 p-6">
          <p className="leading-8 text-gray-700 dark:text-gray-300">
            {description}
          </p>

          {location && (
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="h-4 w-4" />
            <span>{year}</span>
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-amber-500 hover:text-black"
          >
            Read Full Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}