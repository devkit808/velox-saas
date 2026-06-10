'use client'

import { useEffect, useRef, useState } from 'react'
import Reveal from '@/components/Reveal'

function Counter({ end, suffix = '', prefix = '', duration = 2200 }: {
  end: number; suffix?: string; prefix?: string; duration?: number
}) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) { setStarted(true); obs.disconnect() } },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    const steps = 70
    const inc = end / steps
    let cur = 0
    const timer = setInterval(() => {
      cur += inc
      if (cur >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(cur))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [started, end, duration])

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}

const stats = [
  { label: 'Words generated', value: 10, suffix: 'M+', desc: 'across all teams in 2024' },
  { label: 'Time saved per week', value: 94, suffix: '%', desc: 'reported by active users' },
  { label: 'Content teams', value: 3200, suffix: '+', desc: 'using Velox globally' },
]

export default function Stats() {
  return (
    <section className="py-24 bg-ink">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120} className="px-8 py-12 text-center">
              <div className="text-5xl md:text-6xl font-black text-white leading-none mb-3 tracking-tight">
                <Counter end={s.value} suffix={s.suffix} duration={2000 + i * 200} />
              </div>
              <div className="text-sm font-semibold text-white/50 mb-1">{s.label}</div>
              <div className="text-xs text-white/20">{s.desc}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
