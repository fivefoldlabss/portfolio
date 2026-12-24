import { Code2, PenTool, Upload } from "lucide-react";
import { SURFACE_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";

export function HandcraftedIllustration() {
  return (
    <div className="relative w-40 sm:w-44">
      <div
        className={`rounded-xl border border-neutral-200 bg-white p-4 ${SURFACE_SHADOW}`}
      >
        <svg
          viewBox="0 0 120 56"
          aria-hidden="true"
          className="w-full text-neutral-900"
        >
          <polyline
            points="6,46 34,34 60,38 86,18 114,8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="34" r="3.5" fill="currentColor" />
          <circle cx="86" cy="18" r="3.5" fill="currentColor" />
          <circle cx="114" cy="8" r="3.5" fill="currentColor" />
        </svg>
      </div>
      <span
        className={`absolute -bottom-3 right-3 flex size-9 items-center justify-center rounded-lg bg-neutral-900 text-white ${SURFACE_SHADOW_DARK}`}
      >
        <PenTool className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </span>
    </div>
  );
}

export function TypedCodeIllustration() {
  return (
    <div className="relative w-40 sm:w-44">
      <div
        className={`overflow-hidden rounded-xl border border-neutral-200 bg-white ${SURFACE_SHADOW}`}
      >
        <div className="flex items-center gap-1.5 bg-neutral-900 px-3 py-2">
          <span className="size-1.5 rounded-full bg-neutral-500" />
          <span className="size-1.5 rounded-full bg-neutral-500" />
          <span className="size-1.5 rounded-full bg-neutral-500" />
        </div>
        <div className="space-y-2 p-3">
          <div className="h-1.5 w-3/4 rounded-full bg-neutral-200" />
          <div className="h-1.5 w-1/2 rounded-full bg-neutral-800" />
          <div className="h-1.5 w-2/3 rounded-full bg-neutral-200" />
          <div className="h-1.5 w-1/3 rounded-full bg-neutral-400" />
        </div>
      </div>
      <span
        className={`absolute -bottom-3 left-3 flex size-8 items-center justify-center rounded-lg bg-neutral-900 text-white ${SURFACE_SHADOW_DARK}`}
      >
        <Code2 className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
      </span>
    </div>
  );
}

export function ThemeModeIllustration() {
  return (
    <div className="relative h-28 w-40 sm:w-44">
      <div
        className={`absolute left-0 top-0 h-24 w-28 rounded-xl border border-neutral-200 bg-white p-3 sm:w-32 ${SURFACE_SHADOW}`}
      >
        <div className="size-4 rounded bg-neutral-900" />
        <div className="mt-2.5 h-1.5 w-16 rounded-full bg-neutral-200" />
        <div className="mt-1.5 h-1.5 w-12 rounded-full bg-neutral-200" />
      </div>
      <div
        className={`absolute bottom-0 right-0 h-24 w-28 rounded-xl bg-neutral-900 p-3 sm:w-32 ${SURFACE_SHADOW_DARK}`}
      >
        <div className="size-4 rounded bg-white" />
        <div className="mt-2.5 h-1.5 w-16 rounded-full bg-neutral-700" />
        <div className="mt-1.5 h-1.5 w-12 rounded-full bg-neutral-700" />
      </div>
    </div>
  );
}

export function ResponsiveIllustration() {
  return (
    <div className="relative h-28 w-40 sm:w-44">
      <div
        className={`absolute left-0 top-0 w-32 overflow-hidden rounded-lg border border-neutral-200 bg-white sm:w-36 ${SURFACE_SHADOW}`}
      >
        <div className="flex gap-1 border-b border-neutral-100 px-2 py-1.5">
          <span className="size-1 rounded-full bg-neutral-300" />
          <span className="size-1 rounded-full bg-neutral-300" />
          <span className="size-1 rounded-full bg-neutral-300" />
        </div>
        <div className="space-y-1.5 p-2">
          <div className="h-1 w-16 rounded-full bg-neutral-200" />
          <div className="h-1 w-12 rounded-full bg-neutral-200" />
          <div className="h-1 w-14 rounded-full bg-neutral-200" />
        </div>
      </div>
      <div
        className={`absolute bottom-2 right-6 w-20 overflow-hidden rounded-lg border border-neutral-200 bg-white sm:right-8 ${SURFACE_SHADOW}`}
      >
        <div className="flex gap-1 border-b border-neutral-100 px-1.5 py-1">
          <span className="size-1 rounded-full bg-neutral-300" />
          <span className="size-1 rounded-full bg-neutral-300" />
        </div>
        <div className="space-y-1 p-1.5">
          <div className="h-1 w-10 rounded-full bg-neutral-800" />
          <div className="h-1 w-7 rounded-full bg-neutral-200" />
        </div>
      </div>
      <div
        className={`absolute bottom-0 right-0 w-10 overflow-hidden rounded-lg border border-neutral-200 bg-white ${SURFACE_SHADOW}`}
      >
        <div className="bg-neutral-900 px-1 py-1">
          <span className="block h-1 w-4 rounded-full bg-neutral-500" />
        </div>
        <div className="space-y-1 p-1.5">
          <div className="h-1 w-5 rounded-full bg-neutral-200" />
          <div className="h-1 w-4 rounded-full bg-neutral-200" />
        </div>
      </div>
    </div>
  );
}

export function SpeedIllustration() {
  return (
    <div
      className={`w-40 rounded-xl border border-neutral-200 bg-white p-4 sm:w-44 ${SURFACE_SHADOW}`}
    >
      <svg
        viewBox="0 0 100 54"
        aria-hidden="true"
        className="w-full text-neutral-900"
      >
        <path
          d="M12 48 A38 38 0 0 1 88 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <line
          x1="50"
          y1="48"
          x2="76"
          y2="24"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="50" cy="48" r="5" fill="currentColor" />
      </svg>
      <div className="mt-3 space-y-1.5">
        <div className="h-1.5 w-2/3 rounded-full bg-neutral-200" />
        <div className="h-1.5 w-1/3 rounded-full bg-neutral-200" />
      </div>
    </div>
  );
}

export function LiveIllustration() {
  return (
    <div
      className={`w-40 rounded-xl border border-neutral-200 bg-[repeating-linear-gradient(45deg,#ffffff_0,#ffffff_5px,#f5f5f5_5px,#f5f5f5_6px)] p-5 sm:w-44 ${SURFACE_SHADOW}`}
    >
      <span
        className={`flex w-fit items-center gap-2 rounded-lg bg-neutral-900 px-3 py-2.5 text-white ${SURFACE_SHADOW_DARK}`}
      >
        <Upload className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
        <span className="h-1.5 w-10 rounded-full bg-neutral-500" />
      </span>
    </div>
  );
}
