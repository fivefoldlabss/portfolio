import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Process from "@/components/sections/process";
import WhyUs from "@/components/sections/why-us";
import Features from "@/components/sections/features";
import Team from "@/components/sections/team";
import Benefits from "@/components/sections/benefits";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <Hero />
        <Projects />
        <Process />
        <WhyUs />
        <Benefits />
        <Team />
        <Features />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
