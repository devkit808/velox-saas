import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-14">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-violet flex items-center justify-center">
                <Sparkles size={12} className="text-white" />
              </div>
              <span className="text-sm font-black tracking-widest uppercase">Velox</span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed">
              The AI content engine built for marketing teams that refuse to slow down.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            {[
              { title: 'Product', links: [['Features','/features'],['Pricing','/pricing'],['Changelog','#'],['Roadmap','#']] },
              { title: 'Company',  links: [['About','/about'],['Blog','#'],['Careers','#'],['Contact','/contact']] },
              { title: 'Legal',    links: [['Privacy','/privacy'],['Terms','/terms'],['Security','#']] },
            ].map(col => (
              <div key={col.title}>
                <h3 className="text-[10px] font-bold text-white/20 uppercase tracking-[0.18em] mb-4">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-sm text-white/35 hover:text-white transition-colors">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-white/[0.06] mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">&copy; {new Date().getFullYear()} Velox AI, Inc.</p>
          <p className="text-xs text-white/12">Built for the people who write for everyone else.</p>
        </div>
      </div>
    </footer>
  )
}
