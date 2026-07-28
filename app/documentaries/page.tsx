import type { Metadata } from "next";
import Link from "next/link";
import {
  Film,
  Calendar,
  Clock3,
  ArrowRight,
  PlayCircle,
  Search,
  Filter,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Documentaries | The History Project",
  description:
    "Explore documentary films, historical series, and visual storytelling from The History Project.",
};

type Documentary = {
  id: number;
  title: string;
  category: string;
  year: string;
  duration: string;
  description: string;
  slug: string;
};

const documentaries: Documentary[] = [
  {
    id: 1,
    title: "The Rise of Ancient India",
    category: "Ancient History",
    year: "2026",
    duration: "90 min",
    description:
      "A cinematic exploration of the earliest civilizations, kingdoms, and cultural foundations of India.",
    slug: "rise-of-ancient-india",
  },
  {
    id: 2,
    title: "Forgotten Kings",
    category: "Royal History",
    year: "2026",
    duration: "75 min",
    description:
      "Stories of remarkable rulers whose achievements shaped history but remain largely unknown.",
    slug: "forgotten-kings",
  },
  {
    id: 3,
    title: "Echoes of Empires",
    category: "Empires",
    year: "2026",
    duration: "84 min",
    description:
      "Journey through India's greatest empires and discover their lasting influence on the modern world.",
    slug: "echoes-of-empires",
  },
  {
    id: 4,
    title: "Voices of Freedom",
    category: "Freedom Movement",
    year: "2027",
    duration: "95 min",
    description:
      "The untold stories of people who contributed to India's struggle for independence.",
    slug: "voices-of-freedom",
  },
  {
    id: 5,
    title: "The Living Heritage",
    category: "Culture",
    year: "2027",
    duration: "70 min",
    description:
      "A visual celebration of India's traditions, rituals, architecture, and living heritage.",
    slug: "living-heritage",
  },
  {
    id: 6,
    title: "The History Project",
    category: "Documentary Series",
    year: "2027",
    duration: "10 Episodes",
    description:
      "A flagship documentary series documenting India's historical journey from ancient times to the present.",
    slug: "the-history-project",
  },
];

export default function DocumentariesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <span className="rounded-full border border-yellow-500/40 bg-yellow-500/10 px-4 py-1 text-sm font-medium text-yellow-400">
            Soulful Chronicles Production
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
            Documentary Library
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-slate-300">
            Discover powerful documentaries that preserve history, uncover
            forgotten stories, and celebrate humanity through cinematic
            storytelling.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/watch"
              className="flex items-center gap-2 rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400"
            >
              <PlayCircle className="h-5 w-5" />
              Watch Now
            </Link>

            <Link
              href="/research"
              className="rounded-xl border border-slate-700 px-6 py-3 font-semibold transition hover:border-yellow-500"
            >
              Research Archive
            </Link>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="border-b border-slate-800 bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />

            <input
              type="text"
              placeholder="Search documentaries..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3 pl-12 pr-4 outline-none focus:border-yellow-500"
            />
          </div>

          <button className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 hover:border-yellow-500">
            <Filter className="h-5 w-5" />
            Filter
          </button>
        </div>
      </section>

      {/* Documentary Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <h2 className="text-3xl font-bold">
            Featured Documentaries
          </h2>

          <p className="mt-3 text-slate-400">
            Explore our growing collection of historical and cultural films.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {documentaries.map((film) => (
            <article
              key={film.id}
              className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-yellow-500"
            >
              <div className="flex h-56 items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-black">
                <Film className="h-20 w-20 text-yellow-500" />
              </div>

              <div className="p-6">
                <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                  {film.category}
                </span>

                <h3 className="mt-5 text-2xl font-bold">
                  {film.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {film.year}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4" />
                    {film.duration}
                  </div>
                </div>

                <p className="mt-5 leading-7 text-slate-300">
                  {film.description}
                </p>

                <Link
                  href={`/watch/${film.slug}`}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-yellow-400 transition hover:text-yellow-300"
                >
                  Explore Documentary
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-4xl font-bold">
            Every Documentary Preserves a Legacy
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            The History Project is dedicated to documenting history with
            authenticity, research, and cinematic excellence. Every story
            matters. Every voice deserves to be remembered.
          </p>

          <div className="mt-10">
            <Link
              href="/contact"
              className="rounded-xl bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:bg-yellow-400"
            >
              Collaborate With Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}