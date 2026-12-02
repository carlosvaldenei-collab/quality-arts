import { PromoBanner } from '@/components/site/promo-banner'
import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { SolutionSimulator } from '@/components/site/solution-simulator'
import { About } from '@/components/site/about'
import { Services } from '@/components/site/services'
import { Portfolio } from '@/components/site/portfolio'
import { PageSpeedProof } from '@/components/site/pagespeed-proof'
import { UrlDiagnostic } from '@/components/site/url-diagnostic'
import { ProjectCalculator } from '@/components/site/project-calculator'
import { Process } from '@/components/site/process'
import { Booking } from '@/components/site/booking'
import { Faq, FinalCta } from '@/components/site/faq'
import { Footer, WhatsAppFloat } from '@/components/site/footer'

export default function Page() {
  const bookingUrl = process.env.GOOGLE_CALENDAR_BOOKING_URL || undefined

  return (
    <>
      <PromoBanner />
      <div className="transition-all duration-200 peer-[]:pt-10 peer-[]:[&>header]:top-10 peer-[]:[&>nav]:top-10">
        <Navbar />
        <main>
          <Hero />
          <SolutionSimulator />
          <About />
          <Services />
          <Portfolio />
          <PageSpeedProof />
          <UrlDiagnostic />
          <ProjectCalculator />
          <Process />
          <Booking bookingUrl={bookingUrl} />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  )
}