"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Play,
  CalendarDays,
  Clock3,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function FeaturedFilm() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-20 text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=1920&auto=format&fit=crop')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid gap-12 lg:grid-cols-2 lg:items-center"
        >
          {/* Left Content */}
          <div>
            <span className="inline-flex rounded-full bg-red-600 px-4 py-1 text-sm font-semibold uppercase tracking-wider">
              Featured Documentary
            </span>

            <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
              Echoes of the Forgotten Kingdoms
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Travel through ancient forts, abandoned temples, forgotten
              battlefields, and hidden civilizations to uncover the stories
              that shaped India long before the modern world knew its name.
            </p>

            {/* Documentary Details */}
            <div className="mt-8 flex flex-wrap gap-6 text-zinc-300">
              <div className="flex items-center gap-2">
                <CalendarDays size={18} />
                <span>2026</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock3 size={18} />
                <span>95 Minutes</span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span>India</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/watch"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-4 text-base font-semibold transition hover:bg-red-700"
              >
                <Play size={20} />
                Watch Trailer
              </Link>

              <Link
                href="/documentaries"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 px-6 py-4 text-base font-semibold transition hover:border-red-600 hover:text-red-500"
              >
                Explore Documentary
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>

          {/* Right Side Poster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=900&auto=format&fit=crop"
                alt="Featured Documentary"
                className="h-[600px] w-full object-cover"
              />

              <div className="space-y-3 p-6">
                <h3 className="text-2xl font-bold">
                  Echoes of the Forgotten Kingdoms
                </h3>

                <p className="text-sm leading-7 text-zinc-400">
                  A cinematic journey exploring India's forgotten empires,
                  remarkable architecture, untold battles, and the people whose
                  legacies still echo through time.
                </p>

                <Link
                  href="/watch"
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-red-500 transition hover:text-red-400"
                >
                  View Details
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}