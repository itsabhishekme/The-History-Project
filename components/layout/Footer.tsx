import Link from "next/link";
import {
  Film,
  Map,
  Library,
  BookOpen,
  Clock3,
  Camera,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const documentaryLinks = [
  { name: "Documentaries", href: "/documentaries" },
  { name: "History", href: "/history" },
  { name: "People", href: "/people" },
  { name: "Kingdoms", href: "/kingdoms" },
  { name: "Timeline", href: "/timeline" },
];

const archiveLinks = [
  { name: "Archive", href: "/archive" },
  { name: "Articles", href: "/articles" },
  { name: "Research", href: "/research" },
  { name: "Resources", href: "/resources" },
  { name: "Gallery", href: "/gallery" },
];

const companyLinks = [
  { name: "About", href: "/about" },
  { name: "Watch", href: "/watch" },
  { name: "Podcast", href: "/podcast" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800 bg-black text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 text-white transition hover:text-amber-400"
            >
              <div className="rounded-xl bg-amber-500 p-3">
                <Film className="h-6 w-6 text-black" />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-wide">
                  The History Project
                </h2>

                <p className="text-sm text-gray-400">
                  A Soulful Chronicles Production
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md leading-7 text-gray-400">
              The History Project is dedicated to documenting history through
              cinematic storytelling, in-depth research, and authentic
              documentaries that preserve the stories of civilizations,
              kingdoms, people, and cultures for future generations.
            </p>

            <div className="mt-8 space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>contact@thehistoryproject.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-400" />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>Bengaluru, Karnataka, India</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Explore
            </h3>

            <ul className="space-y-4">
              {documentaryLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 transition hover:text-amber-400"
                  >
                    <Clock3 className="h-4 w-4" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Archive */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Archive
            </h3>

            <ul className="space-y-4">
              {archiveLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 transition hover:text-amber-400"
                  >
                    <Library className="h-4 w-4" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Company
            </h3>

            <ul className="space-y-4">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 transition hover:text-amber-400"
                  >
                    <BookOpen className="h-4 w-4" />
                    {item.name}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href="/maps"
                  className="flex items-center gap-2 transition hover:text-amber-400"
                >
                  <Map className="h-4 w-4" />
                  Historical Maps
                </Link>
              </li>

              <li>
                <Link
                  href="/gallery"
                  className="flex items-center gap-2 transition hover:text-amber-400"
                >
                  <Camera className="h-4 w-4" />
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-neutral-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <p className="text-sm text-gray-500">
              © {currentYear} The History Project. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <Link
                href="/privacy-policy"
                className="transition hover:text-amber-400"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms"
                className="transition hover:text-amber-400"
              >
                Terms & Conditions
              </Link>

              <span className="text-gray-600">
                Crafted with purpose by Soulful Chronicles Production
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}