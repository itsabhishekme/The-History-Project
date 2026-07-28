"use client";

import Link from "next/link";
import { Mail, Bell, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black py-20">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-amber-500 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-red-600 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
        >
          <div className="grid gap-12 p-10 lg:grid-cols-2 lg:p-16">
            {/* Left */}
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-sm font-semibold text-amber-300">
                <Bell className="mr-2 h-4 w-4" />
                Join Our Community
              </span>

              <h2 className="text-4xl font-extrabold leading-tight text-white lg:text-5xl">
                Stay Connected With
                <span className="block text-amber-400">
                  The History Project
                </span>
              </h2>

              <p className="max-w-xl text-lg leading-8 text-gray-300">
                Receive exclusive documentary releases, historical discoveries,
                behind-the-scenes production updates, interviews, research
                articles, and stories from across civilizations—delivered
                directly to your inbox.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "New Documentary Releases",
                  "Exclusive Interviews",
                  "Research Articles",
                  "Historical Discoveries",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <ShieldCheck className="h-5 w-5 text-amber-400" />
                    <span className="text-gray-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl">
              <h3 className="mb-2 text-3xl font-bold text-white">
                Subscribe Today
              </h3>

              <p className="mb-8 text-gray-400">
                Join thousands of history enthusiasts, researchers, filmmakers,
                and storytellers exploring the past together.
              </p>

              <form className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-700 bg-slate-800 px-5 py-4 text-white placeholder:text-gray-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-500" />

                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-700 bg-slate-800 py-4 pl-12 pr-4 text-white placeholder:text-gray-500 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 font-semibold text-black transition hover:bg-amber-400"
                >
                  Subscribe Now
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-500">
                No spam. Unsubscribe anytime. We respect your privacy.
              </p>

              <div className="mt-8 border-t border-white/10 pt-6 text-center">
                <p className="text-sm text-gray-400">
                  A documentary initiative by
                </p>

                <Link
                  href="/about"
                  className="mt-2 inline-block text-lg font-bold text-amber-400 transition hover:text-amber-300"
                >
                  Soulful Chronicles Production
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}