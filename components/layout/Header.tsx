"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Documentaries", href: "/documentaries" },
  { name: "History", href: "/history" },
  { name: "Kingdoms", href: "/kingdoms" },
  { name: "People", href: "/people" },
  { name: "Timeline", href: "/timeline" },
  { name: "Archive", href: "/archive" },
  { name: "Research", href: "/research" },
  { name: "Watch", href: "/watch" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = !darkMode;

    setDarkMode(nextTheme);

    if (nextTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-lg dark:border-gray-800 dark:bg-black/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-extrabold tracking-tight text-black dark:text-white">
            The History Project
          </span>

          <span className="text-xs uppercase tracking-[0.35em] text-gray-500">
            A Soulful Chronicles Production
          </span>
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`transition duration-200 ${
                  active
                    ? "font-semibold text-amber-600"
                    : "text-gray-700 hover:text-amber-600 dark:text-gray-300 dark:hover:text-amber-400"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}

        <div className="hidden items-center gap-4 lg:flex">
          <button
            className="rounded-full p-2 transition hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          <button
            onClick={toggleTheme}
            className="rounded-full p-2 transition hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <Link
            href="/watch"
            className="rounded-full bg-amber-600 px-5 py-2 font-medium text-white transition hover:bg-amber-700"
          >
            Watch Now
          </Link>
        </div>

        {/* Mobile Button */}

        <button
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}

      {mobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-6 dark:border-gray-800 dark:bg-black lg:hidden">
          <nav className="flex flex-col gap-5">
            {navigation.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg ${
                    active
                      ? "font-semibold text-amber-600"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="mt-4 flex items-center justify-between">
              <button
                onClick={toggleTheme}
                className="rounded-lg border px-4 py-2 dark:border-gray-700"
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <Link
                href="/watch"
                className="rounded-lg bg-amber-600 px-5 py-2 text-white"
              >
                Watch
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}