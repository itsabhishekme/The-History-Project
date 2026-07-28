"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Landmark,
  Crown,
  ScrollText,
  Globe2,
  ArrowRight,
} from "lucide-react";

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
}

const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    year: "3300–1300 BCE",
    title: "Indus Valley Civilization",
    description:
      "One of the world's earliest urban civilizations, known for advanced city planning, drainage systems, and trade networks.",
    category: "Civilization",
    icon: <Landmark size={22} />,
  },
  {
    id: 2,
    year: "1500–600 BCE",
    title: "Vedic Period",
    description:
      "Development of Vedic literature, philosophy, social structures, and the foundations of many Indian traditions.",
    category: "Culture",
    icon: <ScrollText size={22} />,
  },
  {
    id: 3,
    year: "322 BCE",
    title: "Mauryan Empire",
    description:
      "Chandragupta Maurya established one of India's largest empires, later expanded by Emperor Ashoka.",
    category: "Empire",
    icon: <Crown size={22} />,
  },
  {
    id: 4,
    year: "320 CE",
    title: "Gupta Empire",
    description:
      "A period often called the Golden Age of India, marked by major achievements in mathematics, astronomy, literature, and art.",
    category: "Golden Age",
    icon: <Globe2 size={22} />,
  },
  {
    id: 5,
    year: "1947",
    title: "Independence",
    description:
      "India achieved independence, marking the beginning of a new democratic nation.",
    category: "Modern India",
    icon: <CalendarDays size={22} />,
  },
];

export default function Timeline() {
  return (
    <section className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-amber-400">
            Historical Timeline
          </span>

          <h2 className="mt-6 text-4xl font-extrabold md:text-5xl">
            Journey Through Time
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Explore defining moments that shaped civilizations, kingdoms,
            cultures, and the story of humanity through documentary storytelling.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-1 rounded bg-amber-500 md:block" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative flex flex-col gap-6 md:flex-row"
              >
                {/* Icon */}
                <div className="relative z-10 hidden md:flex">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-black shadow-lg">
                    {event.icon}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 rounded-3xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:border-amber-500 hover:shadow-xl hover:shadow-amber-500/10">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                    <span className="rounded-full bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-400">
                      {event.year}
                    </span>

                    <span className="rounded-full border border-slate-700 px-4 py-2 text-xs uppercase tracking-widest text-slate-400">
                      {event.category}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold">{event.title}</h3>

                  <p className="leading-8 text-slate-300">
                    {event.description}
                  </p>

                  <button className="mt-6 inline-flex items-center gap-2 font-semibold text-amber-400 transition hover:text-amber-300">
                    Explore Story
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}