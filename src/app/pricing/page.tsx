import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Sparkles } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Velox pricing — free plan available. Pro at $49/mo, Team at $99/mo. No credit card required.',
}

const tiers = [
  {
    name: 'Starter', price: '$0', period: 'forever',
    desc: 'Explore AI writing with no commitment.',
    features: ['5,000 words / month','20 templates','3 languages','Basic editor','Email support'],
    cta: 'Start for free', highlight: false,
  },
  {
    name: 'Pro', price: '$49', period: '/mo',
    desc: 'Unlimited AI power for solo marketers and founders.',
    features: ['Unlimited words','100+ templates','50+ languages','Brand voice training','AI SEO optimizer','Priority support','Advanced analytics'],
    cta: 'Get Pro', highlight: true,
  },
  {
    name: 'Team', price: '$99', period: '/mo',
    desc: 'For marketing teams that need to move fast together.',
    features: ['Everything in Pro','Up to 10 seats','Shared brand voices','Approval workflows','API access','Dedicated CSM'],
    cta: 'Start Team trial', highlight: false,
  },
]

const faqs = [
  { q: 'Can I switch plans?', a: 'Yes, anytime. Upgrades are immediate; downgrades apply at the next billing cycle.' },
  { q: 'What if I go over my word limit?', a: 'On Starter, you can upgrade or purchase a word top-up. Paid plans have no word limits.' },
  { q: 'Is there a free trial for paid plans?', a: '14 days free, full access, no credit card required.' },
  { q: 'Do you offer non-profit pricing?', a: 'Yes — 50% off for registered non-profits. Contact us with your registration documents.' },
]

export default function PricingPage() {
  return (
    <div className="pt-24">
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Pricing</p>
          <h1 className="text-5xl md:text-6xl font-black text-ink mb-4">Simple, honest pricing</h1>
          <p className="text-muted text-lg">Start free. Upgrade when you need more.</p>
        </Reveal>
      </section>

      <section className="px-6 max-w-5xl mx-auto mb-24">
        <div className="flex flex-col md:flex-row gap-5 items-stretch">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}
              className={`flex-1 rounded-2xl p-8 flex flex-col ${
                t.highlight
                  ? 'bg-gradient-to-br from-violet to-violet-light md:-mt-4 md:-mb-4 md:pt-12 md:pb-12 relative'
                  : 'bg-white border border-black/[0.07]'
              }`}>
              {t.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 bg-lime text-ink rounded-full text-[10px] font-black uppercase tracking-widest">
                  <Sparkles size={9} /> Most popular
                </div>
              )}
              <div className={`text-xs font-bold tracking-[0.15em] uppercase mb-3 ${t.highlight ? 'text-white/60' : 'text-muted/60'}`}>{t.name}</div>
              <div className={`flex items-end gap-1 mb-2 ${t.highlight ? 'text-white' : 'text-ink'}`}>
                <span className="text-5xl font-black">{t.price}</span>
                <span className={`text-sm pb-1.5 ${t.highlight ? 'text-white/50' : 'text-muted'}`}>{t.period}</span>
              </div>
              <p className={`text-sm mb-7 leading-relaxed ${t.highlight ? 'text-white/60' : 'text-muted'}`}>{t.desc}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {t.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <Check size={13} className={t.highlight ? 'text-lime shrink-0' : 'text-violet shrink-0'} />
                    <span className={t.highlight ? 'text-white/70' : 'text-muted'}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={`block text-center py-3.5 rounded-full font-bold text-sm transition-colors ${
                t.highlight ? 'bg-white text-violet hover:bg-white/90' : 'bg-ink text-white hover:bg-ink/85'
              }`}>{t.cta}</Link>
            </Reveal>
          ))}
        </div>
        <p className="text-center text-xs text-muted/40 mt-8">All plans include 14-day free trial. No credit card required.</p>
      </section>

      <section className="py-16 px-6 max-w-3xl mx-auto mb-16">
        <Reveal>
          <h2 className="text-2xl font-black text-ink mb-10">Pricing questions</h2>
        </Reveal>
        <div className="divide-y divide-black/[0.05]">
          {faqs.map(f => (
            <Reveal key={f.q} className="py-6">
              <h3 className="text-sm font-bold text-ink mb-2">{f.q}</h3>
              <p className="text-sm text-muted">{f.a}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
