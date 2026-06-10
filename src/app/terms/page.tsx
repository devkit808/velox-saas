import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Velox Terms of Service — conditions governing use of the Velox AI platform.',
}

export default function TermsPage() {
  return (
    <div className="pt-24">
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Legal</p>
        <h1 className="text-4xl md:text-5xl font-black text-ink mb-4">Terms of Service</h1>
        <p className="text-sm text-muted/50 mb-12">Last updated: January 1, 2025</p>

        <div className="space-y-10">
          {[
            { title: '1. Acceptance of Terms', body: 'By accessing or using Velox ("the Service"), you agree to be bound by these Terms. If you do not agree, do not use the Service. These Terms apply to all users and visitors.' },
            { title: '2. Description of Service', body: 'Velox is an AI-powered content generation platform. Users provide prompts and the Service generates text content using large language models. Content is generated for the user\'s use and ownership.' },
            { title: '3. Account Registration', body: 'You must provide accurate account information. You are responsible for all activity under your account. Report unauthorized access to us immediately at security@veloxai.co.' },
            { title: '4. Subscription and Billing', body: 'Paid plans are billed monthly or annually in advance. Fees are non-refundable except as required by law. We give 30 days notice before price changes. Continued use constitutes acceptance.' },
            { title: '5. Ownership of Output', body: 'Content generated through Velox is owned by you, subject to applicable law. We grant you a perpetual, non-exclusive license to use all AI outputs commercially. We make no copyright claim over your generated content.' },
            { title: '6. Acceptable Use', body: 'You may not use Velox to generate content that is illegal, defamatory, harassing, or violates third-party rights. You may not attempt to extract our models, reverse engineer the platform, or resell access without permission.' },
            { title: '7. Intellectual Property', body: 'The Velox platform, UI, and underlying models are owned by Velox AI, Inc. and protected by intellectual property law. Your content remains yours. Your use of the Service does not grant you rights to our platform IP.' },
            { title: '8. Limitation of Liability', body: 'To the maximum extent permitted by law, Velox is not liable for indirect, incidental, or consequential damages. Our total liability for any claim shall not exceed amounts paid in the preceding 12 months.' },
            { title: '9. Termination', body: 'You may cancel your account at any time from account settings. We may suspend or terminate accounts that violate these Terms. Data is retained 90 days post-cancellation then permanently deleted.' },
            { title: '10. Governing Law', body: 'These Terms are governed by California law. Disputes shall be resolved in courts in San Francisco County, California.\n\nVelox AI, Inc.\n340 Pine Street, Suite 800\nSan Francisco, CA 94104\nlegal@veloxai.co' },
          ].map(s => (
            <div key={s.title}>
              <h2 className="text-lg font-black text-ink mb-4">{s.title}</h2>
              {s.body.split('\n\n').map((p, i) => (
                <p key={i} className="text-sm text-muted leading-relaxed mb-4">{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
