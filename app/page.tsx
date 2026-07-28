import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import FeaturedDocumentaries from "@/components/home/FeaturedDocumentaries";
import LatestStories from "@/components/home/LatestStories";
import TimelinePreview from "@/components/home/TimelinePreview";
import Newsletter from "@/components/home/Newsletter";

export const metadata: Metadata = {
  title: "The History Project | A Soulful Chronicles Production",
  description:
    "Discover powerful documentaries, untold historical stories, forgotten kingdoms, inspiring people, interactive timelines, and rich cultural heritage from India and around the world.",
  keywords: [
    "The History Project",
    "History Documentary",
    "Indian History",
    "World History",
    "Historical Films",
    "Kings and Queens",
    "Ancient Civilizations",
    "Archaeology",
    "Soulful Chronicles Production",
    "Documentaries",
    "Historical Archive",
  ],
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Featured Documentary Collection */}
      <section id="featured-documentaries">
        <FeaturedDocumentaries />
      </section>

      {/* Latest Historical Stories */}
      <section id="latest-stories">
        <LatestStories />
      </section>

      {/* Interactive Timeline */}
      <section id="timeline">
        <TimelinePreview />
      </section>

      {/* Newsletter */}
      <section id="newsletter">
        <Newsletter />
      </section>
    </main>
  );
}