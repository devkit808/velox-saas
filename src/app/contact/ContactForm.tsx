'use client'

export default function ContactForm() {
  return (
    <form onSubmit={e => e.preventDefault()} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-ink/40 mb-2 tracking-wide">First name</label>
          <input type="text" placeholder="Jane"
            className="w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm text-ink placeholder-muted/40 focus:outline-none focus:border-violet/40 transition-colors" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink/40 mb-2 tracking-wide">Last name</label>
          <input type="text" placeholder="Doe"
            className="w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm text-ink placeholder-muted/40 focus:outline-none focus:border-violet/40 transition-colors" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-ink/40 mb-2 tracking-wide">Work email</label>
        <input type="email" placeholder="jane@company.com"
          className="w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm text-ink placeholder-muted/40 focus:outline-none focus:border-violet/40 transition-colors" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-ink/40 mb-2 tracking-wide">Subject</label>
        <select className="w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm text-muted/60 focus:outline-none focus:border-violet/40 transition-colors">
          <option value="">Select a topic</option>
          <option>Sales inquiry</option>
          <option>Technical support</option>
          <option>Partnership</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold text-ink/40 mb-2 tracking-wide">Message</label>
        <textarea rows={5} placeholder="Tell us what you need..."
          className="w-full bg-white border border-black/[0.08] rounded-xl px-4 py-3 text-sm text-ink placeholder-muted/40 focus:outline-none focus:border-violet/40 transition-colors resize-none" />
      </div>
      <button type="submit" className="w-full btn-violet">Send message</button>
    </form>
  )
}
