"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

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
      className="rounded-xl bg-neutral-200 p-3 flex flex-col items-center gap-1.5"
      onMouseLeave={() => setHovered(null)}
    >
      {CHIPS.map((chip, index) => (
        <div
          key={chip}
          onMouseEnter={() => setHovered(index)}
          className={cn(
            "w-full max-w-[220px] cursor-pointer rounded-md px-3 py-1.5 text-center text-[10px] transition-colors duration-200",
            active === index
              ? "bg-neutral-900 text-white"
              : "bg-white text-neutral-700"
          )}
        >
          {chip}
        </div>
      ))}
    </div>
  );
}
