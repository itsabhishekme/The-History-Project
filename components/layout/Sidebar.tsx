"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Clapperboard,
  Landmark,
  Crown,
  Users,
  Clock3,
  Archive,
  Map,
  Newspaper,
  Mic2,
  Image,
  Podcast,
  BookOpen,
  FolderOpen,
  PlayCircle,
  Mail,
  Info,
  Shield,
  FileText,
} from "lucide-react";

type NavItem = {
  name: string;
  href: string;
  icon: React.ElementType;
};

const navigation: NavItem[] = [
  {
    name: "Home",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "About",
    href: "/about",
    icon: Info,
  },
  {
    name: "Documentaries",
    href: "/documentaries",
    icon: Clapperboard,
  },
  {
    name: "History",
    href: "/history",
    icon: Landmark,
  },
  {
    name: "People",
    href: "/people",
    icon: Users,
  },
  {
    name: "Kingdoms",
    href: "/kingdoms",
    icon: Crown,
  },
  {
    name: "Timeline",
    href: "/timeline",
    icon: Clock3,
  },
  {
    name: "Archive",
    href: "/archive",
    icon: Archive,
  },
  {
    name: "Maps",
    href: "/maps",
    icon: Map,
  },
  {
    name: "Articles",
    href: "/articles",
    icon: Newspaper,
  },
  {
    name: "Interviews",
    href: "/interviews",
    icon: Mic2,
  },
  {
    name: "Gallery",
    href: "/gallery",
    icon: Image,
  },
  {
    name: "Podcast",
    href: "/podcast",
    icon: Podcast,
  },
  {
    name: "Research",
    href: "/research",
    icon: BookOpen,
  },
  {
    name: "Resources",
    href: "/resources",
    icon: FolderOpen,
  },
  {
    name: "Watch",
    href: "/watch",
    icon: PlayCircle,
  },
  {
    name: "Contact",
    href: "/contact",
    icon: Mail,
  },
  {
    name: "Privacy Policy",
    href: "/privacy-policy",
    icon: Shield,
  },
  {
    name: "Terms",
    href: "/terms",
    icon: FileText,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-72 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="border-b border-gray-200 px-6 py-6">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            The History Project
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            A Soulful Chronicles Production
          </p>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-5">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            const Icon = item.icon;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-black text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100 hover:text-black"
                  }`}
                >
                  <Icon size={20} />

                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-200 px-6 py-5">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()}
        </p>

        <p className="mt-1 text-sm font-semibold text-gray-900">
          The History Project
        </p>

        <p className="text-xs text-gray-500">
          Documenting Humanity. Preserving Truth.
        </p>
      </div>
    </aside>
  );
}