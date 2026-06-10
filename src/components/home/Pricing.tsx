import Link from 'next/link'
import { Check, Sparkles } from 'lucide-react'
import Reveal from '@/components/Reveal'

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    desc: 'For individuals exploring AI writing.',
    features: [
      '5,000 words / month',
      '20 templates',
      '3 languages',
      'Basic editor',
      'Email support',
    ],
    cta: 'Start for free',
    href: '/contact',
    style: 'bg-white border border-black/[0.07]',
    ctaStyle: 'bg-ink text-white hover:bg-ink/85',
    textStyle: 'text-ink',
    subStyle: 'text-muted',
    checkStyle: 'text-violet',
    badge: null,
    scale: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/mo',
    desc: 'For marketers and solo founders who need unlimited AI power.',
    features: [
      'Unlimited words',
      '100+ templates',
      '50+ languages',
      'Brand voice training',
      'AI SEO optimizer',
      'Priority support',
      'Advanced analytics',
    ],
    cta: 'Get Pro',
    href: '/contact',
    style: 'bg-gradient-to-br from-violet to-violet-light',
    ctaStyle: 'bg-white text-violet hover:bg-white/90',
    textStyle: 'text-white',
    subStyle: 'text-white/60',
    checkStyle: 'text-lime',
    badge: 'Most popular',
    scale: true,
  },
  {
    name: 'Team',
    price: '$99',
    period: '/mo',
    desc: 'For growing marketing teams and agencies.',
    features: [
      'Everything in Pro',
      'Up to 10 seats',
      'Shared brand voices',
      'Approval workflows',
      'API access',
      'Dedicated CSM',
    ],
    cta: 'Start Team trial',
    href: '/contact',
    style: 'bg-white border border-black/[0.07]',
    ctaStyle: 'bg-ink text-white hover:bg-ink/85',
    textStyle: 'text-ink',
    subStyle: 'text-muted',
    checkStyle: 'text-violet',
    badge: null,
    scale: false,
  },
]

export default function Pricing() {
  return (
    <section className="py-28 px-6 max-w-6xl mx-auto" id="pricing">
      <Reveal className="text-center mb-16">
        <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Pricing</p>
        <h2 className="text-4xl md:text-5xl font-black text-ink mb-3">Simple, honest pricing</h2>
        <p className="text-muted text-lg">Start free. Upgrade when you need more.</p>
      </Reveal>

      <div className="flex flex-col md:flex-row gap-5 items-stretch">
        {tiers.map((t, i) => (
          <Reveal key={t.name} delay={i * 100} dir="up"
            className={`flex-1 rounded-2xl p-8 flex flex-col relative ${t.style} ${t.scale ? 'md:-mt-4 md:-mb-4 md:pt-12 md:pb-12' : ''}`}>
            {t.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 bg-lime text-ink rounded-full text-[10px] font-black uppercase tracking-widest">
                <Sparkles size={9} />
                {t.badge}
              </div>
            )}

            <div className={`text-xs font-bold tracking-[0.15em] uppercase mb-3 ${t.subStyle}`}>{t.name}</div>
            <div className={`flex items-end gap-1 mb-1 ${t.textStyle}`}>
              <span className="text-5xl font-black">{t.price}</span>
              <span className={`text-sm pb-1.5 ${t.subStyle}`}>{t.period}</span>
            </div>
            <p className={`text-sm mb-7 leading-relaxed ${t.subStyle}`}>{t.desc}</p>

            <ul className="space-y-3 mb-8 flex-1">
              {t.features.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <Check size={14} className={`shrink-0 ${t.checkStyle}`} />
                  <span className={t.subStyle}>{f}</span>
                </li>
              ))}
            </ul>

            <Link href={t.href}
              className={`block text-center py-3.5 rounded-full font-bold text-sm transition-all ${t.ctaStyle}`}>
              {t.cta}
            </Link>
          </Reveal>
        ))}
      </div>

      <p className="text-center text-xs text-muted/40 mt-8">
        All paid plans include a 14-day free trial. No credit card required.
      </p>
    </section>
  )
}
