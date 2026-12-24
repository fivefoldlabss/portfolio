import { Download, FileText, Layers, Palette, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { SURFACE_SHADOW } from "@/lib/shadows";
import { MOTION } from "@/lib/motion";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import Subheading from "@/components/ui/subheading";
import BentoCard from "./bento-card";
import BentoButton from "./bento-button";
import ChipList from "./chip-list";
import TeamButtons from "./team-buttons";

const TILES = [
  { icon: FileText, label: "Your Vision" },
  { icon: Search, label: "Understanding Needs" },
  { icon: Layers, label: "Thoughtful Solutions" },
  { icon: Palette, label: "Meaningful Results" },
] as const;

const FILES = [
  "Your Ideas, Our Execution",
  "Built Around Your Goals",
  "Designed to Grow With You",
] as const;

export default function WhyUs() {
  return (
    <section id="why-us" className="py-12 sm:py-16">
      <Container>
        <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center mb-16">
          <Reveal>
            <Heading as="h2" className="font-bold leading-tight tracking-tight">
              Your Vision. Our Commitment.
            </Heading>
          </Reveal>
          <Reveal delay={MOTION.stagger}>
            <Subheading className="text-left sm:text-center max-w-3xl">
              Every great digital solution starts with an idea. We take the time
              to understand your vision, work alongside you, and bring your
              ideas to life through thoughtful design, development, and
              technology tailored to your goals.
            </Subheading>
          </Reveal>
        </div>

        <Reveal
          delay={MOTION.stagger * 2}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 lg:grid-rows-[repeat(2,minmax(260px,auto))] gap-3 max-w-6xl mx-auto"
        >
          <BentoCard
            variant="dark"
            className="min-h-96 md:min-h-125 lg:min-h-0 lg:col-span-2 lg:row-span-2 p-5"
          >
            <div className="flex flex-col h-full justify-between gap-6">
              <ChipList />
              <div>
                <h3 className="font-istok text-2xl leading-tight text-white">
                  Built Around
                  <br />
                  Your Vision
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                  Your ideas shape everything we do. From the initial concept to
                  the final product, we focus on understanding what you envision
                  and bringing it to life through tailored digital solutions.
                </p>
                <BentoButton className="mt-4 rounded-full px-4 py-2 text-[11px] font-medium hover:bg-neutral-700 hover:ring-1 hover:ring-white/30">
                  Learn more
                </BentoButton>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="min-h-72 lg:min-h-0 lg:col-span-2 p-5">
            <div className="flex flex-col h-full justify-between gap-3">
              <div className="grid grid-cols-2 gap-1.5">
                {TILES.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className={cn(
                      "rounded-lg border border-neutral-200 bg-white/70 p-2 flex flex-col gap-2 text-[10px]",
                      SURFACE_SHADOW,
                    )}
                  >
                    <Icon
                      className="size-3.5 text-neutral-500"
                      strokeWidth={1.5}
                    />
                    <span className="leading-tight">{label}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-istok text-base leading-tight">
                  Understanding Before Execution
                </h3>
                <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-neutral-600">
                  We listen, ask the right questions, and understand your
                  business, audience, and expectations before turning your
                  requirements into meaningful digital experiences.
                </p>
              </div>
            </div>
          </BentoCard>

          <BentoCard
            variant="dark"
            className="min-h-72 lg:min-h-0 lg:col-span-3 p-5"
          >
            <div className="flex flex-col h-full justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <h3 className="font-istok text-2xl leading-tight text-white">
                  One Shared Vision.
                </h3>
                <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-neutral-400">
                  We&apos;re a team of four developers combining diverse skills
                  to bring your ideas to life through thoughtful digital
                  solutions.
                </p>
              </div>
              <div
                className={cn(
                  "w-full max-w-62.5 rounded-xl bg-neutral-200 p-3 text-neutral-900",
                  SURFACE_SHADOW,
                )}
              >
                <p className="text-[11px] leading-relaxed">
                  Clear communication, collaborative decisions, and a shared
                  commitment to delivering what you envisioned.
                </p>
                <TeamButtons />
              </div>
            </div>
          </BentoCard>

          <BentoCard className="min-h-72 lg:min-h-0 lg:col-span-3 p-5">
            <div className="relative flex h-full flex-col justify-end">
              <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-5 opacity-40">
                <div className="w-1/2 space-y-1 text-[10px] leading-relaxed text-neutral-400">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <p key={index}>
                      Thoughtful planning, creative problem-solving, reliable
                      development, seamless experiences, and digital solutions
                      shaped around your ideas.
                    </p>
                  ))}
                </div>
              </div>
              <div className="relative">
                <h3 className="font-istok text-2xl leading-tight">
                  Ideas to Reality
                </h3>
                <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-neutral-600">
                  Whether it&apos;s a website, web application, or custom
                  digital solution, we bring together design and development to
                  transform your vision into reality.
                </p>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="min-h-72 lg:min-h-0 lg:col-span-2 p-5">
            <div className="flex flex-col h-full justify-between gap-3">
              <p className="text-[11px] leading-relaxed text-neutral-600">
                We build digital solutions with clean code, scalable
                architecture, and modern development practices, creating a
                reliable foundation that can evolve alongside your business and
                future ambitions.
              </p>
              <BentoButton
                tone="dark"
                className="w-full rounded-md border border-neutral-300 py-2 text-[11px]"
              >
                Built Around You
              </BentoButton>
              <div className="space-y-2">
                {FILES.map((file) => (
                  <div
                    key={file}
                    className={cn(
                      "flex items-center justify-between rounded-md border border-neutral-200 px-3 py-2 text-[10px]",
                      SURFACE_SHADOW,
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="size-3" strokeWidth={1.5} />
                      {file}
                    </span>
                    <Download className="size-3" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </Reveal>
      </Container>
    </section>
  );
}
