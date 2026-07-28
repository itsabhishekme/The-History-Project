"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumbs = [],
  backgroundImage = "/images/banner/history-banner.jpg",
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[340px] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm text-gray-300"
        >
          <Link
            href="/"
            className="flex items-center gap-1 transition hover:text-yellow-400"
          >
            <Home size={16} />
            Home
          </Link>

          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight size={15} />

              {item.href ? (
                <Link
                  href={item.href}
                  className="transition hover:text-yellow-400"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-yellow-400">
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </motion.nav>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl"
        >
          {title}
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "90px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 h-1 rounded-full bg-yellow-500"
        />

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-3xl text-lg leading-8 text-gray-200 md:text-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}