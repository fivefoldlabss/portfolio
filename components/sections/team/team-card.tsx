import Image from "next/image";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CARD_SHADOW,
  CARD_SHADOW_DARK,
  SURFACE_SHADOW,
  SURFACE_SHADOW_DARK,
} from "@/lib/shadows";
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
            "rounded-full px-2 py-0.5 text-[10px]",
            dark
              ? cn("bg-neutral-800 text-neutral-300", SURFACE_SHADOW_DARK)
              : cn("bg-white text-neutral-600", SURFACE_SHADOW)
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
    "rounded-2xl border p-5 flex flex-col gap-4 transition-all duration-300",
    dark
      ? cn("border-neutral-800 bg-neutral-900 text-neutral-100 hover:border-neutral-700", CARD_SHADOW_DARK)
      : cn("border-neutral-200 bg-neutral-100 text-neutral-900 hover:border-neutral-300", CARD_SHADOW),
    className
  );

  if (art === "galaxy") {
    return (
      <article className={cn(cardClass, "sm:flex-row sm:items-stretch sm:gap-6")}>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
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
          {quote && (
            <p
              className={cn(
                "max-w-[90%] text-xs leading-relaxed",
                dark ? "text-neutral-400" : "text-neutral-600"
              )}
            >
              {quote}
            </p>
          )}
          <Tags focus={focus} dark={dark} />
        </div>
        <div className="flex w-full shrink-0 items-center overflow-hidden sm:w-[42%]">
          <AsciiGalaxy />
        </div>
        <Quote
          aria-hidden="true"
          strokeWidth={1.5}
          className={cn(
            "order-first ml-auto size-5 shrink-0 sm:order-none sm:ml-0 sm:self-start",
            dark ? "text-neutral-700" : "text-neutral-300"
          )}
        />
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
