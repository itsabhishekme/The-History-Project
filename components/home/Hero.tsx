"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Camera,
  Clock3,
  Globe2,
  PlayCircle,
} from "lucide-react";

const stats = [
  {
    number: "5000+",
    label: "Years of History",
  },
  {
    number: "100+",
    label: "Documentaries Planned",
  },
  {
    number: "1000+",
    label: "Historical Stories",
  },
  {
    number: "50+",
    label: "Research Partners",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange-600/10 blur-3xl" />
    </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-300">
              <Camera className="mr-2 h-4 w-4" />
              A Soulful Chronicles Production
            </div>

            <h1 className="text-5xl font-extrabold leading-tight text-white md:text-6xl xl:text-7xl">
              Documenting
              <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Indian History
              </span>
              One Story At A Time
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              The History Project is a documentary platform dedicated to
              preserving civilizations, forgotten kingdoms, remarkable people,
              archaeology, culture, and untold stories through cinematic
              storytelling backed by research.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/watch"
                className="inline-flex items-center rounded-xl bg-amber-500 px-7 py-4 font-semibold text-black transition hover:bg-amber-400"
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Documentary
              </Link>

              <Link
                href="/documentaries"
                className="inline-flex items-center rounded-xl border border-slate-700 px-7 py-4 font-semibold text-white transition hover:border-amber-500 hover:bg-white/5"
              >
                Explore Library
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-white/5 p-5">
                <BookOpen className="mb-3 h-7 w-7 text-amber-400" />
                <h3 className="font-semibold text-white">
                  Research Based
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Verified historical research from trusted sources.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-white/5 p-5">
                <Globe2 className="mb-3 h-7 w-7 text-amber-400" />
                <h3 className="font-semibold text-white">
                  Global Stories
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  From ancient civilizations to modern history.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-white/5 p-5">
                <Clock3 className="mb-3 h-7 w-7 text-amber-400" />
                <h3 className="font-semibold text-white">
                  Timeless Archive
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Preserving history for future generations.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-white/5 shadow-2xl backdrop-blur">
              <img
                src="https://images.unsplash.com/photo-1518998053901-5348d3961a04?q=80&w=1400&auto=format&fit=crop"
                alt="Historical Documentary"
                className="h-[650px] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="absolute bottom-10 left-10 right-10">
                <span className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black">
                  Featured Documentary
                </span>

                <h2 className="mt-5 text-3xl font-bold text-white">
                  The Rise of Ancient Civilizations
                </h2>

                <p className="mt-3 text-slate-300">
                  Journey through archaeology, forgotten empires, and the
                  remarkable people who shaped our world.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Statistics */}
      <div className="border-t border-slate-800 bg-black/50 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center"
            >
              <h3 className="text-4xl font-extrabold text-amber-400">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}