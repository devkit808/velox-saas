import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Velox Privacy Policy — how we collect, use, and protect your data.',
}

export default function PrivacyPage() {
  return (
    <div className="pt-24">
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Legal</p>
        <h1 className="text-4xl md:text-5xl font-black text-ink mb-4">Privacy Policy</h1>
        <p className="text-sm text-muted/50 mb-12">Last updated: January 1, 2025</p>

        <div className="space-y-10">
          {[
            { title: '1. Information We Collect', body: 'We collect information you provide when you create an account, use the Service, or contact us for support. This includes name, email address, billing information, content inputs and outputs, and usage analytics.\n\nWe also automatically collect technical information including IP address, browser type, device identifiers, pages visited, and error logs. We do not use your prompts or generated content to train our AI models.' },
            { title: '2. How We Use Your Information', body: 'We use collected information to provide and improve the Velox platform, process transactions, send service communications, respond to support requests, monitor platform performance, and comply with legal obligations.' },
            { title: '3. Information Sharing', body: 'We do not sell personal data. We share information only with service providers who help us operate the platform (payment processors, hosting, analytics), law enforcement when required by law, and successors in a corporate transaction.' },
            { title: '4. AI and Your Content', body: 'Your prompts and AI-generated outputs are strictly private. We do not use your content to train AI models. Your intellectual property remains yours. We access your content only when necessary to provide the service or diagnose issues you report.' },
            { title: '5. Data Retention', body: 'We retain personal data while your account is active or as needed to provide services. Upon cancellation, data is retained for 90 days then permanently deleted, unless legally required otherwise.' },
            { title: '6. Security', body: 'We implement enterprise-grade security including AES-256 encryption at rest, TLS in transit, SOC 2 Type II certification, regular penetration testing, and role-based access controls.' },
            { title: '7. Your Rights (GDPR & CCPA)', body: 'Depending on your location, you have the right to access, correct, delete, or export your personal data, and to object to certain processing. Contact privacy@veloxai.co to exercise these rights.' },
            { title: '8. Cookies', body: 'We use cookies to maintain sessions, analyze usage, and personalize your experience. You can control cookies via browser settings. Disabling certain cookies may limit platform functionality.' },
            { title: '9. Changes to This Policy', body: 'We may update this policy periodically. Material changes will be communicated by email or in-app notice at least 30 days before they take effect.' },
            { title: '10. Contact', body: 'For privacy questions: privacy@veloxai.co\n\nVelox AI, Inc.\n340 Pine Street, Suite 800\nSan Francisco, CA 94104' },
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
