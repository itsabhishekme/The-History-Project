"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, MapPin, ArrowRight, FolderArchive } from "lucide-react";

interface ArchiveItem {
  id: number;
  title: string;
  year: string;
  location: string;
  category: string;
  image: string;
  description: string;
  href: string;
}

const archiveItems: ArchiveItem[] = [
  {
    id: 1,
    title: "Indus Valley Civilization",
    year: "3300–1300 BCE",
    location: "Harappa & Mohenjo-daro",
    category: "Ancient Civilization",
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=1200&q=80",
    description:
      "Discover one of the world's earliest urban civilizations through archaeology, architecture, trade, and innovation.",
    href: "/archive/indus-valley",
  },
  {
    id: 2,
    title: "Mauryan Empire",
    year: "322–185 BCE",
    location: "Ancient India",
    category: "Empire",
    image:
      "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1200&q=80",
    description:
      "Explore the rise of one of India's greatest empires under Chandragupta Maurya and Emperor Ashoka.",
    href: "/archive/mauryan-empire",
  },
  {
    id: 3,
    title: "Vijayanagara Kingdom",
    year: "1336–1646",
    location: "Hampi",
    category: "Kingdom",
    image:
      "https://images.unsplash.com/photo-1589308454676-22a0e7cdbb65?w=1200&q=80",
    description:
      "A journey through the magnificent temples, markets, and cultural achievements of Vijayanagara.",
    href: "/archive/vijayanagara",
  },
  {
    id: 4,
    title: "Maratha Confederacy",
    year: "1674–1818",
    location: "Western India",
    category: "History",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    description:
      "The rise of a powerful confederacy that transformed the political landscape of the Indian subcontinent.",
    href: "/archive/maratha",
  },
  {
    id: 5,
    title: "The Freedom Movement",
    year: "1857–1947",
    location: "India",
    category: "Modern History",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&q=80",
    description:
      "Stories, documents, photographs, and voices that shaped India's path to independence.",
    href: "/archive/freedom-movement",
  },
  {
    id: 6,
    title: "Ancient Temples of India",
    year: "Various Periods",
    location: "Across India",
    category: "Architecture",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
    description:
      "Preserving India's architectural masterpieces through documentary storytelling and research.",
    href: "/archive/temples",
  },
];

export default function ArchiveGrid() {
  return (
    <section className="bg-zinc-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-400">
            <FolderArchive size={16} />
            Historical Archive
          </div>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Explore the Documentary Archive
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Discover civilizations, kingdoms, historical figures, rare
            collections, archaeological discoveries, and untold stories
            preserved by <strong>The History Project</strong>.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {archiveItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />

                <span className="absolute left-5 top-5 rounded-full bg-amber-500 px-4 py-1 text-sm font-semibold text-black">
                  {item.category}
                </span>
              </div>

              <div className="space-y-5 p-6">
                <h3 className="text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {item.year}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {item.location}
                  </div>
                </div>

                <p className="leading-7 text-zinc-400">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 font-semibold text-amber-400 transition hover:text-amber-300"
                >
                  Explore Archive
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}