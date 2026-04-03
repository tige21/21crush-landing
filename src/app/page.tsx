import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Advertisers from '@/components/sections/Advertisers'
import StreamersCarousel from '@/components/sections/StreamersCarousel'
import StreamersBenefits from '@/components/sections/StreamersBenefits'
import ChoosePath from '@/components/sections/ChoosePath'
import Faq from '@/components/sections/Faq'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Advertisers />
        <StreamersCarousel />
        <StreamersBenefits />
        <ChoosePath />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
