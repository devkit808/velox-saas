import type { Metadata } from 'next'
import { Mail, MessageSquare, Briefcase } from 'lucide-react'
import ContactForm from './ContactForm'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the Velox team for support, sales, or partnerships.',
}

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <Reveal className="mb-16">
          <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">Contact</p>
          <h1 className="text-5xl md:text-6xl font-black text-ink leading-tight mb-3">Let&apos;s talk</h1>
          <p className="text-muted text-lg">We respond within one business day.</p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="space-y-8 md:pt-2">
            {[
              { icon: Mail, title: 'Support', email: 'hello@veloxai.co', desc: 'Product questions, billing, account help.' },
              { icon: Briefcase, title: 'Sales', email: 'sales@veloxai.co', desc: 'Team plans, volume pricing, and enterprise.' },
              { icon: MessageSquare, title: 'Press & partnerships', email: 'press@veloxai.co', desc: 'Media, integrations, and co-marketing.' },
            ].map(item => (
              <Reveal key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-violet/8 flex items-center justify-center shrink-0">
                  <item.icon size={16} className="text-violet" />
                </div>
                <div>
                  <div className="text-sm font-bold text-ink mb-0.5">{item.title}</div>
                  <div className="text-sm text-violet mb-1">{item.email}</div>
                  <div className="text-xs text-muted/60">{item.desc}</div>
                </div>
              </Reveal>
            ))}

            <div className="pt-4 border-t border-black/[0.05]">
              <div className="text-xs text-muted/40 leading-relaxed">
                Velox AI, Inc.<br />
                340 Pine Street, Suite 800<br />
                San Francisco, CA 94104
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
