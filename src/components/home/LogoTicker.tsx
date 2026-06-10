const companies = [
  'Notion', 'Figma', 'Linear', 'Loom', 'Vercel', 'Stripe',
  'Intercom', 'Webflow', 'Framer', 'Segment', 'Amplitude', 'HubSpot',
]

export default function LogoTicker() {
  const doubled = [...companies, ...companies]
  return (
    <div className="py-8 overflow-hidden border-y border-black/[0.06]">
      <p className="text-center text-[10px] text-muted/40 uppercase tracking-[0.2em] font-semibold mb-5">
        Trusted by marketing teams at
      </p>
      <div className="flex animate-marquee w-max">
        {doubled.map((c, i) => (
          <span key={i} className="flex items-center gap-6 mx-8 text-sm font-bold tracking-wider text-ink/15 uppercase whitespace-nowrap">
            {c}
            <span className="w-1 h-1 rounded-full bg-violet/20" />
          </span>
        ))}
      </div>
    </div>
  )
}
