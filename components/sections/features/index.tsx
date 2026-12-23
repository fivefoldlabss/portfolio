import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MOTION } from "@/lib/motion";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import FeatureAccordion, { type FeatureItem } from "./feature-accordion";

const FEATURES: FeatureItem[] = [
  {
    title: "Fast, modern web experiences",
    description: [
      "Every site is built on the Next.js App Router with Turbopack, so pages load quickly and transitions stay smooth on any device. Performance budgets, optimized images, and clean markup keep your Core Web Vitals healthy from day one. We keep an eye on the real-world numbers after launch too: lazy loading, responsive assets, and minimal client-side JavaScript so the experience stays fast as your content grows.",
    ],
  },
  {
    title: "A design system that scales",
    description: [
      "Typography, spacing, color, and motion come from a shared token system, so every screen feels like the same product. Reusable components make new pages fast to ship and easy to maintain as your business grows. Accessible primitives, consistent states, and responsive patterns mean each new section inherits the same quality instead of reinventing it.",
    ],
  },
  {
    title: "Tailored to your brand",
    description: [
      "No templates and no stock layouts. Strategy, copy, and visual craft are shaped around your audience and the story you need to tell. We start with your positioning, then carry it through the page structure, tone, typography, and imagery so the result feels unmistakably yours. The goal is a site that does more than look custom: it explains what you do clearly and gives people a reason to remember it.",
    ],
  },
  {
    title: "Production-grade engineering",
    description: [
      "Type-safe code, modular components, and accessible interactions keep the experience dependable for every visitor. Semantic markup, keyboard support, and clear data flows make the site usable for everyone, not just the happy path. You get a codebase your team can confidently extend long after launch, with readable structure and documented decisions.",
    ],
  },
  {
    title: "Clear collaboration, start to finish",
    description: [
      "You work directly with the five developers doing the work: no account layers, no hand-offs, and no surprises. Regular check-ins and honest timelines keep the project moving from first sketch to launch. Shared milestones and async updates mean you always know what is shipping, what is next, and why each decision was made.",
    ],
  },
];

export default function Features() {
  return (
    <section id="features" className="py-12 sm:py-16 scroll-mt-16">
      <Container>
        <div className="mx-auto max-w-6xl py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
            <Reveal className="lg:col-start-1 lg:row-start-1">
              <Heading
                as="h2"
                className="max-w-sm text-left font-bold leading-tight tracking-tight"
              >
                Features &amp; Benefits
              </Heading>
            </Reveal>

            <Reveal
              delay={MOTION.stagger}
              className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[30rem]"
            >
              <FeatureAccordion items={FEATURES} defaultOpen={1} />
            </Reveal>

            <Reveal
              delay={MOTION.stagger * 2}
              className="lg:col-start-1 lg:row-start-2 lg:self-end"
            >
              <p className="text-[11px] text-neutral-500">
                Have a project in mind?
              </p>
              <Link
                href="#contact"
                className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-neutral-900 underline underline-offset-2 transition-colors hover:text-neutral-600"
              >
                Contact Us
                <ArrowRight
                  className="size-3"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
