import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about the Velox team and our mission to end writer\'s block for every marketing team on the planet.',
}

const values = [
  { title: 'Quality over speed', desc: 'We obsess over output quality. Velox generates content that reads like it was written by your best copywriter, not a bot.' },
  { title: 'Privacy first', desc: 'Your prompts and outputs are never used to train our models. Your ideas belong to you — always.' },
  { title: 'Built for humans', desc: 'AI should amplify human creativity, not replace it. We design Velox to be a writing partner, not an assembly line.' },
  { title: 'Ship relentlessly', desc: 'We release updates every two weeks. Customer feedback drives the roadmap. No bloat, no feature theater.' },
]

const team = [
  { name: 'Priya Shah', role: 'CEO & Co-founder', initials: 'PS', bg: 'bg-violet/10', text: 'text-violet' },
  { name: 'Lucas Ferreira', role: 'CTO & Co-founder', initials: 'LF', bg: 'bg-lime/15', text: 'text-lime-dark' },
  { name: 'Amara Osei', role: 'Head of Product', initials: 'AO', bg: 'bg-violet/10', text: 'text-violet' },
  { name: 'Sofia Reyes', role: 'Head of Design', initials: 'SR', bg: 'bg-lime/15', text: 'text-lime-dark' },
  { name: 'James Chen', role: 'Head of Engineering', initials: 'JC', bg: 'bg-violet/10', text: 'text-violet' },
  { name: 'Nadia Kim', role: 'Head of Growth', initials: 'NK', bg: 'bg-lime/15', text: 'text-lime-dark' },
]

export default function AboutPage() {
  return (
    <div className="pt-24">
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <Reveal>
          <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-6">Our mission</p>
          <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight mb-8">
            We&apos;re ending writer&apos;s block<br />
            <span className="font-serif italic gradient-violet">for every marketing team</span>
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-2xl mb-5">
            Two burnt-out content marketers built Velox after spending years watching their best ideas die in a Notion doc because writing them up took too long.
          </p>
          <p className="text-lg text-muted/60 leading-relaxed max-w-2xl">
            Founded in 2023. Backed by people who believe great writing is still the most powerful marketing tool on earth — it just shouldn&apos;t take all day.
          </p>
        </Reveal>
      </section>

      <div className="divider max-w-6xl mx-auto" />

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <Reveal className="mb-12">
          <h2 className="text-3xl font-black text-ink">How we think</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-px bg-black/[0.05] rounded-2xl overflow-hidden">
          {values.map(v => (
            <Reveal key={v.title} className="bg-cream p-8 md:p-10">
              <h3 className="text-lg font-black text-ink mb-3">{v.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 max-w-4xl mx-auto">
        <Reveal className="mb-12">
          <h2 className="text-3xl font-black text-ink">The team</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 60} className="text-center">
              <div className={`w-16 h-16 rounded-2xl ${m.bg} border border-black/[0.05] flex items-center justify-center text-sm font-black ${m.text} mx-auto mb-3`}>
                {m.initials}
              </div>
              <div className="text-xs font-semibold text-ink/70">{m.name}</div>
              <div className="text-[10px] text-muted/50 mt-0.5">{m.role}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 text-center max-w-2xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-black text-ink mb-4">Want to join us?</h2>
          <p className="text-muted mb-8">We&apos;re always looking for people obsessed with great writing and great software.</p>
          <Link href="/contact" className="btn-violet">View open roles <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </div>
  )
}
