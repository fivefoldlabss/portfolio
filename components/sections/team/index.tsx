import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Reveal from "@/components/ui/reveal";
import Subheading from "@/components/ui/subheading";
import { MOTION } from "@/lib/motion";
import { cn } from "@/lib/utils";
import TeamCard, { type TeamMember } from "./team-card";

const TEAM: TeamMember[] = [
  {
    name: "Rishav Raj",
    image: "/team/rishav-raj.webp",
    role: "Design Engineer",
    quote:
      "I set the visual direction and sweat the details: type, spacing, motion, and the system that keeps it all coherent as the product grows.",
    focus: ["Design Systems", "UI", "Motion"],
    variant: "dark",
    art: "flower",
  },
  {
    name: "Saumya Rai",
    image: "/team/saumya.webp",
    role: "Blockchain Developer",
    quote:
      "I work where trust has to be verifiable: smart contracts, wallet flows, and on-chain logic that stays predictable when real value moves through it.",
    focus: ["Solana", "Rust", "Web3"],
  },
  {
    name: "Shaikh Mohammed Junaid Nawaz",
    image: "/team/jjnawaz.webp",
    role: "Full Stack Engineer",
    quote:
      "I build the quiet machinery behind the site: fast data flows, dependable integrations, and structure that still makes sense a year from now.",
    focus: ["Mern Stack", "Next.js", "PostgreSQL","Typescript"],
    variant: "dark",
  },
  {
    name: "Rajat Chhabra",
    image: "/team/rajat.webp",
    role: "Product Engineer",
    quote:
      "I turn designs into fast, accessible pages: pixel-faithful interfaces, clean component structure, and the performance work that keeps everything feeling instant on any device.",
    focus: ["Next.js", "Frontend", "Performance"],
    art: "galaxy",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-12 sm:py-16 scroll-mt-16">
      <Container>
        <div className="mx-auto mb-12 flex max-w-4xl flex-col items-start text-left sm:items-center sm:text-center">
          <Reveal>
            <Heading
              as="h2"
              className="mt-3 font-bold leading-tight tracking-tight"
            >
              The people behind the work
            </Heading>
          </Reveal>
          <Reveal delay={MOTION.stagger}>
            <Subheading className="mt-4 max-w-2xl text-left sm:text-center">
              Four developers, one studio, and no layers between us. The people
              you meet are the same people who design, build, and ship your
              project.
            </Subheading>
          </Reveal>
        </div>

        <Reveal
          delay={MOTION.stagger * 2}
          className="mx-auto grid max-w-6xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TEAM.map((member, index) => (
            <TeamCard
              key={member.name}
              member={member}
              className={cn(
                index === 0 && "sm:row-span-2",
                index === TEAM.length - 1 && "sm:col-span-2"
              )}
            />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
