import type { SVGProps } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { CARD_SHADOW, SURFACE_SHADOW_DARK } from "@/lib/shadows";
import { MOTION } from "@/lib/motion";
import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import Subheading from "@/components/ui/subheading";
import ContactForm from "./contact-form";

const CONTACT_EMAIL = "fivefoldlabs@gmail.com";

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const CONTACT_CHANNELS = [
  {
    icon: XIcon,
    title: "X (Twitter)",
    description: "Follow along and say hello",
    href: "https://x.com/fivefolds",
    ariaLabel: "Follow Five Folds on X",
    external: true,
  },
  {
    icon: Mail,
    title: "Email",
    description: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    ariaLabel: "Email Five Folds",
    external: false,
  },
] as const;

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-16">
      <Container>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-16">
          <div className="self-start">
            <Reveal>
              <Heading
                as="h2"
                className="mt-3 max-w-sm text-3xl sm:text-4xl lg:text-5xl leading-tight"
              >
                Let&apos;s build your plan together!
              </Heading>
            </Reveal>
            <Reveal delay={MOTION.stagger}>
              <Subheading className="mt-4 max-w-sm text-sm sm:text-base">
                Have a question about your website, our process, or which package
                fits you best? Reach out – we&apos;ll help you find your next step
                forward.
              </Subheading>
            </Reveal>

            <div className="mt-8 flex flex-col gap-3">
              {CONTACT_CHANNELS.map(
                ({ icon: Icon, title, description, href, ariaLabel, external }, index) => (
                  <Reveal key={title} delay={MOTION.stagger * (index + 2)}>
                    <a
                      href={href}
                      aria-label={ariaLabel}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className={cn(
                        "group flex min-h-36 flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-100 p-5 transition-all duration-300 hover:border-neutral-300",
                        CARD_SHADOW
                      )}
                    >
                      <Icon
                        className="size-5 text-neutral-700"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <h3 className="font-istok text-base sm:text-lg font-bold leading-tight text-neutral-900">
                            {title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                            {description}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                            SURFACE_SHADOW_DARK
                          )}
                          aria-hidden="true"
                        >
                          <ArrowUpRight className="size-4" strokeWidth={1.75} />
                        </span>
                      </div>
                    </a>
                  </Reveal>
                )
              )}
            </div>
          </div>

          <Reveal
            delay={MOTION.stagger * 2}
            className={cn(
              "rounded-2xl border border-neutral-200 bg-neutral-100 p-5 sm:p-6",
              CARD_SHADOW
            )}
          >
            <h3 className="font-istok text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
              Send a Message
            </h3>
            <div className="mt-5">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
