import Hero from '@/components/hero'
import Process from '@/components/process'
import WhyUs from '@/components/why-us'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Process />
      <WhyUs />
      <Footer />
    </div>
  )
}
