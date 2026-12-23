"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SURFACE_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";

const CHIPS = [
  "Custom Typography",
  "Responsive Layout",
  "Tailwind v4",
  "Design Tokens",
  "Dark Mode",
] as const;

const DEFAULT_ACTIVE = 2;

export default function ChipList() {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? DEFAULT_ACTIVE;

  return (
    <div
      className={cn(
        "rounded-xl bg-neutral-200 p-3 flex flex-col items-center gap-1.5",
        SURFACE_SHADOW
      )}
      onMouseLeave={() => setHovered(null)}
    >
      {CHIPS.map((chip, index) => (
        <div
          key={chip}
          onMouseEnter={() => setHovered(index)}
          className={cn(
            "w-full max-w-[220px] cursor-pointer rounded-md px-3 py-1.5 text-center text-[10px] transition-all duration-200",
            active === index
              ? cn("bg-neutral-900 text-white", SURFACE_SHADOW_DARK)
              : cn("bg-white text-neutral-700", SURFACE_SHADOW)
          )}
        >
          {chip}
        </div>
      ))}
    </div>
  );
}
