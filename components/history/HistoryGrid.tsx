"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Landmark,
  Crown,
  ScrollText,
  Castle,
  ArrowRight,
} from "lucide-react";

interface HistoryItem {
  id: number;
  title: string;
  period: string;
  description: string;
  category: string;
  href: string;
  icon: React.ReactNode;
}

const historyData: HistoryItem[] = [
  {
    id: 1,
    title: "Ancient Civilisations",
    period: "3300 BCE – 1300 BCE",
    description:
      "Explore the remarkable journey of the Indus Valley Civilization, its cities, culture, architecture, and lasting influence on human history.",
    category: "Civilisation",
    href: "/history",
    icon: <Landmark className="h-8 w-8" />,
  },
  {
    id: 2,
    title: "Great Kingdoms",
    period: "600 BCE – 1857 CE",
    description:
      "Discover the rise and fall of India's greatest kingdoms, empires, legendary rulers, and their contributions to civilization.",
    category: "Kingdoms",
    href: "/kingdoms",
    icon: <Castle className="h-8 w-8" />,
  },
  {
    id: 3,
    title: "Kings & Queens",
    period: "Historical Figures",
    description:
      "Meet visionary rulers, fearless warriors, reformers, and queens whose leadership shaped generations.",
    category: "People",
    href: "/people",
    icon: <Crown className="h-8 w-8" />,
  },
  {
    id: 4,
    title: "Historical Documents",
    period: "Archives",
    description:
      "Browse manuscripts, inscriptions, maps, letters, and historical records preserved for future generations.",
    category: "Archive",
    href: "/archive",
    icon: <ScrollText className="h-8 w-8" />,
  },
];

export default function HistoryGrid() {
  return (
    <section className="py-24 bg-white dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-neutral-300 px-4 py-1 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
            History Collection
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-5xl">
            Discover Stories That Built Civilisations
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            Explore thousands of years of history through carefully researched
            documentaries, historical records, kingdoms, remarkable leaders,
            and preserved archives.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {historyData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm transition-all hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="inline-flex rounded-2xl bg-neutral-100 p-4 text-neutral-900 transition group-hover:bg-black group-hover:text-white dark:bg-neutral-800 dark:text-white dark:group-hover:bg-white dark:group-hover:text-black">
                {item.icon}
              </div>

              <div className="mt-6">
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                  {item.category}
                </span>

                <h3 className="mt-4 text-2xl font-bold text-neutral-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-neutral-500">
                  {item.period}
                </p>

                <p className="mt-5 leading-7 text-neutral-600 dark:text-neutral-400">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-black transition hover:gap-3 dark:text-white"
                >
                  Explore
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link
            href="/documentaries"
            className="inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-base font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
          >
            Explore All Documentaries
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}