import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import Reveal from '@/components/Reveal'

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <Reveal dir="scale">
        <div className="max-w-4xl mx-auto rounded-3xl p-1 glow-border">
          <div className="bg-ink rounded-[calc(24px-4px)] p-12 md:p-20 text-center relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-violet/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-32 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/40 mb-7">
                <Sparkles size={11} className="text-lime" />
                Join 3,200+ marketing teams
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-5">
                Stop staring at<br />
                <span className="font-serif italic text-violet-light">blank pages.</span>
              </h2>

              <p className="text-white/40 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
                Start writing faster today. Free plan available. No credit card, no commitments.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/pricing"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-lime text-ink font-bold rounded-full text-sm hover:bg-lime/90 transition-all hover:scale-105">
                  Start writing free <ArrowRight size={16} />
                </Link>
                <Link href="/features"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border border-white/15 text-white/60 font-semibold rounded-full text-sm hover:border-white/30 hover:text-white transition-all">
                  See all features
                </Link>
              </div>

              <p className="text-white/20 text-xs mt-6">Free forever plan. Upgrade anytime.</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
