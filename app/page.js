import Hero from '@/components/Hero'
import BrandStrip from '@/components/BrandStrip'
import CategoryGrid from '@/components/CategoryGrid'
import AboutTeaser from '@/components/AboutTeaser'
import Differentiators from '@/components/Differentiators'
import FAQAccordion from '@/components/FAQAccordion'
import RewardsBanner from '@/components/RewardsBanner'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata = {
  title: 'Home',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <ScrollReveal>
        <CategoryGrid />
      </ScrollReveal>
      <ScrollReveal>
        <AboutTeaser />
      </ScrollReveal>
      <ScrollReveal>
        <Differentiators />
      </ScrollReveal>
      <ScrollReveal>
        <FAQAccordion />
      </ScrollReveal>
      <ScrollReveal>
        <RewardsBanner />
      </ScrollReveal>
    </>
  )
}
