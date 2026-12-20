import Hero from '@/components/hero'
import Process from '@/components/process'
import WhyUs from '@/components/why-us'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <Hero />
        <Process />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
