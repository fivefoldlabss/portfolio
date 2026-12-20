import Hero from '@/components/hero'
import Process from '@/components/process'
import WhyUs from '@/components/why-us'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Process />
      <WhyUs />
    </div>
  )
}
