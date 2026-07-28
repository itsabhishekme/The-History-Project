import type { Metadata } from "next";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  Globe,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | The History Project",
  description:
    "Get in touch with The History Project by Soulful Chronicles Production.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="border-b bg-gradient-to-r from-stone-900 via-slate-900 to-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-400">
            Contact Us
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Let's Preserve History Together
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Whether you have historical documents, untold stories, research,
            documentary ideas, or collaboration opportunities, we'd love to hear
            from you.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form */}
          <div>
            <h2 className="mb-8 text-3xl font-bold">
              Send us a Message
            </h2>

            <form className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Documentary Collaboration"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-600"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-6 py-3 font-semibold text-white transition hover:bg-amber-700"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="mb-8 text-3xl font-bold">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4 rounded-2xl border p-6">
                <Mail className="text-amber-600" />

                <div>
                  <h3 className="font-semibold">Email</h3>

                  <p className="mt-2 text-slate-600">
                    hello@thehistoryproject.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border p-6">
                <Phone className="text-amber-600" />

                <div>
                  <h3 className="font-semibold">Phone</h3>

                  <p className="mt-2 text-slate-600">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border p-6">
                <MapPin className="text-amber-600" />

                <div>
                  <h3 className="font-semibold">Office</h3>

                  <p className="mt-2 text-slate-600">
                    Bengaluru,
                    <br />
                    Karnataka,
                    <br />
                    India
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border p-6">
                <Clock className="text-amber-600" />

                <div>
                  <h3 className="font-semibold">Working Hours</h3>

                  <p className="mt-2 text-slate-600">
                    Monday – Friday
                    <br />
                    10:00 AM – 6:00 PM IST
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border p-6">
                <Globe className="text-amber-600" />

                <div>
                  <h3 className="font-semibold">Production House</h3>

                  <p className="mt-2 text-slate-600">
                    <strong>Soulful Chronicles Production</strong>
                    <br />
                    The History Project
                    <br />
                    Documentary • Research • Storytelling
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-4xl font-bold">
            Every Story Deserves to Be Remembered
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Join us in documenting history, preserving heritage, and sharing
            stories that inspire future generations.
          </p>

          <button className="mt-8 rounded-xl bg-amber-600 px-8 py-4 font-semibold transition hover:bg-amber-700">
            Become a Contributor
          </button>
        </div>
      </section>
    </main>
  );
}