import type { Metadata } from 'next';
import PageTransition from '@/components/PageTransition';

export const metadata: Metadata = {
  title: 'Privacy Policy | HaqDesk AI',
  description: 'Privacy Policy for HaqDesk AI, detailing data collection, usage, storage, and user rights.',
  alternates: {
    canonical: 'https://haqdesk.ai/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | HaqDesk AI',
    description: 'Privacy Policy for HaqDesk AI, detailing data collection, usage, storage, and user rights.',
    url: 'https://haqdesk.ai/privacy',
    siteName: 'HaqDesk AI',
    images: [
      {
        url: 'https://haqdesk.ai/assets/logo.png',
        width: 1200,
        height: 630,
        alt: 'HaqDesk AI logo',
      },
    ],
  },
};

export default function PrivacyPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 gradient-text">HaqDesk AI — Privacy Policy</h1>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Last updated: June 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              1. What We Collect
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              HaqDesk AI collects messages sent through Facebook Messenger and Instagram
              Direct to provide customer support services for businesses using the platform.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              2. How We Use Information
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Messages are used solely to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300 mt-2 space-y-1">
              <li>Provide customer support responses.</li>
              <li>Automate support workflows.</li>
              <li>Improve service quality.</li>
            </ul>
            <p className="text-gray-600 dark:text-gray-300 mt-3">
              We do not sell personal information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              3. Data Storage
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Messages and customer data are stored securely. Business data is isolated
              and accessible only to authorized users of that business.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              4. AI Processing
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Messages may be processed by AI systems to generate suggested responses
              and automate customer support tasks.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              5. Data Retention
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Data is retained only as long as necessary for operational, legal, and
              business requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              6. Your Rights
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Users may request access, correction, or deletion of their information by
              contacting the business they interacted with or contacting HaqDesk AI
              directly.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              7. Contact Information
            </h2>
            <div className="text-gray-600 dark:text-gray-300 space-y-2">
              <p>
                <strong>Phone:</strong>{' '}
                <a href="tel:+9779829592158" className="text-primary-600 dark:text-primary-400 hover:underline">
                  +977 9829592158
                </a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:admin.haqdesk.ai@gmail.com" className="text-primary-600 dark:text-primary-400 hover:underline">
                  admin.haqdesk.ai@gmail.com
                </a>
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:info.haqdesk.ai@gmail.com" className="text-primary-600 dark:text-primary-400 hover:underline">
                  info.haqdesk.ai@gmail.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
