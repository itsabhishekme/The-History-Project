import type { Metadata } from "next";
import Link from "next/link";
import {
  Mic,
  PlayCircle,
  Clock,
  CalendarDays,
  Headphones,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Podcast | The History Project",
  description:
    "Listen to historical stories, interviews with historians, archaeology discussions, forgotten kingdoms, and documentary conversations from The History Project.",
};

const featuredEpisode = {
  id: 1,
  title: "The Untold Story of Ancient India",
  description:
    "Journey through India's earliest civilizations, forgotten discoveries, and the foundations of one of the world's oldest cultures.",
  duration: "48 Minutes",
  date: "July 2026",
};

const episodes = [
  {
    id: 2,
    title: "Rise of the Mauryan Empire",
    duration: "42 Minutes",
    category: "Empire",
  },
  {
    id: 3,
    title: "The Mystery of Nalanda University",
    duration: "37 Minutes",
    category: "Education",
  },
  {
    id: 4,
    title: "Forgotten Queens of India",
    duration: "44 Minutes",
    category: "History",
  },
  {
    id: 5,
    title: "The Silk Route & Indian Trade",
    duration: "39 Minutes",
    category: "Trade",
  },
  {
    id: 6,
    title: "Archaeology Behind Ancient Temples",
    duration: "51 Minutes",
    category: "Archaeology",
  },
  {
    id: 7,
    title: "Stories Hidden Inside Forts",
    duration: "46 Minutes",
    category: "Architecture",
  },
];

export default function PodcastPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <div className="inline-flex items-center rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-medium text-yellow-400">
            <Mic className="mr-2 h-4 w-4" />
            Podcast Series
          </div>

          <h1 className="mt-8 text-5xl font-bold tracking-tight md:text-7xl">
            Voices From
            <span className="block text-yellow-400">History</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Explore remarkable stories, forgotten kingdoms, legendary rulers,
            archaeological discoveries, historians' interviews, and documentary
            conversations through our original podcast series.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/watch"
              className="rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400"
            >
              Watch Documentaries
            </Link>

            <Link
              href="/documentaries"
              className="rounded-lg border border-slate-700 px-6 py-3 transition hover:border-yellow-500"
            >
              Browse Films
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Episode */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">Featured Episode</h2>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="rounded-full bg-yellow-500 px-4 py-1 text-sm font-semibold text-black">
                Featured
              </span>

              <h3 className="mt-6 text-4xl font-bold">
                {featuredEpisode.title}
              </h3>

              <p className="mt-5 text-slate-300">
                {featuredEpisode.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {featuredEpisode.duration}
                </div>

                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  {featuredEpisode.date}
                </div>
              </div>

              <button className="mt-10 inline-flex items-center rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400">
                <PlayCircle className="mr-2 h-5 w-5" />
                Play Episode
              </button>
            </div>

            <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-950">
              <div className="text-center">
                <Headphones className="mx-auto h-24 w-24 text-yellow-400" />
                <p className="mt-6 text-slate-400">
                  Podcast Artwork / Audio Player
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-10 text-3xl font-bold">Latest Episodes</h2>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {episodes.map((episode) => (
            <article
              key={episode.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-yellow-500"
            >
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-yellow-400">
                {episode.category}
              </span>

              <h3 className="mt-5 text-2xl font-semibold">
                {episode.title}
              </h3>

              <div className="mt-4 flex items-center text-sm text-slate-400">
                <Clock className="mr-2 h-4 w-4" />
                {episode.duration}
              </div>

              <button className="mt-8 inline-flex items-center font-medium text-yellow-400 hover:text-yellow-300">
                Listen Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-4xl font-bold">
            Every Voice Preserves A Story
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-300">
            Subscribe to The History Project Podcast and discover the people,
            places, civilizations, and stories that shaped our world.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-lg bg-yellow-500 px-8 py-3 font-semibold text-black hover:bg-yellow-400">
              Subscribe
            </button>

            <Link
              href="/contact"
              className="rounded-lg border border-slate-700 px-8 py-3 hover:border-yellow-500"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}