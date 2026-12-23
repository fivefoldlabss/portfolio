import React from "react";
import { cn } from "@/lib/utils";
import { SURFACE_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";

type BentoButtonTone = "light" | "dark";

interface BentoButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: BentoButtonTone;
}

export default function BentoButton({
  tone = "light",
  type = "button",
  className,
  children,
  ...props
}: BentoButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "cursor-pointer transition-all duration-200 active:translate-y-px",
        tone === "light" &&
          cn("bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white", SURFACE_SHADOW),
        tone === "dark" &&
          cn("bg-neutral-900 text-white hover:bg-white hover:text-neutral-900", SURFACE_SHADOW_DARK),
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
