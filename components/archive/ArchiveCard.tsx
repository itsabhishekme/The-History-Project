'use client';

import Link from 'next/link';
import { Calendar, MapPin, Clock, ArrowRight, BookOpen } from 'lucide-react';

export interface ArchiveCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  year: string;
  readTime: string;
  image: string;
  slug: string;
}

export default function ArchiveCard({
  title,
  description,
  category,
  location,
  year,
  readTime,
  image,
  slug,
}: ArchiveCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-red-600 px-4 py-1 text-sm font-semibold text-white shadow-lg">
            {category}
          </span>
        </div>
      </div>

      <div className="space-y-5 p-6">
        <h2 className="line-clamp-2 text-2xl font-bold text-zinc-900 transition-colors duration-300 group-hover:text-red-600 dark:text-white">
          {title}
        </h2>

        <p className="line-clamp-3 leading-7 text-zinc-600 dark:text-zinc-300">
          {description}
        </p>

        <div className="grid grid-cols-1 gap-3 text-sm text-zinc-500 md:grid-cols-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-600" />
            <span>{location}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-red-600" />
            <span>{year}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-red-600" />
            <span>{readTime}</span>
          </div>

          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-red-600" />
            <span>Historical Archive</span>
          </div>
        </div>

        <Link
          href={`/archive/${slug}`}
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-red-700"
        >
          Explore Archive
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}