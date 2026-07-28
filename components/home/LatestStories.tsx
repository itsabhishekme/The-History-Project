"use client";

import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface Story {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  author: string;
  published: string;
  readTime: string;
}

const stories: Story[] = [
  {
    id: 1,
    title: "The Forgotten Kingdom That Changed Indian History",
    category: "History",
    excerpt:
      "Explore the rise and fall of a remarkable kingdom whose influence shaped politics, culture, and trade across the Indian subcontinent.",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200&q=80",
    author: "Soulful Chronicles Production",
    published: "28 Jul 2026",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Inside Ancient Indian Temples: Engineering Beyond Time",
    category: "Architecture",
    excerpt:
      "Discover how ancient builders created breathtaking temples using advanced planning, craftsmanship, and astronomical knowledge.",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=80",
    author: "Soulful Chronicles Production",
    published: "22 Jul 2026",
    readTime: "10 min read",
  },
  {
    id: 3,
    title: "Voices From Forgotten Villages",
    category: "Culture",
    excerpt:
      "A journey into oral traditions, local legends, and community memories that continue to preserve India's living heritage.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80",
    author: "Soulful Chronicles Production",
    published: "15 Jul 2026",
    readTime: "7 min read",
  },
];

export default function LatestStories() {
  return (
    <section className="bg-gray-50 py-20 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
            Stories & Research
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-5xl">
            Latest Stories
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-400">
            Explore powerful documentaries, forgotten civilizations,
            archaeological discoveries, and inspiring stories preserving the
            history and heritage of humanity.
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story, index) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-900"
            >
              <div className="overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-7">
                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                  {story.category}
                </span>

                <h3 className="mt-4 text-2xl font-bold leading-tight text-gray-900 transition group-hover:text-amber-600 dark:text-white">
                  {story.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                  {story.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {story.published}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    {story.readTime}
                  </div>
                </div>

                <div className="mt-5 border-t pt-5 dark:border-gray-800">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    By {story.author}
                  </p>
                </div>

                <Link
                  href={`/articles/${story.id}`}
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-amber-600 transition hover:gap-3 hover:text-amber-700"
                >
                  Read Story
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/articles"
            className="inline-flex items-center gap-3 rounded-full bg-amber-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-amber-700"
          >
            View All Stories
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}