"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import Logo from "@/components/ui/logo";
import { buttonVariants } from "@/components/ui/button";

const fadeIn = (delay: number) =>
  ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5, ease: "easeOut", delay },
  }) as const;

const NAV_LINKS = [
  { href: "#process", label: "Process" },
  { href: "#why-us", label: "Why Us" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
] as const;

function handleSectionClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (!href.startsWith("#")) return;

  const target = document.getElementById(href.slice(1));
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth" });

  if (window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }
}

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <motion.div
          {...fadeIn(0)}
          className="flex items-center w-sm"
        >
          <Logo />
        </motion.div>

        <motion.nav
          {...fadeIn(0.1)}
          className="hidden md:flex items-center gap-8 text-xs font-medium text-neutral-600"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={(event) => handleSectionClick(event, href)}
              className="hover:text-neutral-900 transition-colors"
            >
              {label}
            </Link>
          ))}
        </motion.nav>

        <motion.div
          {...fadeIn(0.2)}
          className="flex items-center justify-end gap-4 w-sm"
        >
          <Link
            href="#contact"
            onClick={(event) => handleSectionClick(event, "#contact")}
            className={buttonVariants("primary")}
          >
            Contact Us
          </Link>
        </motion.div>
      </motion.div>
    </header>
  );
}
