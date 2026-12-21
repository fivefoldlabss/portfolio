"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const chips = [
  "Custom Typography",
  "Responsive Layout",
  "Tailwind v4",
  "Design Tokens",
  "Dark Mode",
];

const DEFAULT_ACTIVE = 2;

export default function ChipList() {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? DEFAULT_ACTIVE;

  return (
    <div
      className="rounded-xl bg-neutral-200 p-3 flex flex-col items-center gap-1.5"
      onMouseLeave={() => setHovered(null)}
    >
      {chips.map((chip, i) => (
        <div
          key={chip}
          onMouseEnter={() => setHovered(i)}
          className={cn(
            "w-full max-w-[220px] cursor-pointer rounded-md px-3 py-1.5 text-center text-[10px] transition-colors duration-200",
            active === i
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
