'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles, Zap, CheckCircle2 } from 'lucide-react'
import { useState, useEffect } from 'react'

const WORDS = ['blog posts', 'ad copy', 'email sequences', 'landing pages', 'product descriptions']

function TypeWriter() {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const word = WORDS[idx]
    const t = setTimeout(() => {
      if (!del) {
        if (text.length < word.length) {
          setText(word.slice(0, text.length + 1))
        } else {
          setPaused(true)
          setTimeout(() => { setPaused(false); setDel(true) }, 1800)
        }
      } else {
        if (text.length > 0) setText(word.slice(0, text.length - 1))
        else { setDel(false); setIdx(i => (i + 1) % WORDS.length) }
      }
    }, del ? 52 : 88)
    return () => clearTimeout(t)
  }, [text, del, idx, paused])

  return (
    <span className="font-serif italic gradient-violet">
      {text || ' '}
      <span className="inline-block w-[3px] h-[0.75em] bg-violet ml-0.5 align-text-bottom rounded-sm animate-cursor-blink" />
    </span>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center pt-28 pb-0 overflow-hidden">
      {/* Animated blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[15%] w-[520px] h-[520px] bg-violet/[0.12] rounded-full blur-[110px] animate-blob" />
        <div className="absolute top-[35%] right-[10%] w-[420px] h-[420px] bg-lime/[0.09] rounded-full blur-[90px] animate-blob-delay" />
        <div className="absolute bottom-[30%] left-[30%] w-[380px] h-[380px] bg-violet-light/[0.08] rounded-full blur-[80px] animate-blob-delay-2" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-black/08 shadow-sm text-xs font-semibold text-ink/60 mb-8">
          <Sparkles size={11} className="text-violet" />
          Powered by GPT-4o
          <span className="w-px h-3 bg-ink/10" />
          <span className="text-lime-dark font-bold">Now in public beta</span>
        </div>

        {/* Headline */}
        <h1 className="text-[52px] sm:text-6xl md:text-7xl font-black leading-[1.04] tracking-tight text-ink mb-5">
          Generate&nbsp;
          <TypeWriter />
          <br />
          in seconds.
        </h1>

        <p className="text-lg md:text-xl text-muted max-w-xl mx-auto mb-10 leading-relaxed font-light">
          Velox is the AI content engine that turns a single prompt into polished copy — blog posts, ads, emails, landing pages — instantly.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-5">
          <Link href="/pricing" className="btn-violet text-base px-8 py-3.5">
            Start writing free <ArrowRight size={16} />
          </Link>
          <Link href="/features" className="btn-ghost text-base px-8 py-3.5">
            See how it works
          </Link>
        </div>

        {/* Trust */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-muted/60">
          {['No credit card required', '14-day free trial', 'Cancel anytime'].map(t => (
            <span key={t} className="flex items-center gap-1.5">
              <CheckCircle2 size={12} className="text-lime-dark" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Floating UI mockup */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 mt-16">
        <div className="glass-dark rounded-2xl overflow-hidden">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.06]">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.05]">
                <Sparkles size={9} className="text-violet-light" />
                <span className="text-[10px] text-white/35">app.veloxai.co/editor</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span className="text-[10px] text-lime font-semibold">Generating</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Left panel */}
            <div className="md:col-span-2 space-y-3">
              <div className="text-[9px] text-white/20 uppercase tracking-widest font-bold">Prompt</div>
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/[0.05] text-[11px] text-white/55 leading-relaxed">
                Write a hero headline + subheadline for a project management SaaS targeting remote teams. Make it punchy.
              </div>
              <div className="space-y-2 pt-1">
                {[['Tone','Professional'],['Length','Short'],['Variations','3']].map(([k,v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-[10px] text-white/25">{k}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${
                      k === 'Tone' ? 'bg-violet/20 text-violet-light' : 'bg-white/[0.06] text-white/40'
                    }`}>{v}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-2.5 mt-1 rounded-xl bg-violet text-white text-[10px] font-bold flex items-center justify-center gap-1.5">
                <Zap size={10} /> Generate
              </button>
            </div>

            {/* Right panel — output */}
            <div className="md:col-span-3 space-y-3">
              <div className="text-[9px] text-white/20 uppercase tracking-widest font-bold">Output — Variation 1 of 3</div>
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <div className="text-sm font-bold text-white leading-tight mb-2">
                  Stop managing chaos. Start shipping results.
                </div>
                <div className="text-[11px] text-white/45 leading-relaxed">
                  Built for remote teams that move fast. Align, prioritize, and deliver — with smart workflows that adapt to how your team actually works.
                  <span className="inline-block w-[2px] h-3 bg-white/35 ml-0.5 animate-cursor-blink align-text-bottom" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[2,3].map(n => (
                  <div key={n} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    <div className="text-[9px] text-white/15 mb-2">Variation {n}</div>
                    <div className="space-y-1.5">
                      {[100,80,60].map(w => (
                        <div key={w} className="h-1.5 rounded bg-white/10" style={{width:`${w}%`}} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {['Copy','Regenerate'].map(l => (
                  <button key={l} className="flex-1 py-2 rounded-xl bg-white/[0.05] text-white/40 text-[10px] font-semibold">{l}</button>
                ))}
                <button className="flex-1 py-2 rounded-xl bg-lime/20 text-lime text-[10px] font-bold">Use this</button>
              </div>
            </div>
          </div>
        </div>
        {/* Fade bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-cream pointer-events-none" />
      </div>
    </section>
  )
}
