'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Sparkles, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <>
      {/* Floating pill nav — sits 16px from top, max-w centered */}
      <div className="fixed top-4 left-0 right-0 z-50 px-4">
        <nav className={`max-w-5xl mx-auto rounded-full transition-all duration-400 ${
          scrolled
            ? 'bg-ink/96 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.25)] border border-white/10'
            : 'bg-ink/80 backdrop-blur-xl border border-white/[0.08]'
        }`}>
          <div className="flex items-center h-[54px] px-5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-6 h-6 rounded-lg bg-violet flex items-center justify-center">
                <Sparkles size={12} className="text-white" />
              </div>
              <span className="text-sm font-black tracking-widest text-white uppercase">Velox</span>
            </Link>

            {/* Center links */}
            <div className="hidden md:flex items-center gap-7 mx-auto">
              {[['Features','/features'],['Pricing','/pricing'],['About','/about']].map(([l,h]) => (
                <Link key={l} href={h}
                  className="text-[13px] text-white/45 hover:text-white transition-colors font-medium tracking-wide">
                  {l}
                </Link>
              ))}
            </div>

            {/* Right: login text + lime CTA */}
            <div className="hidden md:flex items-center gap-2 shrink-0 ml-auto md:ml-0">
              <Link href="/contact"
                className="text-[13px] text-white/35 hover:text-white/70 transition-colors font-medium px-3 py-2">
                Log in
              </Link>
              <Link href="/pricing"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-lime text-ink text-[13px] font-bold hover:bg-lime/90 transition-all hover:scale-105">
                <Sparkles size={11} />
                Start free
              </Link>
            </div>

            <button className="md:hidden text-white/50 hover:text-white p-2 transition-colors ml-auto"
              onClick={() => setOpen(!open)}>
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile fullscreen */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-ink/97 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div className="relative z-10 flex flex-col pt-24 px-8 gap-1">
          {[['Features','/features'],['Pricing','/pricing'],['About','/about']].map(([l,h]) => (
            <Link key={l} href={h} onClick={() => setOpen(false)}
              className="py-5 text-lg text-white/60 border-b border-white/[0.05] font-medium">
              {l}
            </Link>
          ))}
          <div className="pt-8 space-y-3">
            <Link href="/contact" onClick={() => setOpen(false)}
              className="block text-center py-3.5 text-sm font-medium text-white/40">
              Log in
            </Link>
            <Link href="/pricing" onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-ink bg-lime rounded-full">
              <Sparkles size={13} /> Start writing free
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
