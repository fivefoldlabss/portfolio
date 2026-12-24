import { MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";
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
        <div className="mx-auto mb-10 flex max-w-6xl flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <Reveal className="max-w-xl">
            <Heading
              as="h2"
              className="text-left font-bold leading-tight tracking-tight"
            >
              Good work, built for{" "}
              <span className="whitespace-nowrap text-neutral-400">
                the real world.
              </span>
            </Heading>
          </Reveal>

          <Reveal delay={MOTION.stagger} className="max-w-sm lg:pb-1">
            <Subheading className="text-sm">
              A closer look at the websites we design and build, shaped around
              the people and businesses they serve.
            </Subheading>
          </Reveal>
        </div>

        <Reveal
          delay={MOTION.stagger * 2}
          className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.name}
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
      </Container>
    </section>
  );
}
