"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SURFACE_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";

const BASE =
  "w-full cursor-pointer rounded-md py-1.5 text-[10px] transition-all duration-200 active:translate-y-px";
const LIGHT = cn("border border-neutral-300 bg-white text-neutral-900", SURFACE_SHADOW);
const DARK = cn("border border-transparent bg-neutral-900 text-white", SURFACE_SHADOW_DARK);

type TeamButtonKey = "meet" | "start";

export default function TeamButtons() {
  const [hovered, setHovered] = useState<TeamButtonKey | null>(null);
  const active = hovered ?? "start";

  return (
    <div
      className="mt-2 flex w-full flex-col gap-1.5"
      onMouseLeave={() => setHovered(null)}
    >
      <button
        type="button"
        onMouseEnter={() => setHovered("meet")}
        className={cn(BASE, active === "meet" ? DARK : LIGHT)}
      >
        Meet the team
      </button>
      <button
        type="button"
        onMouseEnter={() => setHovered("start")}
        className={cn(BASE, active === "start" ? DARK : LIGHT)}
      >
        Start a project
      </button>
    </div>
  );
}
