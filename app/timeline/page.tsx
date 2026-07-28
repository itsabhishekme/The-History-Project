import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarDays,
  Crown,
  Landmark,
  ArrowRight,
  Clock3,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Historical Timeline | The History Project",
  description:
    "Explore India's historical journey through an interactive timeline of civilizations, kingdoms, empires, and defining moments.",
};

const timeline = [
  {
    year: "3300–1300 BCE",
    title: "Indus Valley Civilization",
    description:
      "One of the world's earliest urban civilizations, known for advanced city planning, drainage systems, trade, and craftsmanship.",
    icon: Landmark,
  },
  {
    year: "1500–600 BCE",
    title: "Vedic Period",
    description:
      "Formation of the Vedas, early kingdoms, philosophical traditions, and the foundations of Indian culture.",
    icon: CalendarDays,
  },
  {
    year: "322–185 BCE",
    title: "Maurya Empire",
    description:
      "The first empire to unify much of the Indian subcontinent under Chandragupta Maurya and later Emperor Ashoka.",
    icon: Crown,
  },
  {
    year: "320–550 CE",
    title: "Gupta Empire",
    description:
      "Often regarded as India's Golden Age for science, mathematics, literature, astronomy, and art.",
    icon: Clock3,
  },
  {
    year: "1206–1526",
    title: "Delhi Sultanate",
    description:
      "A significant period of political transformation, architecture, administration, and cultural exchange.",
    icon: Landmark,
  },
  {
    year: "1526–1857",
    title: "Mughal Empire",
    description:
      "An era remembered for architectural achievements, governance, literature, and artistic excellence.",
    icon: Crown,
  },
  {
    year: "1858–1947",
    title: "British Rule",
    description:
      "Colonial administration, social reforms, industrial changes, and the rise of the Indian independence movement.",
    icon: CalendarDays,
  },
  {
    year: "1947",
    title: "Independent India",
    description:
      "India gained independence and began its journey as the world's largest democracy.",
    icon: Landmark,
  },
];

export default function TimelinePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <span className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium">
            The History Project
          </span>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight md:text-6xl">
            Historical Timeline
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Journey through thousands of years of Indian civilization—from the
            earliest settlements and powerful kingdoms to independence and the
            modern era.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="space-y-10">
          {timeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex gap-6">
                {/* Left */}
                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
                    <Icon size={24} />
                  </div>

                  {index !== timeline.length - 1 && (
                    <div className="mt-2 h-full w-px bg-slate-300" />
                  )}
                </div>

                {/* Right */}
                <div className="flex-1 rounded-2xl border bg-white p-8 shadow-sm transition hover:shadow-lg">
                  <span className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    {item.year}
                  </span>

                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h2>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            Every Era Has a Story Worth Preserving
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            The History Project documents civilizations, kingdoms, people,
            culture, and untold stories through research-driven documentaries,
            photography, archives, and immersive storytelling.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/documentaries"
              className="inline-flex items-center rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Explore Documentaries
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>

            <Link
              href="/archive"
              className="inline-flex items-center rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-slate-900"
            >
              Visit Archive
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}