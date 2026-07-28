import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  FileText,
  Film,
  GraduationCap,
  Library,
  Map,
  ScrollText,
  Search,
  Users,
  Video,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Resources | The History Project",
  description:
    "Explore books, documentaries, research papers, archives, maps, interviews, and educational resources from The History Project.",
};

const resources = [
  {
    title: "Documentary Collection",
    description:
      "Explore feature documentaries, short films, and visual stories documenting history, culture, and heritage.",
    icon: Film,
    href: "/documentaries",
  },
  {
    title: "Research Library",
    description:
      "Access historical research, academic references, journals, and verified publications.",
    icon: Library,
    href: "/research",
  },
  {
    title: "Historical Articles",
    description:
      "Read long-form articles covering civilizations, kingdoms, leaders, archaeology, and forgotten stories.",
    icon: FileText,
    href: "/articles",
  },
  {
    title: "Historical Maps",
    description:
      "Browse ancient trade routes, empires, battlefields, kingdoms, and geographical evolution.",
    icon: Map,
    href: "/maps",
  },
  {
    title: "Archive",
    description:
      "Discover preserved photographs, manuscripts, rare collections, and historical records.",
    icon: ScrollText,
    href: "/archive",
  },
  {
    title: "Interviews",
    description:
      "Watch conversations with historians, archaeologists, researchers, and storytellers.",
    icon: Users,
    href: "/interviews",
  },
  {
    title: "Educational Resources",
    description:
      "Learning material for students, teachers, researchers, and documentary filmmakers.",
    icon: GraduationCap,
    href: "/history",
  },
  {
    title: "Books & Reading",
    description:
      "Recommended books covering Indian history, world civilizations, biographies, and archaeology.",
    icon: BookOpen,
    href: "/history",
  },
  {
    title: "Watch Films",
    description:
      "Browse documentaries and cinematic stories produced by The History Project.",
    icon: Video,
    href: "/watch",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="inline-flex items-center rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-sm text-amber-300">
            <Search className="mr-2 h-4 w-4" />
            Knowledge • Research • Documentary
          </div>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-6xl">
            Resources
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            The History Project is committed to preserving historical truth
            through research, documentary filmmaking, archives, maps, books,
            interviews, and educational resources. Explore our growing library
            and begin your journey into history.
          </p>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <Link
                key={resource.title}
                href={resource.href}
                className="group rounded-2xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-amber-500 hover:bg-slate-800"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <Icon size={32} />
                </div>

                <h2 className="text-2xl font-bold transition group-hover:text-amber-400">
                  {resource.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-400">
                  {resource.description}
                </p>

                <div className="mt-8 inline-flex items-center font-semibold text-amber-400">
                  Explore →
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-4xl font-bold">
            Preserve the Past. Inspire the Future.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Every document, photograph, interview, map, and documentary helps
            protect our shared history for future generations. Join The History
            Project in documenting humanity through authentic storytelling.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/documentaries"
              className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400"
            >
              Explore Documentaries
            </Link>

            <Link
              href="/research"
              className="rounded-xl border border-slate-700 px-6 py-3 font-semibold transition hover:border-amber-500 hover:text-amber-400"
            >
              Browse Research
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}