import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight, BookOpen, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Articles | The History Project",
  description:
    "Explore well-researched articles on history, archaeology, civilizations, culture, forgotten kingdoms, and documentary storytelling.",
};

const articles = [
  {
    id: 1,
    title: "The Rise of the Mauryan Empire",
    category: "Ancient India",
    date: "12 January 2026",
    author: "Soulful Chronicles Research Team",
    description:
      "Discover how the Mauryan Empire transformed the Indian subcontinent into one of the world's greatest civilizations.",
    slug: "#",
  },
  {
    id: 2,
    title: "Forgotten Kingdoms of South India",
    category: "Kingdoms",
    date: "28 February 2026",
    author: "Research Desk",
    description:
      "Exploring the powerful dynasties that shaped South India through culture, architecture, and trade.",
    slug: "#",
  },
  {
    id: 3,
    title: "The Science Behind Ancient Temples",
    category: "Architecture",
    date: "18 March 2026",
    author: "Editorial Team",
    description:
      "A documentary-style look into engineering, astronomy, and mathematics found in ancient temples.",
    slug: "#",
  },
  {
    id: 4,
    title: "Unsung Heroes of India's Freedom Movement",
    category: "Freedom Movement",
    date: "10 April 2026",
    author: "History Research Team",
    description:
      "Meet remarkable individuals whose contributions deserve wider recognition.",
    slug: "#",
  },
  {
    id: 5,
    title: "Archaeology: Reading the Past Through Evidence",
    category: "Archaeology",
    date: "20 May 2026",
    author: "Field Research Unit",
    description:
      "Understanding how archaeologists reconstruct history using scientific methods and material evidence.",
    slug: "#",
  },
  {
    id: 6,
    title: "How Documentary Films Preserve History",
    category: "Documentary",
    date: "01 June 2026",
    author: "Soulful Chronicles Production",
    description:
      "Why visual storytelling is one of the most powerful ways to preserve human history.",
    slug: "#",
  },
];

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <span className="rounded-full bg-amber-600/20 px-4 py-2 text-sm font-medium text-amber-400">
            The History Project
          </span>

          <h1 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl">
            Historical Articles
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Read carefully researched stories, historical analysis,
            archaeological discoveries, documentary insights, and forgotten
            chapters of civilization from around the world.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 p-4">
          <Search className="h-5 w-5 text-slate-400" />

          <input
            type="text"
            placeholder="Search articles..."
            className="w-full bg-transparent outline-none placeholder:text-slate-500"
          />
        </div>
      </section>

      {/* Articles */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group rounded-2xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-amber-500"
            >
              <div className="h-52 rounded-t-2xl bg-gradient-to-br from-amber-700 via-orange-600 to-red-700" />

              <div className="space-y-5 p-6">
                <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-400">
                  {article.category}
                </span>

                <h2 className="text-2xl font-bold transition group-hover:text-amber-400">
                  {article.title}
                </h2>

                <p className="leading-7 text-slate-400">
                  {article.description}
                </p>

                <div className="space-y-2 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {article.date}
                  </div>

                  <div className="flex items-center gap-2">
                    <BookOpen size={16} />
                    {article.author}
                  </div>
                </div>

                <Link
                  href={article.slug}
                  className="inline-flex items-center gap-2 font-semibold text-amber-400 transition hover:gap-3"
                >
                  Read Article
                  <ArrowRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}