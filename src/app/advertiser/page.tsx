import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AdvertiserHero from '@/components/sections/advertiser/AdvertiserHero'
import AdvertiserSteps from '@/components/sections/advertiser/AdvertiserSteps'
import AdvertiserBenefits from '@/components/sections/advertiser/AdvertiserBenefits'
import AdvertiserFeatures from '@/components/sections/advertiser/AdvertiserFeatures'
import AdvertiserCreative from '@/components/sections/advertiser/AdvertiserCreative'
import AdvertiserCta from '@/components/sections/advertiser/AdvertiserCta'
import AdvertiserFaq from '@/components/sections/advertiser/AdvertiserFaq'

export default function AdvertiserPage() {
  return (
    <>
      <Navbar />
      <main>
        <AdvertiserHero />
        <AdvertiserSteps />
        <AdvertiserBenefits />
        <AdvertiserFeatures />
        <AdvertiserCreative />
        <AdvertiserCta />
        <AdvertiserFaq />
      </main>
      <Footer />
    </>
  )
}
