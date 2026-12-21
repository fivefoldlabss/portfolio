"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const base =
  "w-full cursor-pointer rounded-md py-1.5 text-[10px] transition-colors duration-200";

const lightTone = "border border-neutral-300 bg-white text-neutral-900";
const darkTone = "border border-transparent bg-neutral-900 text-white";

export default function TeamButtons() {
  const [hovered, setHovered] = useState<"meet" | "start" | null>(null);
  const active = hovered ?? "start";

  return (
    <div
      className="mt-2 flex w-full flex-col gap-1.5"
      onMouseLeave={() => setHovered(null)}
    >
      <button
        type="button"
        onMouseEnter={() => setHovered("meet")}
        className={cn(base, active === "meet" ? darkTone : lightTone)}
      >
        Meet the team
      </button>
      <button
        type="button"
        onMouseEnter={() => setHovered("start")}
        className={cn(base, active === "start" ? darkTone : lightTone)}
      >
        Start a project
      </button>
    </div>
  );
}
