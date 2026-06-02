import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { Stats } from '@/components/sections/Stats'
import { Process } from '@/components/sections/Process'
import { Portfolio } from '@/components/sections/Portfolio'
import { Testimonials } from '@/components/sections/Testimonials'
import { About } from '@/components/sections/About'
import { CTA } from '@/components/sections/CTA'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

/**
 * Page principale — composition de toutes les sections
 */
export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Process />
      <Portfolio />
      <Testimonials />
      <About />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}
