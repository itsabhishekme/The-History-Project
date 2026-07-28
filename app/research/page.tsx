import type { Metadata } from "next";
import {
  BookOpen,
  FileText,
  Library,
  ScrollText,
  Search,
  Globe,
  Landmark,
  Users,
  Download,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Research | The History Project",
  description:
    "Explore verified historical research, archaeological discoveries, manuscripts, journals, interviews, and educational resources from The History Project.",
};

const researchCategories = [
  {
    title: "Ancient Civilizations",
    description:
      "Research on the Indus Valley Civilization, Vedic period, and early Indian societies.",
    icon: Landmark,
  },
  {
    title: "Kingdoms & Empires",
    description:
      "Historical studies covering Maurya, Gupta, Chola, Vijayanagara, Mughal, Maratha, and other kingdoms.",
    icon: Library,
  },
  {
    title: "Archaeology",
    description:
      "Excavation reports, inscriptions, monuments, and archaeological discoveries.",
    icon: Search,
  },
  {
    title: "Historical Documents",
    description:
      "Primary sources, manuscripts, royal records, maps, and translated texts.",
    icon: ScrollText,
  },
  {
    title: "Academic Journals",
    description:
      "Peer-reviewed publications and scholarly articles from historians and researchers.",
    icon: FileText,
  },
  {
    title: "Global Perspectives",
    description:
      "Comparative studies connecting Indian history with civilizations around the world.",
    icon: Globe,
  },
];

const featuredResearch = [
  {
    title: "The Rise of Ancient Indian Kingdoms",
    author: "Soulful Chronicles Research Team",
    year: "2026",
  },
  {
    title: "Trade Routes of Bharat",
    author: "Historical Documentation Project",
    year: "2026",
  },
  {
    title: "Evolution of Indian Architecture",
    author: "Archaeology Division",
    year: "2025",
  },
];

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-stone-950 via-stone-900 to-stone-800 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <span className="rounded-full border border-white/20 px-4 py-1 text-sm">
            The History Project
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-6xl">
            Research Library
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-stone-300">
            Discover evidence-based historical research, archaeological
            findings, manuscripts, academic journals, and verified resources
            that preserve the story of civilizations through responsible
            documentation.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-lg bg-white px-6 py-3 font-semibold text-stone-900 transition hover:bg-stone-200">
              Explore Research
            </button>

            <button className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-stone-900">
              Submit Research
            </button>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-4">
        <StatCard icon={BookOpen} number="500+" label="Research Papers" />
        <StatCard icon={Library} number="100+" label="Historical Sources" />
        <StatCard icon={Users} number="80+" label="Researchers" />
        <StatCard icon={Download} number="1M+" label="Downloads" />
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-4xl font-bold text-stone-900">
          Research Categories
        </h2>

        <p className="mt-4 max-w-3xl text-stone-600">
          Browse curated collections designed for documentary filmmakers,
          students, educators, historians, and researchers.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {researchCategories.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 inline-flex rounded-xl bg-stone-900 p-4 text-white">
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-semibold">{item.title}</h3>

                <p className="mt-4 leading-7 text-stone-600">
                  {item.description}
                </p>

                <button className="mt-6 inline-flex items-center gap-2 font-semibold text-stone-900">
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Research */}
      <section className="bg-stone-100 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-bold">
            Featured Publications
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {featuredResearch.map((paper) => (
              <article
                key={paper.title}
                className="rounded-2xl bg-white p-8 shadow"
              >
                <BookOpen className="mb-6" size={34} />

                <h3 className="text-2xl font-semibold">
                  {paper.title}
                </h3>

                <p className="mt-4 text-stone-600">
                  {paper.author}
                </p>

                <p className="mt-2 text-sm text-stone-500">
                  Published • {paper.year}
                </p>

                <button className="mt-8 rounded-lg bg-stone-900 px-5 py-3 font-medium text-white transition hover:bg-stone-700">
                  Read Publication
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h2 className="text-5xl font-bold">
          Preserve History Through Research
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-stone-600">
          Every discovery, document, inscription, and interview contributes to
          preserving our collective memory. Join historians, filmmakers,
          educators, and researchers in documenting history responsibly.
        </p>

        <button className="mt-10 rounded-xl bg-stone-900 px-8 py-4 text-lg font-semibold text-white transition hover:bg-stone-700">
          Become a Contributor
        </button>
      </section>
    </main>
  );
}

type StatCardProps = {
  icon: React.ElementType;
  number: string;
  label: string;
};

function StatCard({
  icon: Icon,
  number,
  label,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-stone-900 text-white">
        <Icon size={28} />
      </div>

      <h3 className="mt-6 text-4xl font-bold">
        {number}
      </h3>

      <p className="mt-2 text-stone-600">
        {label}
      </p>
    </div>
  );
}