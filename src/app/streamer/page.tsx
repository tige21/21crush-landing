import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StreamerHero from '@/components/sections/streamer/StreamerHero'
import StreamerSteps from '@/components/sections/streamer/StreamerSteps'
import StreamerDashboard from '@/components/sections/streamer/StreamerDashboard'
import CtaBanner from '@/components/sections/CtaBanner'
import StreamerFaq from '@/components/sections/streamer/StreamerFaq'

export default function StreamerPage() {
  return (
    <>
      <Navbar />
      <main>
        <StreamerHero />
        <StreamerSteps />
        <StreamerDashboard />
        <CtaBanner
          heading="Монетизируйте аудиторию проще, чем когда-либо"
          buttonText="Зарабатывать на Twitch"
          buttonHref="#"
          variant="purple"
        />
        <StreamerFaq />
      </main>
      <Footer />
    </>
  )
}
