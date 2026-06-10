'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import Reveal from '@/components/Reveal'

const faqs = [
  {
    q: 'What kind of content can Velox generate?',
    a: 'Velox generates blog posts, email sequences, ad copy, landing page copy, social media posts, product descriptions, meta titles and descriptions, case studies, YouTube scripts, and more — across 100+ templates and 50+ languages.',
  },
  {
    q: 'How does the brand voice feature work?',
    a: 'You paste examples of your best existing content into the Brand Voice trainer. Velox analyzes your tone, sentence structure, vocabulary, and writing patterns, then applies that style to all future outputs. You can create multiple voices for different brands or contexts.',
  },
  {
    q: 'Is the content SEO-optimized?',
    a: 'Yes. Velox includes a built-in SEO optimizer that analyzes target keywords, readability, heading structure, meta tags, and keyword density. It scores your content and suggests real-time improvements before you publish.',
  },
  {
    q: 'Can my whole team use one account?',
    a: 'On the Team plan, you can invite up to 10 members with role-based permissions. Everyone shares the same brand voices and template library, and managers can set up approval workflows before content gets published.',
  },
  {
    q: 'What AI model powers Velox?',
    a: 'Velox runs on GPT-4o, fine-tuned specifically for marketing copy. We continuously update our models and prompting system to improve output quality — you always get the latest without doing anything.',
  },
  {
    q: 'Is there a free plan?',
    a: 'Yes — Starter is free forever with 5,000 words per month and 20 templates. No credit card required. Paid plans add unlimited words, all templates, and advanced features like brand voice training and SEO optimization.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-28 px-6 max-w-3xl mx-auto">
      <Reveal className="mb-14">
        <p className="text-[10px] font-bold text-violet tracking-[0.2em] uppercase mb-4">FAQ</p>
        <h2 className="text-4xl md:text-5xl font-black text-ink">Common questions</h2>
      </Reveal>

      <div className="space-y-2">
        {faqs.map((item, i) => {
          const isOpen = open === i
          return (
            <Reveal key={i} delay={i * 50}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-violet/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                    isOpen ? 'bg-violet text-white' : 'bg-parchment text-muted'
                  }`}>
                    {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                  </div>
                  <div className="flex-1">
                    <div className={`font-bold text-sm transition-colors ${isOpen ? 'text-violet' : 'text-ink'}`}>
                      {item.q}
                    </div>
                    <div
                      className="overflow-hidden transition-all duration-300 ease-in-out"
                      style={{ maxHeight: isOpen ? '200px' : '0', marginTop: isOpen ? '12px' : '0' }}
                    >
                      <p className="text-sm text-muted leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
