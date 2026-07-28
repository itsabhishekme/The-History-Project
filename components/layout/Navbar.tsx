"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

interface NavItem {
  name: string;
  href: string;
}

const navigation: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Documentaries", href: "/documentaries" },
  { name: "History", href: "/history" },
  { name: "People", href: "/people" },
  { name: "Kingdoms", href: "/kingdoms" },
  { name: "Timeline", href: "/timeline" },
  { name: "Archive", href: "/archive" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-black/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-700 text-lg font-bold text-white">
            TH
          </div>

          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              The History Project
            </h1>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              A Soulful Chronicles Production
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  active
                    ? "text-red-700"
                    : "text-gray-700 hover:text-red-700 dark:text-gray-300 dark:hover:text-red-500"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}

        <div className="hidden items-center gap-4 lg:flex">
          <button
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <Link
            href="/watch"
            className="rounded-lg bg-red-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            Watch Now
          </Link>
        </div>

        {/* Mobile Menu Button */}

        <button
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}

      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-6 py-6 dark:border-gray-800 dark:bg-black lg:hidden">
          <nav className="flex flex-col gap-5">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-medium ${
                    active
                      ? "text-red-700"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={toggleTheme}
                className="rounded-lg border px-4 py-2"
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <Link
                href="/watch"
                className="rounded-lg bg-red-700 px-5 py-2 font-semibold text-white"
              >
                Watch Now
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}