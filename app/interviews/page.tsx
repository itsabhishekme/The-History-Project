import { Metadata } from "next";
import {
  Calendar,
  Clock,
  Mic,
  PlayCircle,
  Search,
  User,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Interviews | The History Project",
  description:
    "Explore exclusive interviews with historians, archaeologists, authors, filmmakers, researchers, conservationists, and cultural experts from around the world.",
};

const interviews = [
  {
    id: 1,
    name: "Dr. Aditi Sharma",
    role: "Historian",
    topic: "The Rise of Ancient Indian Kingdoms",
    duration: "42 min",
    date: "12 March 2026",
  },
  {
    id: 2,
    name: "Prof. Rajesh Kumar",
    role: "Archaeologist",
    topic: "Lost Civilisations of India",
    duration: "58 min",
    date: "22 April 2026",
  },
  {
    id: 3,
    name: "Ananya Sen",
    role: "Documentary Filmmaker",
    topic: "Visual Storytelling Through History",
    duration: "35 min",
    date: "05 May 2026",
  },
  {
    id: 4,
    name: "Dr. Vivek Menon",
    role: "Research Scholar",
    topic: "Preserving Historical Archives",
    duration: "48 min",
    date: "18 June 2026",
  },
  {
    id: 5,
    name: "Prof. Meera Iyer",
    role: "Cultural Expert",
    topic: "Traditions That Shaped India",
    duration: "39 min",
    date: "10 July 2026",
  },
  {
    id: 6,
    name: "Arjun Kapoor",
    role: "Author",
    topic: "Forgotten Heroes of Indian History",
    duration: "51 min",
    date: "21 July 2026",
  },
];

export default function InterviewsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero */}
      <section className="border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <span className="rounded-full border border-amber-500 px-4 py-1 text-sm text-amber-400">
            Exclusive Conversations
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
            Interviews
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Discover thoughtful conversations with historians,
            archaeologists, researchers, documentary filmmakers,
            conservationists, and cultural experts documenting humanity's
            greatest stories.
          </p>

          <div className="mt-10 flex max-w-lg items-center rounded-xl border border-slate-700 bg-slate-900 px-4">
            <Search className="h-5 w-5 text-slate-400" />

            <input
              type="text"
              placeholder="Search interviews..."
              className="w-full bg-transparent px-3 py-4 text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="text-sm uppercase tracking-widest text-amber-400">
                Featured Interview
              </span>

              <h2 className="mt-4 text-4xl font-bold">
                The Untold Story Behind Ancient India
              </h2>

              <p className="mt-6 leading-8 text-slate-300">
                Join renowned historians and researchers as they discuss
                archaeological discoveries, forgotten kingdoms, historical
                evidence, and the importance of preserving authentic history
                for future generations.
              </p>

              <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-400">
                <PlayCircle className="h-5 w-5" />
                Watch Interview
              </button>
            </div>

            <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900">
              <Mic className="h-24 w-24 text-amber-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Interview Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            Latest Interviews
          </h2>

          <button className="flex items-center gap-2 text-amber-400 hover:text-amber-300">
            View All
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {interviews.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-amber-500"
            >
              <div className="flex h-56 items-center justify-center border-b border-slate-800 bg-slate-800">
                <Mic className="h-16 w-16 text-slate-500" />
              </div>

              <div className="p-6">
                <span className="text-sm font-medium text-amber-400">
                  {item.role}
                </span>

                <h3 className="mt-3 text-2xl font-bold">
                  {item.topic}
                </h3>

                <div className="mt-5 space-y-3 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {item.name}
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {item.duration}
                  </div>
                </div>

                <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2 font-medium text-black transition hover:bg-slate-200">
                  <PlayCircle className="h-4 w-4" />
                  Watch Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h2 className="text-4xl font-bold">
            Have a Story Worth Preserving?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            The History Project welcomes historians, researchers,
            archaeologists, educators, authors, filmmakers, and cultural
            experts who wish to contribute interviews that preserve humanity's
            collective memory.
          </p>

          <button className="mt-10 rounded-xl bg-amber-500 px-8 py-4 font-semibold text-black transition hover:bg-amber-400">
            Submit an Interview
          </button>
        </div>
      </section>
    </main>
  );
}