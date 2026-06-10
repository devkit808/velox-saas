import Reveal from '@/components/Reveal'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote: "Velox has completely changed how our 8-person content team operates. We ship 3x more blog posts per week and the quality is genuinely better than what we wrote manually.",
    author: 'Sofia Reyes',
    role: 'Head of Content, Luminara',
    rating: 5,
  },
  {
    quote: "I was skeptical — I thought AI writing would sound robotic. After training Velox on our brand voice, I literally can't tell the difference.",
    author: 'Marcus Chen',
    role: 'Founder, Torque Studio',
    rating: 5,
  },
  {
    quote: "The ad copy feature alone saved us $40k in agency fees last quarter. Our Facebook CTR doubled after switching to Velox-generated headlines.",
    author: 'Amara Osei',
    role: 'Growth Lead, Radix Commerce',
    rating: 5,
  },
  {
    quote: "We onboarded our whole 12-person marketing team in under an hour. The template library covers every content type we need.",
    author: 'Lena Vogel',
    role: 'VP Marketing, Drift Labs',
    rating: 5,
  },
  {
    quote: "Our email open rates went up 38% after using Velox for subject lines. I use it every single day.",
    author: 'James Okafor',
    role: 'Email Marketing Mgr, Pulse',
    rating: 5,
  },
  {
    quote: "As a solo founder, I was spending 20 hours a week on content. Velox cut that to under 4. The ROI is insane.",
    author: 'Nadia Kim',
    role: 'Founder, Stackline',
    rating: 5,
  },
]

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={12} className="text-lime-dark fill-lime-dark" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const col1 = testimonials.filter((_, i) => i % 3 === 0)
  const col2 = testimonials.filter((_, i) => i % 3 === 1)
  const col3 = testimonials.filter((_, i) => i % 3 === 2)

  return (
    <section className="py-28 px-6 max-w-6xl mx-auto">
      <Reveal className="mb-16">
        <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Testimonials</p>
        <h2 className="text-4xl md:text-5xl font-black text-ink leading-tight">
          Loved by the teams<br />
          <span className="font-serif italic gradient-violet">who write to grow</span>
        </h2>
      </Reveal>

      {/* Masonry 3-col */}
      <div className="hidden lg:grid grid-cols-3 gap-5">
        {[col1, col2, col3].map((col, ci) => (
          <div key={ci} className="flex flex-col gap-5">
            {col.map((t, i) => (
              <Reveal key={t.author} delay={ci * 80 + i * 60} dir="up"
                className="bento p-6">
                <Stars n={t.rating} />
                <p className="text-sm text-ink/70 leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-parchment border border-black/[0.06] flex items-center justify-center text-xs font-black text-ink/40">
                    {t.author[0]}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-ink/70">{t.author}</div>
                    <div className="text-[10px] text-muted/50">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        ))}
      </div>

      {/* Mobile — single column */}
      <div className="lg:hidden space-y-4">
        {testimonials.map(t => (
          <Reveal key={t.author} className="bento p-6">
            <Stars n={t.rating} />
            <p className="text-sm text-ink/70 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-parchment border border-black/[0.06] flex items-center justify-center text-xs font-black text-ink/40">
                {t.author[0]}
              </div>
              <div>
                <div className="text-xs font-bold text-ink/70">{t.author}</div>
                <div className="text-[10px] text-muted/50">{t.role}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
