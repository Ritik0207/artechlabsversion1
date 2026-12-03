import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { HomeHero } from '../components/home/HomeHero'
import { IntroSection } from '../components/home/IntroSection'
import { ServicesOverview } from '../components/home/ServicesOverview'
import { ApproachSection } from '../components/home/ApproachSection'
import { WhySection } from '../components/home/WhySection'
import { CareersHighlight } from '../components/home/CareersHighlight'
import { CtaSection } from '../components/common/CtaSection'

export default function Home() {
  useDocumentMeta({
    title: 'ARTechLabs | Data Analytics, Software & Web Development',
    description:
      'ARTechLabs delivers data analytics, business intelligence, custom software development, and modern website solutions to help businesses grow through technology.',
  })

  return (
    <>
      <HomeHero />
      <IntroSection />
      <ServicesOverview />
      <ApproachSection />
      <WhySection />
      <CareersHighlight />
      <CtaSection />
    </>
  )
}
