'use client';

import Link from 'next/link';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

export interface HistoryCardProps {
  title: string;
  period: string;
  location: string;
  description: string;
  image: string;
  slug: string;
  category: string;
}

export default function HistoryCard({
  title,
  period,
  location,
  description,
  image,
  slug,
  category,
}: HistoryCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-neutral-800 dark:bg-neutral-900">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-red-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            {category}
          </span>
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div>
          <h3 className="mb-3 text-2xl font-bold text-neutral-900 transition-colors duration-300 group-hover:text-red-700 dark:text-white">
            {title}
          </h3>

          <p className="line-clamp-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-red-700" />
            <span>{period}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-red-700" />
            <span>{location}</span>
          </div>
        </div>

        <Link
          href={`/history/${slug}`}
          className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-red-800"
        >
          Explore Story
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}