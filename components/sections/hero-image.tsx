"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
import { CARD_SHADOW } from "@/lib/shadows";

export default function HeroImage() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 400], [1, 0.95]);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      style={
        prefersReducedMotion
          ? undefined
          : { scale, transformOrigin: "top center" }
      }
      className={cn(
        "mt-12 sm:mt-16 md:mt-20 rounded-2xl overflow-hidden border-2 border-neutral-300 bg-neutral-100 aspect-video relative cursor-pointer",
        CARD_SHADOW
      )}
    >
      <Image
        src="/hero-image.webp"
        alt="Five Folds Studio Showcase"
        fill
        sizes="(max-width: 1280px) 100vw, 1216px"
        className="object-cover"
        preload
      />
    </motion.div>
  );
}
