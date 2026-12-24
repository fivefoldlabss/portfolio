import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MOTION } from "@/lib/motion";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import Subheading from "@/components/ui/subheading";
import ProjectCard from "./project-card";
import { PROJECTS } from "./projects";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 py-12 sm:py-16">
      <Container>
        <div className="mx-auto mb-10 flex max-w-6xl flex-col items-start justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <Reveal>
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                Selected work
              </p>
              <Heading
                as="h2"
                className="text-left font-bold leading-tight tracking-tight"
              >
                Good work, built for{" "}
                <span className="text-neutral-400">the real world.</span>
              </Heading>
            </Reveal>
          </div>

          <Reveal delay={MOTION.stagger} className="max-w-sm">
            <Subheading className="text-sm">
              A closer look at the websites we design and build, shaped around
              the people and businesses they serve.
            </Subheading>
          </Reveal>
        </div>

        <Reveal
          delay={MOTION.stagger * 2}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              className={cn(
                "min-w-0",
                index === 0 && "sm:col-span-2 lg:col-span-7",
                index === 1 && "lg:col-span-5",
                index > 1 && "lg:col-span-4"
              )}
            />
          ))}
        </Reveal>

        <Reveal delay={MOTION.stagger * 3} className="mt-10 text-center">
          <Link
            href="#contact"
            className={cn(buttonVariants("secondary"), "gap-2")}
          >
            <span>Have a project in mind?</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
