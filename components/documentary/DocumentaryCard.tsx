"use client";

import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Play, ArrowRight, MapPin } from "lucide-react";

export interface DocumentaryCardProps {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  category: string;
  duration: string;
  year: string;
  location: string;
  featured?: boolean;
}

export default function DocumentaryCard({
  title,
  slug,
  description,
  thumbnail,
  category,
  duration,
  year,
  location,
  featured = false,
}: DocumentaryCardProps) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-2xl hover:shadow-amber-500/10 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <Link href={`/documentaries/${slug}`}>
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={thumbnail}
            alt={title}
            fill
            priority={featured}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div className="absolute left-4 top-4">
            <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-black">
              {category}
            </span>
          </div>

          <div className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition group-hover:bg-amber-500">
            <Play
              className="ml-1 h-6 w-6 text-white group-hover:text-black"
              fill="currentColor"
            />
          </div>
        </div>
      </Link>

      <div className="space-y-4 p-6">
        <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{year}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>{duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{location}</span>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white transition group-hover:text-amber-400">
          {title}
        </h3>

        <p className="line-clamp-3 leading-7 text-zinc-400">
          {description}
        </p>

        <Link
          href={`/documentaries/${slug}`}
          className="inline-flex items-center gap-2 font-semibold text-amber-400 transition hover:gap-3"
        >
          Watch Documentary
          <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}