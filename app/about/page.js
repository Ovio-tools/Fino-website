import PageHero from '@/components/about/PageHero'
import MissionStatement from '@/components/about/MissionStatement'
import StoryBlocks from '@/components/about/StoryBlocks'
import ValuesStrip from '@/components/about/ValuesStrip'
import AboutCTA from '@/components/about/AboutCTA'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata = {
  title: 'Our Story',
}

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <ScrollReveal>
        <MissionStatement />
      </ScrollReveal>
      <ScrollReveal>
        <StoryBlocks />
      </ScrollReveal>
      <ScrollReveal>
        <ValuesStrip />
      </ScrollReveal>
      <ScrollReveal>
        <AboutCTA />
      </ScrollReveal>
    </>
  )
}
