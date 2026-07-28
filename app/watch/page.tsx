import type { Metadata } from "next";
import { Play, Clock, Calendar, Film, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Watch Documentaries | The History Project",
  description:
    "Watch original historical documentaries, cinematic stories, interviews, and educational films from The History Project.",
};

const documentaries = [
  {
    id: 1,
    title: "The Rise of Ancient India",
    category: "History",
    duration: "58 min",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&q=80&auto=format&fit=crop",
    description:
      "Explore the origins of one of the world's oldest civilizations through archaeology, culture, and forgotten history.",
  },
  {
    id: 2,
    title: "Forgotten Kingdoms",
    category: "Documentary",
    duration: "1 hr 12 min",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80&auto=format&fit=crop",
    description:
      "Discover powerful kingdoms that shaped history but rarely appear in modern textbooks.",
  },
  {
    id: 3,
    title: "Voices of Heritage",
    category: "Culture",
    duration: "42 min",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200&q=80&auto=format&fit=crop",
    description:
      "A cinematic journey into traditions, architecture, and the people preserving cultural heritage.",
  },
];

export default function WatchPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 via-transparent to-red-700/20" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <span className="inline-flex rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-1 text-sm font-medium text-amber-400">
            The History Project
          </span>

          <h1 className="mt-6 text-5xl font-bold tracking-tight lg:text-7xl">
            Watch Our
            <span className="block text-amber-400">Documentaries</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-300">
            Experience history through cinematic storytelling, expert research,
            immersive visuals, and authentic voices from across civilizations.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400">
              <Play className="h-5 w-5 fill-current" />
              Start Watching
            </button>

            <button className="rounded-xl border border-neutral-700 px-6 py-3 font-semibold transition hover:border-amber-500">
              Browse Collection
            </button>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">
              Featured Documentary
            </h2>

            <p className="mt-2 text-neutral-400">
              Our latest cinematic release.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
          <div className="grid lg:grid-cols-2">
            <img
              src={documentaries[0].image}
              alt={documentaries[0].title}
              className="h-full w-full object-cover"
            />

            <div className="flex flex-col justify-center p-10">
              <span className="text-sm uppercase tracking-widest text-amber-400">
                Featured Film
              </span>

              <h3 className="mt-4 text-4xl font-bold">
                {documentaries[0].title}
              </h3>

              <p className="mt-6 text-neutral-300">
                {documentaries[0].description}
              </p>

              <div className="mt-8 flex flex-wrap gap-6 text-sm text-neutral-400">
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {documentaries[0].duration}
                </span>

                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {documentaries[0].year}
                </span>

                <span className="flex items-center gap-2">
                  <Film size={16} />
                  {documentaries[0].category}
                </span>
              </div>

              <button className="mt-10 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black hover:bg-neutral-200">
                <Play className="h-5 w-5 fill-current" />
                Watch Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Documentary Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">
            Documentary Collection
          </h2>

          <p className="mt-2 text-neutral-400">
            Explore our growing archive of historical documentaries.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {documentaries.map((film) => (
            <article
              key={film.id}
              className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 transition duration-300 hover:-translate-y-2 hover:border-amber-500"
            >
              <img
                src={film.image}
                alt={film.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <span className="text-sm text-amber-400">
                  {film.category}
                </span>

                <h3 className="mt-2 text-2xl font-bold">
                  {film.title}
                </h3>

                <p className="mt-4 text-neutral-400">
                  {film.description}
                </p>

                <div className="mt-6 flex items-center justify-between text-sm text-neutral-500">
                  <span>{film.duration}</span>
                  <span>{film.year}</span>
                </div>

                <button className="mt-8 inline-flex items-center gap-2 font-semibold text-amber-400 hover:text-amber-300">
                  Watch Documentary
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}