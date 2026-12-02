import Footer from '@/components/Footer'
import MobileBar from '@/components/MobileBar'
import Navbar from '@/components/Navbar'
import CTA from '@/features/landing/CTA'
import Features from '@/features/landing/Features'
import GetStarted from '@/features/landing/GetStarted'
import Hero from '@/features/landing/Hero'
import HowItWorks from '@/features/landing/HowItWorks'
import Privacy from '@/features/landing/Privacy'
import Problem from '@/features/landing/Problem'
import Screens from '@/features/landing/Screens'
import Skills from '@/features/landing/Skills'

export default function Home() {
  return (
    <>
      <a
        href="#problem"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Bỏ qua tới nội dung
      </a>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Screens />
        <Features />
        <Skills />
        <Privacy />
        <GetStarted />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
