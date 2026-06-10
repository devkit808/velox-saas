import Reveal from '@/components/Reveal'
import { Zap, Languages, Users, BarChart2, Sparkles, Palette } from 'lucide-react'

export default function BentoFeatures() {
  return (
    <section className="py-28 px-6 max-w-6xl mx-auto">
      <Reveal className="mb-16">
        <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Platform</p>
        <h2 className="text-4xl md:text-5xl font-black text-ink leading-tight max-w-xl">
          Everything you need to write at scale
        </h2>
      </Reveal>

      {/* Bento grid — asymmetric 12-col */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">

        {/* Card 1 — Large (7 cols) with mini UI preview */}
        <Reveal dir="left" className="md:col-span-7 bento p-8 min-h-[280px] flex flex-col justify-between">
          <div>
            <div className="inline-flex p-2.5 rounded-xl bg-violet/10 mb-5">
              <Zap size={20} className="text-violet" />
            </div>
            <h3 className="text-xl font-black text-ink mb-2">Instant first drafts</h3>
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Go from blank page to polished first draft in under 10 seconds. No writer&apos;s block. No staring at the cursor.
            </p>
          </div>
          {/* Mini output preview */}
          <div className="mt-6 p-4 rounded-xl bg-parchment border border-black/[0.05]">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-dark" />
              <span className="text-[10px] text-muted/60 font-semibold uppercase tracking-wider">Generated in 3.2s</span>
            </div>
            <p className="text-xs text-ink/70 leading-relaxed">
              "Stop managing chaos. Start shipping results. Built for remote teams that move fast — align, prioritize, and deliver with smart workflows."
            </p>
          </div>
        </Reveal>

        {/* Card 2 — 5 cols — Templates */}
        <Reveal dir="right" delay={100} className="md:col-span-5 bento p-8 min-h-[280px] flex flex-col justify-between">
          <div>
            <div className="inline-flex p-2.5 rounded-xl bg-lime/15 mb-5">
              <Sparkles size={20} className="text-lime-dark" />
            </div>
            <h3 className="text-xl font-black text-ink mb-2">100+ templates</h3>
            <p className="text-sm text-muted leading-relaxed">
              Hero sections, email sequences, ad copy, case studies, social posts — templates for every content type.
            </p>
          </div>
          {/* Template chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {['Blog intro','Email subject','Meta description','LinkedIn post','Product desc.','Ad headline','Case study'].map(t => (
              <span key={t} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-parchment border border-black/[0.06] text-ink/50">{t}</span>
            ))}
          </div>
        </Reveal>

        {/* Card 3 — 4 cols — Languages */}
        <Reveal delay={150} className="md:col-span-4 bento p-8 min-h-[220px] flex flex-col justify-between">
          <div>
            <div className="inline-flex p-2.5 rounded-xl bg-violet/8 mb-5">
              <Languages size={20} className="text-violet" />
            </div>
            <h3 className="text-lg font-black text-ink mb-2">50+ languages</h3>
            <p className="text-sm text-muted leading-relaxed">
              Reach global audiences. Velox writes natively — not just translated — in 50+ languages.
            </p>
          </div>
          <div className="flex gap-2 mt-4 flex-wrap">
            {['EN','FR','ES','DE','JP','ZH','AR','PT'].map(l => (
              <span key={l} className="w-8 h-8 rounded-full bg-parchment border border-black/[0.06] text-[10px] font-black text-ink/40 flex items-center justify-center">{l}</span>
            ))}
          </div>
        </Reveal>

        {/* Card 4 — 4 cols — Brand Voice */}
        <Reveal delay={200} className="md:col-span-4 bento p-8 min-h-[220px] flex flex-col">
          <div className="inline-flex p-2.5 rounded-xl bg-lime/12 mb-5">
            <Palette size={20} className="text-lime-dark" />
          </div>
          <h3 className="text-lg font-black text-ink mb-2">Brand voice learning</h3>
          <p className="text-sm text-muted leading-relaxed">
            Paste your best content. Velox learns your tone, style, and vocabulary — and writes just like you.
          </p>
          {/* Voice scale */}
          <div className="mt-auto pt-4 space-y-2">
            {[['Formal','Casual',65],['Short','Long',30],['Neutral','Bold',80]].map(([a,b,v]) => (
              <div key={String(a)} className="flex items-center gap-2">
                <span className="text-[9px] text-muted/50 w-10 text-right">{a}</span>
                <div className="flex-1 h-1.5 rounded-full bg-parchment">
                  <div className="h-full rounded-full bg-violet" style={{width:`${v}%`}} />
                </div>
                <span className="text-[9px] text-muted/50 w-10">{b}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Card 5 — 4 cols — Analytics */}
        <Reveal delay={250} className="md:col-span-4 bento p-8 min-h-[220px] flex flex-col">
          <div className="inline-flex p-2.5 rounded-xl bg-violet/8 mb-5">
            <BarChart2 size={20} className="text-violet" />
          </div>
          <h3 className="text-lg font-black text-ink mb-2">Performance tracking</h3>
          <p className="text-sm text-muted leading-relaxed">
            See which AI-generated content drives the most clicks, leads, and conversions.
          </p>
          {/* Mini bar chart */}
          <div className="mt-auto pt-4 flex items-end gap-1.5 h-12">
            {[40,65,45,80,55,90,72,88,95,78].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm"
                style={{height:`${h}%`, background: i === 6 ? '#7c3aed' : i % 2 === 0 ? 'rgba(124,58,237,0.15)' : 'rgba(124,58,237,0.08)'}} />
            ))}
          </div>
        </Reveal>

        {/* Card 6 — Full width — Team collaboration */}
        <Reveal dir="up" delay={100} className="md:col-span-12 bento p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="md:flex-1">
            <div className="inline-flex p-2.5 rounded-xl bg-lime/12 mb-5">
              <Users size={20} className="text-lime-dark" />
            </div>
            <h3 className="text-xl font-black text-ink mb-3">Built for teams, not just solo writers</h3>
            <p className="text-sm text-muted leading-relaxed max-w-md">
              Invite your whole team. Shared brand voice, shared templates, shared output history. Comment, edit, and approve content — all inside Velox.
            </p>
          </div>
          {/* Avatars + activity */}
          <div className="glass rounded-2xl p-5 w-full md:w-80 shrink-0">
            <div className="text-[10px] text-muted/50 uppercase tracking-widest font-bold mb-4">Team activity</div>
            {[
              { name: 'Sofia R.', action: 'Generated hero copy', time: '2m ago', dot: 'bg-violet' },
              { name: 'Marcus C.', action: 'Approved email sequence', time: '8m ago', dot: 'bg-lime-dark' },
              { name: 'Zara M.', action: 'Edited product description', time: '15m ago', dot: 'bg-violet-light' },
            ].map(item => (
              <div key={item.name} className="flex items-center gap-3 py-2.5 border-b border-black/[0.04] last:border-0">
                <div className="w-6 h-6 rounded-full bg-parchment border border-black/[0.06] flex items-center justify-center text-[8px] font-black text-ink/50 shrink-0">
                  {item.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-semibold text-ink/70 truncate">{item.name}</div>
                  <div className="text-[9px] text-muted/50 truncate">{item.action}</div>
                </div>
                <span className="text-[9px] text-muted/30 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  )
}
