import type { Metadata } from "next";
import { Camera, Film, ImageIcon, PlayCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery | The History Project",
  description:
    "Explore photographs, documentaries, historical artwork, archives, and behind-the-scenes moments from The History Project.",
};

const galleryItems = [
  {
    id: 1,
    title: "Ancient Temples",
    category: "Architecture",
    description:
      "Exploring India's magnificent temple architecture and timeless craftsmanship.",
  },
  {
    id: 2,
    title: "Forgotten Kingdoms",
    category: "History",
    description:
      "Rare locations that once shaped powerful kingdoms across the Indian subcontinent.",
  },
  {
    id: 3,
    title: "Historical Forts",
    category: "Heritage",
    description:
      "Stories hidden inside forts that witnessed centuries of change.",
  },
  {
    id: 4,
    title: "Documentary Filming",
    category: "Behind the Scenes",
    description:
      "Capturing history with cameras, interviews, and cinematic storytelling.",
  },
  {
    id: 5,
    title: "Ancient Manuscripts",
    category: "Archive",
    description:
      "Digitally preserving historical records for future generations.",
  },
  {
    id: 6,
    title: "Cultural Heritage",
    category: "Culture",
    description:
      "Traditional festivals, rituals, and living heritage across India.",
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="border-b border-gray-800 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center">
          <Camera className="mx-auto mb-6 h-16 w-16 text-yellow-500" />

          <h1 className="text-5xl font-bold tracking-tight">
            Documentary Gallery
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">
            A visual archive of history, heritage, culture, archaeological
            discoveries, documentary filmmaking, and untold stories.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-16 md:grid-cols-4">
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 text-center">
          <ImageIcon className="mx-auto mb-3 h-10 w-10 text-yellow-400" />
          <h2 className="text-3xl font-bold">500+</h2>
          <p className="mt-2 text-gray-400">Historical Images</p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 text-center">
          <Film className="mx-auto mb-3 h-10 w-10 text-yellow-400" />
          <h2 className="text-3xl font-bold">50+</h2>
          <p className="mt-2 text-gray-400">Documentary Projects</p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 text-center">
          <PlayCircle className="mx-auto mb-3 h-10 w-10 text-yellow-400" />
          <h2 className="text-3xl font-bold">120+</h2>
          <p className="mt-2 text-gray-400">Video Archives</p>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 text-center">
          <Camera className="mx-auto mb-3 h-10 w-10 text-yellow-400" />
          <h2 className="text-3xl font-bold">25+</h2>
          <p className="mt-2 text-gray-400">Research Expeditions</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-10 text-3xl font-bold">
          Featured Collections
        </h2>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {galleryItems.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 transition duration-300 hover:border-yellow-500 hover:shadow-xl"
            >
              <div className="flex h-56 items-center justify-center bg-gray-800">
                <Camera className="h-20 w-20 text-gray-500" />
              </div>

              <div className="p-6">
                <span className="rounded-full bg-yellow-500/20 px-3 py-1 text-sm font-medium text-yellow-400">
                  {item.category}
                </span>

                <h3 className="mt-4 text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  {item.description}
                </p>

                <button className="mt-6 rounded-lg bg-yellow-500 px-5 py-3 font-semibold text-black transition hover:bg-yellow-400">
                  View Collection
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-800 bg-gray-900">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-4xl font-bold">
            Every Photograph Preserves History
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
            The History Project documents people, places, monuments,
            manuscripts, traditions, and untold stories to preserve our shared
            heritage for future generations.
          </p>

          <button className="mt-8 rounded-xl bg-yellow-500 px-8 py-4 text-lg font-semibold text-black transition hover:bg-yellow-400">
            Explore Documentaries
          </button>
        </div>
      </section>
    </main>
  );
}