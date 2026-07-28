import type { Metadata } from "next";
import { MapPin, Globe2, Compass, Landmark, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Historical Maps | The History Project",
  description:
    "Explore interactive historical maps showcasing ancient civilizations, kingdoms, empires, trade routes, battles, and cultural heritage across India and the world.",
};

const mapCategories = [
  {
    title: "Ancient Civilizations",
    description:
      "Discover the rise of early civilizations, settlements, and archaeological sites.",
    icon: Globe2,
  },
  {
    title: "Kingdoms & Empires",
    description:
      "Trace the geographical expansion and influence of powerful kingdoms and empires.",
    icon: Landmark,
  },
  {
    title: "Trade Routes",
    description:
      "Explore historic trade networks including the Silk Road and Indian Ocean routes.",
    icon: Compass,
  },
  {
    title: "Historical Battles",
    description:
      "Locate significant battlefields that shaped civilizations and history.",
    icon: MapPin,
  },
];

export default function MapsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
            Historical Atlas
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-6xl">
            Explore History Through Maps
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-slate-300">
            Journey across time with carefully researched historical maps that
            reveal ancient civilizations, kingdoms, trade routes, monuments,
            battles, and cultural heritage.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-200">
              Explore Maps
            </button>

            <button className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-slate-900">
              Browse Collections
            </button>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="border-b bg-slate-50">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-8">
          <Search className="h-5 w-5 text-slate-500" />

          <input
            type="text"
            placeholder="Search historical maps..."
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-slate-900"
          />
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold">Map Collections</h2>

          <p className="mt-4 max-w-3xl text-slate-600">
            Browse curated historical map collections documenting the evolution
            of civilizations, kingdoms, cultures, and significant events.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {mapCategories.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Map */}
      <section className="bg-slate-100 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-medium text-white">
              Featured Collection
            </span>

            <h2 className="mt-6 text-4xl font-bold">
              Historical Atlas of India
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-700">
              Follow the evolution of India's geography from ancient
              civilizations through regional kingdoms, medieval empires,
              colonial territories, and the modern republic using visually rich
              historical maps.
            </p>

            <button className="mt-8 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700">
              View Atlas
            </button>
          </div>

          <div className="flex items-center justify-center rounded-3xl border-2 border-dashed border-slate-400 bg-white p-12">
            <div className="text-center">
              <MapPin className="mx-auto mb-5 h-16 w-16 text-slate-500" />

              <h3 className="text-2xl font-bold">Interactive Map Preview</h3>

              <p className="mt-3 text-slate-600">
                Historical map visualization will appear here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            Every Map Tells a Story
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            The History Project is dedicated to documenting humanity through
            verified research, historical evidence, and immersive storytelling.
          </p>

          <button className="mt-10 rounded-lg bg-white px-8 py-4 font-semibold text-slate-900 transition hover:bg-slate-200">
            Explore the Archive
          </button>
        </div>
      </section>
    </main>
  );
}