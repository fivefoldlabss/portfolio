"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SURFACE_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";

export interface FeatureItem {
  title: string;
  description: string[];
}

interface FeatureAccordionProps {
  items: FeatureItem[];
  defaultOpen?: number | null;
}

// Hover intent: wait briefly before opening so a quick pointer pass does not
// trigger a chain of open/close animations.
const HOVER_INTENT_MS = 100;

// One timeline for every state change, so the closing and opening panels
// animate together instead of fighting each other.
const TIMELINE = "duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function FeatureAccordion({
  items,
  defaultOpen = null,
}: FeatureAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const pendingIndex = useRef<number | null>(null);
  const pendingTimer = useRef<number | null>(null);
  const baseId = useId();

  const cancelPending = () => {
    if (pendingTimer.current !== null) {
      window.clearTimeout(pendingTimer.current);
      pendingTimer.current = null;
    }
    pendingIndex.current = null;
  };

  const openItem = (index: number) => {
    cancelPending();
    setOpenIndex(index);
  };

  const scheduleOpen = (index: number) => {
    if (openIndex === index || pendingIndex.current === index) return;

    cancelPending();
    pendingIndex.current = index;
    pendingTimer.current = window.setTimeout(() => {
      pendingIndex.current = null;
      pendingTimer.current = null;
      setOpenIndex(index);
    }, HOVER_INTENT_MS);
  };

  // Clear a queued open on unmount.
  useEffect(() => {
    return () => {
      if (pendingTimer.current !== null) {
        window.clearTimeout(pendingTimer.current);
      }
    };
  }, []);

  return (
    <div
      className="flex flex-col gap-1.5 lg:h-full lg:justify-between"
      onMouseLeave={cancelPending}
    >
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={item.title}
            onMouseEnter={() => scheduleOpen(index)}
            onMouseLeave={cancelPending}
            className={cn(
              "overflow-hidden border transition-[background-color,border-color,border-radius] motion-reduce:transition-none",
              TIMELINE,
              open
                ? cn("rounded-xl border-neutral-300 bg-white", SURFACE_SHADOW)
                : cn(
                    "rounded-2xl border-neutral-200 bg-neutral-200/70",
                    SURFACE_SHADOW
                  )
            )}
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onFocus={() => openItem(index)}
              onBlur={cancelPending}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900/20 sm:px-5 sm:py-3",
                TIMELINE,
                open ? "hover:bg-neutral-50" : "hover:bg-neutral-200"
              )}
            >
              <span className="w-4 shrink-0 text-[10px] tabular-nums text-neutral-500">
                {index + 1}
              </span>
              <span className="flex-1 text-xs font-medium tracking-tight text-neutral-900 sm:text-sm">
                {item.title}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors motion-reduce:transition-none",
                  TIMELINE,
                  open
                    ? cn(
                        "border border-neutral-300 bg-white text-neutral-700",
                        SURFACE_SHADOW
                      )
                    : cn("bg-neutral-900 text-white", SURFACE_SHADOW_DARK)
                )}
              >
                {open ? (
                  <X className="size-3.5" strokeWidth={1.75} />
                ) : (
                  <Plus className="size-3.5" strokeWidth={1.75} />
                )}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={cn(
                // Animate the grid row, never height: auto. Opacity rides the
                // same timeline so opening and closing stay in sync.
                "grid overflow-hidden transition-[grid-template-rows,opacity] motion-reduce:transition-none",
                TIMELINE,
                open
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="min-h-36 space-y-2 px-4 pb-4 pl-11 pr-10 text-[11px] leading-relaxed text-neutral-600 sm:px-5 sm:pb-5 sm:pl-12 sm:pr-14 sm:text-xs">
                  {item.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
