import Image from "next/image";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import AsciiFlower from "./ascii-flower";
import AsciiGalaxy from "./ascii-galaxy";

export interface TeamMember {
  name: string;
  image: string;
  role: string;
  quote?: string;
  focus: string[];
  variant?: "light" | "dark";
  art?: "flower" | "galaxy";
}

interface TeamCardProps {
  member: TeamMember;
  className?: string;
}

function Avatar({ image, dark }: { image: string; dark: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative size-9 shrink-0 overflow-hidden rounded-full ring-1",
        dark ? "ring-neutral-700" : "ring-neutral-200"
      )}
    >
      <Image src={image} alt="" fill sizes="36px" className="object-cover" />
    </span>
  );
}

function Tags({ focus, dark }: { focus: string[]; dark: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {focus.map((item) => (
        <li
          key={item}
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] ring-1",
            dark
              ? "bg-neutral-800 text-neutral-300 ring-neutral-700"
              : "bg-white text-neutral-600 ring-neutral-200"
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function TeamCard({ member, className }: TeamCardProps) {
  const { name, image, role, quote, focus, variant = "light", art } = member;
  const dark = variant === "dark";

  const cardClass = cn(
    "rounded-2xl border p-5 flex flex-col gap-4 transition-all duration-300 hover:shadow-xl",
    dark
      ? "border-neutral-800 bg-neutral-900 text-neutral-100 hover:border-neutral-700"
      : "border-neutral-200 bg-neutral-100 text-neutral-900 hover:border-neutral-300",
    className
  );

  if (art === "galaxy") {
    return (
      <article className={cn(cardClass, "sm:flex-row sm:items-center sm:gap-6")}>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar image={image} dark={dark} />
              <div>
                <h3
                  className={cn(
                    "font-istok text-base font-bold leading-tight tracking-tight",
                    dark ? "text-white" : "text-neutral-900"
                  )}
                >
                  {name}
                </h3>
                <p className="mt-1 text-[11px] text-neutral-500">{role}</p>
              </div>
            </div>
            <Quote
              aria-hidden="true"
              strokeWidth={1.5}
              className={cn(
                "size-5 shrink-0",
                dark ? "text-neutral-700" : "text-neutral-300"
              )}
            />
          </div>
          {quote && (
            <p
              className={cn(
                "truncate text-xs leading-relaxed",
                dark ? "text-neutral-400" : "text-neutral-600"
              )}
            >
              {quote}
            </p>
          )}
          <Tags focus={focus} dark={dark} />
        </div>
        <div className="w-full shrink-0 overflow-hidden sm:w-[42%]">
          <AsciiGalaxy />
        </div>
      </article>
    );
  }

  return (
    <article className={cardClass}>
      <div className="flex items-start justify-between gap-4">
        <Avatar image={image} dark={dark} />
        <Quote
          aria-hidden="true"
          strokeWidth={1.5}
          className={cn(
            "size-5 shrink-0",
            dark ? "text-neutral-700" : "text-neutral-300"
          )}
        />
      </div>

      <div>
        <h3
          className={cn(
            "font-istok text-base font-bold leading-tight tracking-tight",
            dark ? "text-white" : "text-neutral-900"
          )}
        >
          {name}
        </h3>
        <p className="mt-1 text-[11px] text-neutral-500">{role}</p>
      </div>

      {quote && (
        <p
          className={cn(
            "text-xs leading-relaxed",
            dark ? "text-neutral-400" : "text-neutral-600"
          )}
        >
          {quote}
        </p>
      )}

      {art === "flower" && (
        <div className="flex flex-1 items-center justify-center overflow-hidden">
          <AsciiFlower />
        </div>
      )}

      <div className="mt-auto">
        <Tags focus={focus} dark={dark} />
      </div>
    </article>
  );
}
