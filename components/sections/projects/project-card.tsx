import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "./projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.name} website`}
      className={cn("group flex flex-col", className)}
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-neutral-200 ring-1 ring-neutral-900/5">
        <Image
          src={project.image}
          alt={`${project.name} website preview`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
          className="object-cover object-top"
        />
      </div>

      <div className="flex items-start justify-between gap-4 pt-4">
        <div className="min-w-0">
          <h3 className="font-istok text-lg font-bold leading-tight tracking-tight text-neutral-900 sm:text-xl">
            {project.name}
          </h3>
        </div>

        <span
          aria-hidden="true"
          className="flex size-7 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-neutral-600 transition-colors duration-300 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white"
        >
          <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
        </span>
      </div>
    </a>
  );
}
