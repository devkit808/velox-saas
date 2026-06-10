'use client'

import { useEffect, useRef, useState } from 'react'

type Dir = 'up' | 'left' | 'right' | 'scale' | 'none'

export default function Reveal({
  children,
  className = '',
  delay = 0,
  dir = 'up',
  threshold = 0.12,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  dir?: Dir
  threshold?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  const cls: Record<Dir, string> = {
    up:    'reveal',
    left:  'reveal-l',
    right: 'reveal-r',
    scale: 'reveal-s',
    none:  'reveal',
  }

  return (
    <div
      ref={ref}
      className={`${cls[dir]} ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
