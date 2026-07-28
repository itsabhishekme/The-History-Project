import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | The History Project",
  description:
    "Read the Terms & Conditions for The History Project, a documentary platform by Soulful Chronicles Production.",
};

export default function TermsPage() {
  const lastUpdated = "July 28, 2026";

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="border-b bg-slate-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-sm">
            Legal
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Terms &amp; Conditions
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            Welcome to <strong>The History Project</strong>, a documentary
            platform dedicated to preserving history through authentic
            storytelling, research, films, interviews, and educational content.
          </p>

          <p className="mt-4 text-sm text-slate-400">
            Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-5xl px-6 py-12 space-y-10">
        <div>
          <h2 className="mb-3 text-2xl font-bold">1. Acceptance of Terms</h2>

          <p className="leading-8 text-slate-600">
            By accessing or using The History Project website, you agree to
            comply with these Terms &amp; Conditions. If you do not agree with
            any part of these terms, please discontinue use of this website.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">2. About Our Platform</h2>

          <p className="leading-8 text-slate-600">
            The History Project is an educational documentary platform created
            under <strong>Soulful Chronicles Production</strong>. Our mission is
            to preserve historical knowledge through research, documentaries,
            articles, photographs, maps, interviews, podcasts, and digital
            archives.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">
            3. Intellectual Property
          </h2>

          <p className="leading-8 text-slate-600">
            Unless otherwise stated, all documentaries, articles, graphics,
            branding, website design, logos, photographs, videos, research,
            source code, and written content are protected by applicable
            intellectual property laws.
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
            <li>Do not copy or reproduce content without permission.</li>
            <li>Do not sell or redistribute our content.</li>
            <li>Always provide attribution where required.</li>
            <li>Respect third-party copyrights and licenses.</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">4. User Conduct</h2>

          <p className="leading-8 text-slate-600">
            Users agree not to:
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
            <li>Publish unlawful or harmful content.</li>
            <li>Attempt unauthorized access to our systems.</li>
            <li>Upload malware or malicious software.</li>
            <li>Harass, abuse, or threaten others.</li>
            <li>Violate applicable laws while using this website.</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">
            5. Documentary Accuracy
          </h2>

          <p className="leading-8 text-slate-600">
            We strive to present well-researched historical information based on
            available evidence and credible sources. Historical interpretation
            can evolve over time as new evidence emerges. The content published
            reflects research available at the time of publication.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">6. External Links</h2>

          <p className="leading-8 text-slate-600">
            Our website may include links to external websites for educational
            or informational purposes. We are not responsible for the content,
            policies, or practices of third-party websites.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">7. Privacy</h2>

          <p className="leading-8 text-slate-600">
            Your use of this website is also governed by our Privacy Policy.
            Please review it to understand how your information is collected and
            used.
          </p>

          <Link
            href="/privacy-policy"
            className="mt-4 inline-flex rounded-lg bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-700"
          >
            Read Privacy Policy
          </Link>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">
            8. Limitation of Liability
          </h2>

          <p className="leading-8 text-slate-600">
            The History Project and Soulful Chronicles Production shall not be
            liable for any direct, indirect, incidental, or consequential
            damages arising from the use of this website or reliance on its
            content.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">9. Changes to These Terms</h2>

          <p className="leading-8 text-slate-600">
            We may revise these Terms &amp; Conditions periodically. Continued
            use of the website after changes are published constitutes
            acceptance of the updated terms.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-2xl font-bold">10. Contact</h2>

          <p className="leading-8 text-slate-600">
            If you have questions regarding these Terms &amp; Conditions, please
            contact us through the Contact page.
          </p>

          <Link
            href="/contact"
            className="mt-4 inline-flex rounded-lg border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-slate-100">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-center text-sm text-slate-600 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} The History Project. All rights
            reserved.
          </p>

          <p>
            A Documentary Initiative by{" "}
            <strong>Soulful Chronicles Production</strong>.
          </p>
        </div>
      </footer>
    </main>
  );
}