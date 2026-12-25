import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import Subheading from "@/components/ui/subheading";
import HeroImage from "./hero-image";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/hero-background.webp"
          alt="Studio background"
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-background to-transparent" />
      </div>

      <Container className="relative z-10 pt-32 sm:pt-36 md:pt-40">
        <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center">
          <Reveal>
            <Heading as="h1" className="font-bold leading-tight tracking-tight">
              Every brand has a story worth telling. <br /> We build where
              it&apos;s heard.
            </Heading>
          </Reveal>

          <Reveal delay={MOTION.stagger}>
            <Subheading className="py-6 sm:py-8 text-left sm:text-center max-w-2xl">
              An independent creative digital studio of five developers. We
              craft custom, audience-focused web experiences that feel
              familiar, meaningful, and memorable.
            </Subheading>
          </Reveal>

          <Reveal delay={MOTION.stagger * 2} className="w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start sm:justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <Link
                href="#contact"
                className={cn(buttonVariants("primary"), "w-full sm:w-auto gap-2")}
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#process"
                className={cn(buttonVariants("secondary"), "w-full sm:w-auto")}
              >
                Our process
              </Link>
            </div>
          </Reveal>
        </div>

        <HeroImage />
      </Container>
    </div>
  );
}
