import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BenefitCardProps {
  illustration: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export default function BenefitCard({
  illustration,
  title,
  description,
  className,
}: BenefitCardProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex h-32 items-center sm:h-36">{illustration}</div>
      <h3 className="mt-5 font-istok text-lg font-bold leading-tight tracking-tight text-neutral-900 sm:text-xl">
        {title}
      </h3>
      <p className="mt-2 max-w-[30ch] text-sm leading-relaxed text-neutral-600">
        {description}
      </p>
    </div>
  );
}
