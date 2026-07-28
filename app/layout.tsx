import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://thehistoryproject.com"),
  title: {
    default: "The History Project",
    template: "%s | The History Project",
  },
  description:
    "The History Project is a documentary platform dedicated to preserving history, culture, civilizations, people, kingdoms, and untold stories through cinematic storytelling.",
  keywords: [
    "History",
    "Documentary",
    "India",
    "Kingdoms",
    "Civilizations",
    "Historical Archive",
    "Culture",
    "Heritage",
    "Research",
    "Timeline",
    "Soulful Chronicles Production",
  ],
  authors: [
    {
      name: "Soulful Chronicles Production",
    },
  ],
  creator: "Soulful Chronicles Production",
  publisher: "Soulful Chronicles Production",
  openGraph: {
    title: "The History Project",
    description:
      "Preserving history through documentaries, research, and storytelling.",
    url: "https://thehistoryproject.com",
    siteName: "The History Project",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The History Project",
    description:
      "Documenting Humanity. Preserving Truth.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}