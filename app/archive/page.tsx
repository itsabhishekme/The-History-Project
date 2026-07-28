import type { Metadata } from "next";
import Link from "next/link";
import {
  Archive,
  BookOpen,
  FileText,
  Images,
  Landmark,
  MapPinned,
  Search,
  ScrollText,
  Video,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Historical Archive | The History Project",
  description:
    "Explore historical archives, rare documents, photographs, maps, manuscripts, documentaries, and research preserved by The History Project.",
};

const archiveCollections = [
  {
    title: "Ancient Manuscripts",
    description:
      "Digitally preserved manuscripts, inscriptions, and historical writings from different eras.",
    icon: ScrollText,
  },
  {
    title: "Historical Documents",
    description:
      "Official records, letters, treaties, and archival documents collected for research.",
    icon: FileText,
  },
  {
    title: "Rare Photographs",
    description:
      "Historic images documenting people, monuments, culture, and important events.",
    icon: Images,
  },
  {
    title: "Historical Maps",
    description:
      "Maps illustrating kingdoms, trade routes, ancient cities, and changing borders.",
    icon: MapPinned,
  },
  {
    title: "Documentary Library",
    description:
      "Documentary films, interviews, and educational visual storytelling.",
    icon: Video,
  },
  {
    title: "Research Collection",
    description:
      "Books, academic papers, journals, and verified historical references.",
    icon: BookOpen,
  },
];

export default function ArchivePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-300">
            <Archive className="mr-2 h-4 w-4" />
            Digital Heritage Collection
          </div>

          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-6xl">
            Historical Archive
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            The History Project preserves verified historical records,
            documentaries, manuscripts, maps, rare photographs, and research to
            ensure that the stories of humanity remain accessible for future
            generations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/research"
              className="rounded-lg bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400"
            >
              Explore Research
            </Link>

            <Link
              href="/documentaries"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold hover:border-amber-500"
            >
              Watch Documentaries
            </Link>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <h2 className="text-3xl font-bold">
            Explore Archive Collections
          </h2>

          <p className="mt-3 text-slate-400">
            Every collection is carefully curated using trusted historical
            sources and documentary research.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {archiveCollections.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-8 transition hover:border-amber-500"
              >
                <div className="mb-5 inline-flex rounded-xl bg-amber-500/10 p-4">
                  <Icon className="h-8 w-8 text-amber-400" />
                </div>

                <h3 className="text-xl font-semibold">{item.title}</h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Mission */}
      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">
                Why This Archive Exists
              </h2>

              <p className="mt-6 leading-8 text-slate-300">
                History is more than dates and monuments. It is the memory of
                civilizations, cultures, leaders, ordinary people, discoveries,
                and ideas that shaped the world. Our goal is to document,
                preserve, and share these stories responsibly.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Landmark className="mt-1 h-6 w-6 text-amber-400" />
                <div>
                  <h3 className="font-semibold">
                    Verified Historical Sources
                  </h3>
                  <p className="mt-2 text-slate-400">
                    Built using credible books, archives, museums, and academic
                    research.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Search className="mt-1 h-6 w-6 text-amber-400" />
                <div>
                  <h3 className="font-semibold">
                    Research Driven
                  </h3>
                  <p className="mt-2 text-slate-400">
                    Every documentary begins with deep historical research and
                    evidence.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Archive className="mt-1 h-6 w-6 text-amber-400" />
                <div>
                  <h3 className="font-semibold">
                    Preserved For Future Generations
                  </h3>
                  <p className="mt-2 text-slate-400">
                    We aim to create a digital archive that remains valuable for
                    students, researchers, educators, and storytellers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-4xl font-bold text-amber-400">500+</h3>
            <p className="mt-2 text-slate-400">Historical Records</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-amber-400">100+</h3>
            <p className="mt-2 text-slate-400">Documentaries Planned</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-amber-400">1000+</h3>
            <p className="mt-2 text-slate-400">Archive Assets</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-amber-400">24/7</h3>
            <p className="mt-2 text-slate-400">Digital Preservation</p>
          </div>
        </div>
      </section>
    </main>
  );
}