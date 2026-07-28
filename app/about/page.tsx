import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Camera,
  Film,
  Globe,
  Heart,
  Landmark,
  ScrollText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About | The History Project",
  description:
    "Learn about The History Project, a documentary platform by Soulful Chronicles Production dedicated to preserving history through storytelling, research, and cinematic documentaries.",
};

const values = [
  {
    title: "Authenticity",
    description:
      "Every documentary is grounded in historical research, verified sources, and expert perspectives.",
    icon: ScrollText,
  },
  {
    title: "Storytelling",
    description:
      "We transform historical events into cinematic stories that inspire curiosity and meaningful conversations.",
    icon: Film,
  },
  {
    title: "Preservation",
    description:
      "Our mission is to preserve cultures, heritage, monuments, traditions, and forgotten narratives.",
    icon: Landmark,
  },
  {
    title: "Global Perspective",
    description:
      "Beginning with India and expanding across the world, we document humanity's shared history.",
    icon: Globe,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
            A Soulful Chronicles Production
          </span>

          <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-6xl">
            About The History Project
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            The History Project is an independent documentary platform created
            to preserve history through powerful storytelling, cinematic
            filmmaking, and evidence-based research. Our vision is to make
            history engaging, accessible, and meaningful for future generations.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold">Our Mission</h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We believe history is more than dates and monuments. It is the
              story of people, civilizations, innovation, courage, resilience,
              and identity.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Through documentaries, interviews, field research, historical
              archives, maps, and visual storytelling, we aim to document
              forgotten narratives while encouraging critical thinking and
              evidence-based understanding.
            </p>
          </div>

          <div className="rounded-3xl border bg-slate-50 p-8 shadow-sm">
            <h3 className="text-2xl font-bold">What We Document</h3>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-3">
                <BookOpen className="h-6 w-6" />
                <span>Ancient Civilizations</span>
              </div>

              <div className="flex items-center gap-3">
                <Landmark className="h-6 w-6" />
                <span>Empires & Kingdoms</span>
              </div>

              <div className="flex items-center gap-3">
                <Camera className="h-6 w-6" />
                <span>Documentary Films</span>
              </div>

              <div className="flex items-center gap-3">
                <ScrollText className="h-6 w-6" />
                <span>Historical Archives</span>
              </div>

              <div className="flex items-center gap-3">
                <Heart className="h-6 w-6" />
                <span>Human Stories & Cultural Heritage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-100 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold">
              Our Documentary Principles
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Every story we tell is guided by research, integrity, and respect
              for history.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-slate-900 p-3 text-white">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="text-xl font-bold">{value.title}</h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="text-4xl font-bold">Our Vision</h2>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          We envision a future where every important historical story has been
          documented with honesty, cinematic excellence, and intellectual
          curiosity. Beginning with India's rich heritage and expanding to
          global civilizations, The History Project seeks to become a trusted
          home for documentaries that educate, inspire, and preserve our shared
          human legacy.
        </p>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold">
            History deserves to be remembered.
          </h2>

          <p className="mt-6 text-lg text-slate-300">
            Explore documentaries, discover forgotten stories, and join us in
            preserving history for generations to come.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/documentaries"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Explore Documentaries
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-slate-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}