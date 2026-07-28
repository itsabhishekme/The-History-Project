import type { Metadata } from "next";
import Link from "next/link";
import {
  Crown,
  Castle,
  ScrollText,
  MapPinned,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Kingdoms | The History Project",
  description:
    "Explore the great kingdoms and empires that shaped the history, culture, and civilization of India.",
};

const kingdoms = [
  {
    name: "Maurya Empire",
    period: "322 BCE – 185 BCE",
    capital: "Pataliputra",
    description:
      "Founded by Chandragupta Maurya, the Maurya Empire became one of the largest empires in Indian history and reached its greatest extent under Emperor Ashoka.",
  },
  {
    name: "Gupta Empire",
    period: "320 CE – 550 CE",
    capital: "Pataliputra",
    description:
      "Often called the Golden Age of India for its remarkable achievements in science, mathematics, literature, art, and philosophy.",
  },
  {
    name: "Chola Empire",
    period: "848 CE – 1279 CE",
    capital: "Thanjavur",
    description:
      "A powerful maritime empire known for naval dominance, magnificent temple architecture, and international trade.",
  },
  {
    name: "Vijayanagara Empire",
    period: "1336 CE – 1646 CE",
    capital: "Hampi",
    description:
      "One of South India's greatest empires, celebrated for culture, architecture, administration, and military strength.",
  },
  {
    name: "Maratha Empire",
    period: "1674 CE – 1818 CE",
    capital: "Raigad",
    description:
      "Established by Chhatrapati Shivaji Maharaj, the Marathas played a significant role in resisting Mughal expansion and shaping Indian history.",
  },
  {
    name: "Mughal Empire",
    period: "1526 CE – 1857 CE",
    capital: "Agra / Delhi",
    description:
      "Known for monumental architecture, administration, art, and cultural influence across the Indian subcontinent.",
  },
];

export default function KingdomsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-amber-50 via-white to-orange-100">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-center gap-3 text-amber-700">
            <Crown className="h-10 w-10" />
            <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold">
              Historical Kingdoms
            </span>
          </div>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight">
            Kingdoms of India
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Journey through the kingdoms and empires that shaped India's
            civilization, culture, architecture, governance, trade, and legacy.
            Every dynasty left behind stories waiting to be rediscovered.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/timeline"
              className="rounded-xl bg-black px-6 py-3 text-white transition hover:bg-slate-800"
            >
              Explore Timeline
            </Link>

            <Link
              href="/documentaries"
              className="rounded-xl border border-slate-300 px-6 py-3 transition hover:bg-slate-100"
            >
              Watch Documentaries
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-4">
        <div className="rounded-2xl border p-6">
          <Castle className="mb-4 h-10 w-10 text-amber-600" />
          <h2 className="text-3xl font-bold">500+</h2>
          <p className="mt-2 text-slate-600">Recorded Kingdoms</p>
        </div>

        <div className="rounded-2xl border p-6">
          <ScrollText className="mb-4 h-10 w-10 text-amber-600" />
          <h2 className="text-3xl font-bold">5000+</h2>
          <p className="mt-2 text-slate-600">Years of Civilization</p>
        </div>

        <div className="rounded-2xl border p-6">
          <MapPinned className="mb-4 h-10 w-10 text-amber-600" />
          <h2 className="text-3xl font-bold">28</h2>
          <p className="mt-2 text-slate-600">States Covered</p>
        </div>

        <div className="rounded-2xl border p-6">
          <Crown className="mb-4 h-10 w-10 text-amber-600" />
          <h2 className="text-3xl font-bold">100+</h2>
          <p className="mt-2 text-slate-600">Legendary Rulers</p>
        </div>
      </section>

      {/* Kingdom Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10">
          <h2 className="text-4xl font-bold">
            Featured Kingdoms & Empires
          </h2>

          <p className="mt-3 text-slate-600">
            Discover influential kingdoms that transformed the political,
            cultural, scientific, and artistic history of the Indian
            subcontinent.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {kingdoms.map((kingdom) => (
            <article
              key={kingdom.name}
              className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                <Crown className="h-8 w-8 text-amber-700" />
              </div>

              <h3 className="text-2xl font-bold">{kingdom.name}</h3>

              <p className="mt-2 text-sm font-medium text-amber-700">
                {kingdom.period}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Capital: {kingdom.capital}
              </p>

              <p className="mt-5 leading-7 text-slate-600">
                {kingdom.description}
              </p>

              <button className="mt-8 flex items-center gap-2 font-semibold text-amber-700 hover:text-black">
                Read More
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            History Lives Through Stories
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            The History Project documents forgotten kingdoms, remarkable
            leaders, archaeological discoveries, and cultural heritage through
            cinematic documentaries, research, and storytelling.
          </p>

          <Link
            href="/documentaries"
            className="mt-10 inline-flex rounded-xl bg-amber-500 px-8 py-4 font-semibold text-black transition hover:bg-amber-400"
          >
            Explore Documentaries
          </Link>
        </div>
      </section>
    </main>
  );
}