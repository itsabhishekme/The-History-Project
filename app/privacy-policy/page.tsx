import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | The History Project",
  description:
    "Read the Privacy Policy for The History Project, a Soulful Chronicles Production.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "July 28, 2026";

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10">
          <span className="inline-flex rounded-full bg-gray-100 px-4 py-1 text-sm font-medium text-gray-700">
            Legal
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            The History Project is committed to protecting your privacy and
            handling your personal information responsibly.
          </p>

          <p className="mt-3 text-sm text-gray-500">
            Last Updated: {lastUpdated}
          </p>
        </div>

        <div className="space-y-10 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <section>
            <h2 className="text-2xl font-semibold">1. Introduction</h2>

            <p className="mt-4 leading-8 text-gray-700">
              Welcome to <strong>The History Project</strong>, a documentary
              platform created by <strong>Soulful Chronicles Production</strong>.
              This Privacy Policy explains how we collect, use, protect, and
              manage your information when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              2. Information We Collect
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-gray-700">
              <li>Name</li>
              <li>Email Address</li>
              <li>Contact Information</li>
              <li>Browser and Device Information</li>
              <li>IP Address</li>
              <li>Cookies and Analytics Data</li>
              <li>Messages submitted through contact forms</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              3. How We Use Your Information
            </h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-gray-700">
              <li>Improve our documentary platform.</li>
              <li>Respond to inquiries.</li>
              <li>Provide newsletters and updates.</li>
              <li>Analyze website performance.</li>
              <li>Protect against fraud and abuse.</li>
              <li>Maintain website security.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">4. Cookies</h2>

            <p className="mt-4 leading-8 text-gray-700">
              We may use cookies to remember preferences, improve user
              experience, analyze website traffic, and enhance website
              performance. You can disable cookies in your browser settings at
              any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              5. Third-Party Services
            </h2>

            <p className="mt-4 leading-8 text-gray-700">
              We may use trusted third-party services such as analytics,
              embedded videos, email providers, cloud storage, or payment
              processors. These services have their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">6. Data Security</h2>

            <p className="mt-4 leading-8 text-gray-700">
              We implement reasonable administrative, technical, and
              organizational safeguards to help protect your personal
              information. However, no method of transmission over the Internet
              or electronic storage is completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">7. Your Rights</h2>

            <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 text-gray-700">
              <li>Request access to your data.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of your information where applicable.</li>
              <li>Withdraw consent for communications.</li>
              <li>Request a copy of your stored information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">8. Children's Privacy</h2>

            <p className="mt-4 leading-8 text-gray-700">
              Our website is not directed toward children under the applicable
              minimum age in their jurisdiction. We do not knowingly collect
              personal information from children without appropriate legal
              consent where required.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">9. Policy Updates</h2>

            <p className="mt-4 leading-8 text-gray-700">
              We may update this Privacy Policy periodically. Changes become
              effective when they are posted on this page. Please review this
              policy occasionally to stay informed.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">10. Contact Us</h2>

            <p className="mt-4 leading-8 text-gray-700">
              If you have any questions regarding this Privacy Policy, please
              contact us through our Contact page.
            </p>

            <div className="mt-6 rounded-xl bg-gray-50 p-6">
              <h3 className="text-lg font-semibold">
                The History Project
              </h3>

              <p className="mt-2 text-gray-700">
                A Soulful Chronicles Production
              </p>

              <p className="mt-2 text-gray-700">
                Dedicated to documenting history, preserving culture, and
                sharing authentic stories for future generations.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}