import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Zap, Sparkles, Languages, BarChart2, Users, Palette, Shield, Globe } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Features',
  description: 'Explore all Velox features — AI drafts, brand voice training, SEO optimization, 50+ languages, team collaboration, and performance analytics.',
}

const features = [
  { icon: Zap, title: 'Instant first drafts', desc: 'From prompt to polished first draft in under 10 seconds. Blog posts, emails, ads, landing pages — all covered.', color: 'text-violet', bg: 'bg-violet/8' },
  { icon: Sparkles, title: '100+ content templates', desc: 'Every content type your team needs — pre-built and ready to use. Hero copy, subject lines, case studies, social captions, and more.', color: 'text-lime-dark', bg: 'bg-lime/10' },
  { icon: Palette, title: 'Brand voice training', desc: 'Train Velox on your existing content. It learns your tone, vocabulary, and style — and writes just like you, every time.', color: 'text-violet', bg: 'bg-violet/8' },
  { icon: Languages, title: '50+ languages', desc: 'Write natively in over 50 languages. Not just translated — genuinely adapted for each market and culture.', color: 'text-lime-dark', bg: 'bg-lime/10' },
  { icon: Globe, title: 'SEO optimizer', desc: 'Built-in keyword analysis, readability scoring, meta tag generation, and heading optimization. Rank higher without the guesswork.', color: 'text-violet', bg: 'bg-violet/8' },
  { icon: BarChart2, title: 'Performance analytics', desc: 'Track which AI-generated content drives the most engagement, clicks, and conversions — across all your channels.', color: 'text-lime-dark', bg: 'bg-lime/10' },
  { icon: Users, title: 'Team collaboration', desc: 'Invite your team. Share brand voices, templates, and output history. Set approval workflows so nothing goes out unreviewed.', color: 'text-violet', bg: 'bg-violet/8' },
  { icon: Shield, title: 'Enterprise-grade security', desc: 'SOC 2 Type II certified. Your prompts and outputs are never used to train our models. 99.9% uptime SLA.', color: 'text-lime-dark', bg: 'bg-lime/10' },
]

export default function FeaturesPage() {
  return (
    <div className="pt-24">
      <section className="py-24 px-6 text-center max-w-3xl mx-auto">
        <Reveal>
          <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Platform</p>
          <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight mb-5">
            Every tool your content<br />
            <span className="font-serif italic gradient-violet">team will ever need</span>
          </h1>
          <p className="text-muted text-lg mb-10 leading-relaxed">
            From first draft to final publish, Velox handles every step of your content workflow — with AI that actually gets your brand.
          </p>
          <Link href="/pricing" className="btn-violet">Start free trial <ArrowRight size={16} /></Link>
        </Reveal>
      </section>

      <section className="py-12 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="bento p-7 h-full">
                <div className={`inline-flex p-2.5 rounded-xl ${f.bg} mb-5`}>
                  <f.icon size={18} className={f.color} />
                </div>
                <h3 className="text-base font-black text-ink mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-2xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-ink mb-4">Ready to write smarter?</h2>
          <p className="text-muted mb-8">Free plan available. No credit card required.</p>
          <Link href="/pricing" className="btn-violet">Get started free <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
