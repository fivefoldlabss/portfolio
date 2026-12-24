import { MOTION } from "@/lib/motion";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import BenefitCard from "./benefit-card";
import {
  HandcraftedIllustration,
  LiveIllustration,
  ResponsiveIllustration,
  SpeedIllustration,
  ThemeModeIllustration,
  TypedCodeIllustration,
} from "./illustrations";

const BENEFITS = [
  {
    illustration: <HandcraftedIllustration />,
    title: "Handcrafted design",
    description: "Every pixel considered. No generic, AI-looking layouts.",
  },
  {
    illustration: <TypedCodeIllustration />,
    title: "Clean, typed code",
    description:
      "Next.js, TypeScript and Tailwind. Readable and easy to extend.",
  },
  {
    illustration: <ThemeModeIllustration />,
    title: "Light & dark mode",
    description:
      "Both themes designed side by side from the very first sketch.",
  },
  {
    illustration: <ResponsiveIllustration />,
    title: "Responsive by default",
    description:
      "Tuned for every breakpoint, from small phones to wide screens.",
  },
  {
    illustration: <SpeedIllustration />,
    title: "Fast by default",
    description:
      "Server components, optimised fonts and great Lighthouse scores.",
  },
  {
    illustration: <LiveIllustration />,
    title: "Live in minutes",
    description:
      "Clean structure your AI editor understands. Make it yours, deploy to Vercel, done.",
  },
] as const;

export default function Benefits() {
  return (
    <section id="benefits" className="py-12 sm:py-16 scroll-mt-16">
      <Container>
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <Heading
              as="h2"
              className="mt-3 max-w-xl font-bold leading-tight tracking-tight"
            >
              Launch in minutes, not weeks. Quality intact
            </Heading>
          </Reveal>

          <Reveal
            delay={MOTION.stagger}
            className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-16"
          >
            {BENEFITS.map((benefit) => (
              <BenefitCard
                key={benefit.title}
                illustration={benefit.illustration}
                title={benefit.title}
                description={benefit.description}
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
