"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Landmark,
  ScrollText,
} from "lucide-react";

const timelineEvents = [
  {
    year: "3300 BCE",
    title: "Indus Valley Civilization",
    description:
      "One of the world's earliest urban civilizations with advanced city planning, drainage systems, and trade networks.",
    icon: Landmark,
  },
  {
    year: "563 BCE",
    title: "Life of Gautama Buddha",
    description:
      "The teachings of Buddha shaped philosophy, ethics, and spirituality across Asia and beyond.",
    icon: ScrollText,
  },
  {
    year: "320 CE",
    title: "Gupta Golden Age",
    description:
      "An era of remarkable achievements in mathematics, astronomy, literature, architecture, and art.",
    icon: CalendarDays,
  },
  {
    year: "1947",
    title: "Indian Independence",
    description:
      "India gained independence after a long freedom movement, beginning a new chapter in its modern history.",
    icon: Landmark,
  },
];

export default function TimelinePreview() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-amber-400">
            Historical Timeline
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Journey Through the Ages
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Explore defining moments that shaped civilizations, inspired
            generations, and transformed the course of human history.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-20">
          <div className="absolute left-5 top-0 hidden h-full w-1 rounded bg-slate-700 md:block" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon;

              return (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  className="relative flex flex-col gap-6 md:flex-row md:gap-10"
                >
                  {/* Icon */}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 shadow-lg shadow-amber-500/30">
                    <Icon className="h-6 w-6 text-slate-900" />
                  </div>

                  {/* Card */}
                  <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900 p-8 transition-all duration-300 hover:border-amber-500/40 hover:shadow-xl hover:shadow-amber-500/10">
                    <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                      {event.year}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      {event.title}
                    </h3>

                    <p className="mt-4 leading-7 text-slate-300">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link
            href="/timeline"
            className="inline-flex items-center gap-3 rounded-full bg-amber-500 px-8 py-4 text-base font-semibold text-slate-900 transition hover:bg-amber-400"
          >
            Explore Full Timeline
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}