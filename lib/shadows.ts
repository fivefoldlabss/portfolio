// Shared elevation tokens so cards and the elements inside them stay consistent.
// Tailwind scans this file, so the arbitrary shadow classes are generated.

/** Raised card on a light surface: contact shadow + ambient glow + inset depth. */
export const CARD_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-16px_rgba(0,0,0,0.18),inset_0_3px_6px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.05),0_20px_40px_-18px_rgba(0,0,0,0.25),inset_0_3px_7px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,1)]";

/** Raised card on a dark surface. */
export const CARD_SHADOW_DARK =
  "shadow-[0_1px_2px_rgba(0,0,0,0.4),0_16px_32px_-16px_rgba(0,0,0,0.55),inset_0_3px_6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_24px_48px_-20px_rgba(0,0,0,0.65),inset_0_3px_7px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)]";

/** Elements nested inside a light card: tags, chips, buttons, tiles. */
export const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.06),inset_0_2px_4px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]";

/** Elements nested inside a dark card. */
export const SURFACE_SHADOW_DARK =
  "shadow-[0_1px_2px_rgba(0,0,0,0.35),inset_0_2px_4px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]";
