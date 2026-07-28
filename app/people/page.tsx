import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Crown,
  Landmark,
  BookOpen,
  Search,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "People | The History Project",
  description:
    "Explore influential people from history, including kings, queens, warriors, scholars, reformers, scientists, artists, and visionaries.",
};

const featuredPeople = [
  {
    name: "Ashoka",
    role: "Mauryan Emperor",
    period: "304–232 BCE",
    category: "King",
  },
  {
    name: "Chhatrapati Shivaji Maharaj",
    role: "Founder of the Maratha Empire",
    period: "1630–1680",
    category: "King",
  },
  {
    name: "Rani Lakshmibai",
    role: "Queen of Jhansi",
    period: "1828–1858",
    category: "Queen",
  },
  {
    name: "Dr. B. R. Ambedkar",
    role: "Jurist & Constitution Architect",
    period: "1891–1956",
    category: "Leader",
  },
  {
    name: "Swami Vivekananda",
    role: "Spiritual Leader",
    period: "1863–1902",
    category: "Philosopher",
  },
  {
    name: "A. P. J. Abdul Kalam",
    role: "Scientist & President",
    period: "1931–2015",
    category: "Scientist",
  },
];

const categories = [
  {
    title: "Kings",
    description: "Rulers who shaped civilizations and empires.",
    icon: Crown,
  },
  {
    title: "Leaders",
    description: "Visionaries who transformed society.",
    icon: Users,
  },
  {
    title: "Scholars",
    description: "Thinkers, teachers, and philosophers.",
    icon: BookOpen,
  },
  {
    title: "Heritage",
    description: "Builders of India's cultural legacy.",
    icon: Landmark,
  },
];

export default function PeoplePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-slate-950 via-slate-900 to-stone-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <span className="rounded-full border border-white/20 px-4 py-2 text-sm">
            Historical Personalities
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-6xl">
            People Who Changed History
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Discover the remarkable lives of kings, queens, warriors,
            philosophers, scientists, artists, reformers, and visionaries whose
            courage and ideas shaped civilizations across generations.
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
              className="rounded-lg border border-white/20 px-6 py-3 transition hover:bg-white/10"
            >
              Explore Timeline
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold">
            Browse by Category
          </h2>

          <p className="mt-3 text-gray-600">
            Explore history through remarkable individuals.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <Icon className="mb-5 h-10 w-10 text-amber-600" />

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured People */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold">
                Featured Personalities
              </h2>

              <p className="mt-3 text-gray-600">
                Learn about some of history's most influential figures.
              </p>
            </div>

            <Search className="h-8 w-8 text-gray-500" />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featuredPeople.map((person) => (
              <article
                key={person.name}
                className="rounded-2xl border bg-white p-8 shadow-sm transition hover:shadow-xl"
              >
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  {person.category}
                </span>

                <h3 className="mt-5 text-2xl font-bold">
                  {person.name}
                </h3>

                <p className="mt-2 font-medium text-gray-700">
                  {person.role}
                </p>

                <p className="mt-1 text-gray-500">
                  {person.period}
                </p>

                <Link
                  href="#"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-amber-700 hover:text-amber-900"
                >
                  Read Biography
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-3xl bg-slate-950 px-10 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">
            Every Great Story Begins With One Person
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            The History Project documents authentic stories through research,
            archives, interviews, and cinematic documentaries to preserve
            history for future generations.
          </p>

          <Link
            href="/documentaries"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-8 py-4 font-semibold text-black transition hover:bg-amber-400"
          >
            Explore Documentaries
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}