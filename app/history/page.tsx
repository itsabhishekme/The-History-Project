import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark,
  Crown,
  ScrollText,
  Map,
  Users,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "History | The History Project",
  description:
    "Explore the rich history of civilizations, kingdoms, cultures, revolutions, and historical events through documentaries and research.",
};

const historyCategories = [
  {
    title: "Ancient Civilizations",
    description:
      "Discover the origins of human civilization, architecture, culture, and innovation.",
    icon: Landmark,
    href: "/history",
  },
  {
    title: "Kings & Kingdoms",
    description:
      "Learn about legendary rulers, empires, battles, diplomacy, and governance.",
    icon: Crown,
    href: "/kingdoms",
  },
  {
    title: "Historical Documents",
    description:
      "Explore manuscripts, inscriptions, archives, and primary historical records.",
    icon: ScrollText,
    href: "/archive",
  },
  {
    title: "Historical Maps",
    description:
      "Visualize the rise and fall of kingdoms, trade routes, and ancient borders.",
    icon: Map,
    href: "/maps",
  },
  {
    title: "Great Personalities",
    description:
      "Read about influential leaders, scientists, philosophers, artists, and visionaries.",
    icon: Users,
    href: "/people",
  },
  {
    title: "Research Library",
    description:
      "Access articles, timelines, documentary references, and educational resources.",
    icon: BookOpen,
    href: "/research",
  },
];

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
            The History Project
          </p>

          <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-6xl">
            History Shapes
            <span className="block text-amber-400">Our Future.</span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-300">
            Every civilization leaves behind stories, monuments, traditions,
            and lessons. The History Project documents humanity's collective
            journey through research, storytelling, and cinematic documentaries.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/documentaries"
              className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400"
            >
              Watch Documentaries
            </Link>

            <Link
              href="/timeline"
              className="rounded-lg border border-white px-6 py-3 font-semibold hover:bg-white hover:text-black transition"
            >
              Explore Timeline
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-4xl">
          <h2 className="text-4xl font-bold">
            Preserving History Through Documentary Storytelling
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Our mission is to document historical events, forgotten kingdoms,
            cultural heritage, archaeological discoveries, and remarkable
            individuals whose stories deserve to be preserved for future
            generations.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {historyCategories.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-xl bg-amber-100 p-4">
                  <Icon className="h-8 w-8 text-amber-700" />
                </div>

                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>

                <div className="mt-8 flex items-center font-semibold text-amber-700">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5 transition group-hover:translate-x-2" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quote */}
      <section className="bg-gray-100">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <blockquote className="text-3xl font-bold leading-relaxed italic">
            "History belongs to everyone. Preserving it is our shared
            responsibility."
          </blockquote>

          <p className="mt-6 text-gray-600">
            — The History Project | A Soulful Chronicles Production
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="text-4xl font-bold">
            Join Us in Preserving History
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">
            Whether you are a historian, filmmaker, researcher, student, or
            storyteller, your contribution can help preserve the world's
            historical legacy.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex rounded-lg bg-amber-500 px-8 py-4 text-lg font-bold text-black transition hover:bg-amber-400"
          >
            Get Involved
          </Link>
        </div>
      </section>
    </main>
  );
}