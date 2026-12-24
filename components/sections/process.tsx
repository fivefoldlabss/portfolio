import { MOTION } from "@/lib/motion";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import Subheading from "@/components/ui/subheading";

const STEPS = [
  {
    number: "01.",
    title: "Understanding Your Business & Goals",
    description:
      "We start by understanding your business, target audience, brand identity, and objectives to create a digital solution aligned with your goals.",
  },
  {
    number: "02.",
    title: "Strategy & UI/UX Design",
    description:
      "We combine thoughtful digital strategy with intuitive UI/UX design to create visually engaging, user-friendly website experiences tailored to your audience.",
  },
  {
    number: "03.",
    title: "Website Design & Development",
    description:
      "Our team transforms approved designs into high-performing websites using modern web technologies, responsive layouts, and smooth interactions.",
  },
  {
    number: "04.",
    title: "Launch, Optimization & Support",
    description:
      "We thoroughly test your website for performance, responsiveness, functionality, and search engine readiness before launch, with ongoing support to help your digital presence grow.",
  },
] as const;

export default function Process() {
  return (
    <section id="process" className="py-12 sm:py-16 scroll-mt-16">
      <Container>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-10 lg:gap-16">
          <div className="self-start lg:sticky lg:top-28">
            <Reveal>
              <Heading
                as="h1"
                className="max-w-md text-4xl sm:text-4xl lg:text-4xl font-bold leading-tight tracking-tight"
              >
                From concept to{" "}
                <span className="text-neutral-400">launch,</span> every step
                matters
              </Heading>
            </Reveal>
            <Reveal delay={MOTION.stagger}>
              <Subheading className="mt-4 max-w-sm">
                A simple, transparent path from your first idea to a website you
                can confidently call your own.
              </Subheading>
            </Reveal>
          </div>

          <div>
            {STEPS.map((step, index) => (
              <Reveal key={step.number} delay={MOTION.stagger * index}>
                <div
                  className={`grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_1fr] gap-3 sm:gap-6 border-b border-neutral-200 ${
                    index === 0 ? "pb-6 sm:pb-8" : "py-6 sm:py-8"
                  }`}
                >
                  <span className="font-istok text-xl sm:text-2xl font-bold text-neutral-900">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-istok text-lg sm:text-xl font-bold leading-tight tracking-tight text-neutral-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-neutral-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
