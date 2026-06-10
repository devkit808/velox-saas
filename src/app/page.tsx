import Hero from '@/components/home/Hero'
import LogoTicker from '@/components/home/LogoTicker'
import BentoFeatures from '@/components/home/BentoFeatures'
import Stats from '@/components/home/Stats'
import Testimonials from '@/components/home/Testimonials'
import Pricing from '@/components/home/Pricing'
import FAQ from '@/components/home/FAQ'
import CTA from '@/components/home/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoTicker />
      <BentoFeatures />
      <Stats />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </>
  )
}
