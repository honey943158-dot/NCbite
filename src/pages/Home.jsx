import Hero from '../components/home/Hero.jsx'
import CafePreview from '../components/home/CafePreview.jsx'
import PopularFood from '../components/home/PopularFood.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import PartnerCta from '../components/home/PartnerCta.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <CafePreview />
      <PopularFood />
      <HowItWorks />
      <PartnerCta />
    </>
  )
}
