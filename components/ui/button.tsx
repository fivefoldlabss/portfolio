import { cn } from "@/lib/utils";
import { SURFACE_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";
import React from "react";

type ButtonVariant = "primary" | "secondary";

export function buttonVariants(variant: ButtonVariant = "primary") {
  return cn(
    "inline-flex items-center justify-center px-2 py-1 rounded-md text-xs transition-all duration-300 cursor-pointer",
    variant === "primary" &&
      cn("bg-black text-white hover:opacity-90 active:translate-y-px", SURFACE_SHADOW_DARK),
    variant === "secondary" &&
      cn("text-neutral-900 hover:bg-neutral-100 active:translate-y-px", SURFACE_SHADOW)
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants(variant), className)}
      {...props}
    >
      {children}
    </button>
  );
}
