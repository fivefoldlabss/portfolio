import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "./projects";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const imageAspectClasses = {
  "16/9": "aspect-[16/9]",
  "16/10": "aspect-[16/10]",
};

export default function ProjectCard({
  project,
  className,
}: ProjectCardProps) {
  const content = (
    <>
      <div
        className={`relative overflow-hidden rounded-xl bg-neutral-100 ${
          imageAspectClasses[project.imageAspectRatio ?? "16/10"]
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.name} website preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-neutral-900/30 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
          {project.number}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">
            {project.category}
          </p>
          <h3 className="mt-1 font-istok text-lg font-bold tracking-tight text-neutral-900 sm:text-xl">
            {project.name}
          </h3>
        </div>

        <span
          className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-4" strokeWidth={1.75} />
        </span>
      </div>

      <span className="mt-4 inline-flex text-[10px] font-medium text-neutral-500">
        Visit website
      </span>
    </>
  );

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${className ?? ""}`}
    >
      {content}
    </a>
  );
}
