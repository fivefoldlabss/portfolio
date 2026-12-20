import Link from "next/link";
import Image from "next/image";
import Container from "./container";
import { Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="py-8">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12">
            {/* Brand Column */}
            <div className="md:col-span-6 flex flex-col items-start gap-2">
              <Link href="/" aria-label="Five Folds home">
                <Image
                  src="/fotter-logo.png"
                  alt="Five Folds"
                  width={80}
                  height={40}
                  className="h-10 w-auto"
                />
              </Link>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md leading-relaxed">
                An independent creative digital studio of five developers. We craft custom, audience-focused web experiences that feel familiar, meaningful, and memorable.
              </p>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3 flex flex-col items-start gap-3">
              <h3 className="text-sm font-bold font-istok tracking-wider text-neutral-900 dark:text-neutral-100">
                Navigation
              </h3>
              <ul className="flex flex-col gap-2.5 text-sm text-neutral-600 dark:text-neutral-400">
                <li>
                  <Link href="#process" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                    Process
                  </Link>
                </li>
                <li>
                  <Link href="#why-us" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                    Why Us
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Social Column */}
            <div className="md:col-span-3 flex flex-col items-start gap-3">
              <h3 className="text-sm font-bold font-istok tracking-wider text-neutral-900 dark:text-neutral-100">
                Connect
              </h3>
              <div className="flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                <a
                  href="mailto:fivefoldlabs@gmail.com"
                  className="flex items-center gap-2 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors group"
                >
                  <Mail className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors" />
                  <span>fivefoldlabs@gmail.com</span>
                </a>
                <a
                  href="https://x.com/fivefolds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors group"
                >
                  {/* X (Twitter) Icon */}
                  <svg aria-hidden="true" className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X (Twitter)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href="https://linkedin.com/company/fivefolds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors group"
                >
                  {/* LinkedIn Icon */}
                  <svg aria-hidden="true" className="w-4 h-4 text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-500">
            <p>© 2026 Five Folds Studio. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <span>Crafted with precision & care by five developers.</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
