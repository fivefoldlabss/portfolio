import { cn } from "@/lib/utils";
import { CARD_SHADOW, CARD_SHADOW_DARK } from "@/lib/shadows";
import React from "react";

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  variant?: "light" | "dark";
}

export default function BentoCard({
  title,
  description,
  variant = "light",
  className,
  children,
  ...props
}: BentoCardProps) {
  const dark = variant === "dark";

  return (
    <div
      className={cn(
        "rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden border",
        dark
          ? cn("bg-neutral-900 text-neutral-100 border-neutral-800 hover:border-neutral-700", CARD_SHADOW_DARK)
          : cn("bg-neutral-100 text-neutral-900 border-neutral-200 hover:border-neutral-300", CARD_SHADOW),
        className
      )}
      {...props}
    >
      {children || (
        <div className="flex flex-col h-full justify-between">
          <div>
            {title && (
              <h3
                className={cn(
                  "font-istok text-xl sm:text-2xl leading-tight mb-2 tracking-tight",
                  dark ? "text-white" : "text-neutral-900"
                )}
              >
                {title}
              </h3>
            )}
            {description && (
              <p
                className={cn(
                  "text-xs sm:text-sm leading-relaxed max-w-lg",
                  dark ? "text-neutral-400" : "text-neutral-600"
                )}
              >
                {description}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
