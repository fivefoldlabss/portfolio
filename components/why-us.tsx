import { Download, FileText, Layers, Palette, Search } from "lucide-react";
import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";
import BentoCard from "./bento-card";

const chips = ["Custom Typography", "Responsive Layout", "Tailwind v4", "Design Tokens", "Dark Mode"];

const tiles = [
    { icon: FileText, label: "Brand Narrative" },
    { icon: Search, label: "Audience Insight" },
    { icon: Layers, label: "Design Layers" },
    { icon: Palette, label: "Visual Craft" },
];

const files = ["TypeScript", "Modular Components", "Performance Budget"];

export default function WhyUs() {
    return (
        <section id="why-us" className="py-12 sm:py-16">
            <Container>
                <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center mb-16">
                    <Heading as="h2" className="font-bold leading-tight tracking-tight">
                        Built Differently. Crafted Carefully.
                    </Heading>
                    <Subheading className="text-left sm:text-center max-w-3xl">
                        An uncompromising approach to digital craftsmanship, speed, and meaningful brand storytelling.
                    </Subheading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 lg:grid-rows-[repeat(2,minmax(260px,auto))] gap-3 max-w-6xl mx-auto">
                    {/* Tall dark card */}
                    <BentoCard variant="dark" className="min-h-96 md:min-h-125 lg:min-h-0 lg:col-span-2 lg:row-span-2 p-5">
                        <div className="flex flex-col h-full justify-between gap-6">
                            <div className="rounded-xl bg-neutral-200 p-3 flex flex-col items-center gap-1.5">
                                {chips.map((chip, i) => (
                                    <div
                                        key={chip}
                                        className={`w-full max-w-[220px] rounded-md px-3 py-1.5 text-center text-[10px] ${i === 2 ? "bg-neutral-900 text-white" : "bg-white text-neutral-700"}`}
                                    >
                                        {chip}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h3 className="font-istok text-2xl leading-tight text-white">
                                    Lightning Fast<br />Performance
                                </h3>
                                <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                                    Optimized with Next.js App Router and Turbopack for instant page transitions and superior core web vitals.
                                </p>
                                <button className="mt-4 rounded-full bg-white px-4 py-2 text-[11px] font-medium text-neutral-900">
                                    Learn more
                                </button>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Top middle card */}
                    <BentoCard className="min-h-72 lg:min-h-0 lg:col-span-2 p-5">
                        <div className="flex flex-col h-full justify-between gap-3">
                            <div className="grid grid-cols-2 gap-1.5">
                                {tiles.map(({ icon: Icon, label }) => (
                                    <div
                                        key={label}
                                        className="rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white/70 dark:bg-neutral-900/70 p-2 flex flex-col gap-2 text-[10px]"
                                    >
                                        <Icon className="size-3.5 text-neutral-500" strokeWidth={1.5} />
                                        <span className="leading-tight">{label}</span>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <h3 className="font-istok text-base leading-tight">
                                    Uncompromising Craft &amp; Story
                                </h3>
                                <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                                    We translate your core values into immersive, audience-focused digital experiences that leave a lasting impression.
                                </p>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Top right dark card */}
                    <BentoCard variant="dark" className="min-h-72 lg:min-h-0 lg:col-span-3 p-5">
                        <div className="flex flex-col h-full justify-between gap-5 lg:flex-row lg:items-end">
                            <div>
                                <h3 className="font-istok text-2xl leading-tight text-white">
                                    Five Senior<br />Developers
                                </h3>
                                <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-neutral-400">
                                    You work directly with a tight-knit team of five elite creators and engineers dedicated to your success.
                                </p>
                            </div>
                            <div className="w-full max-w-[250px] rounded-xl bg-neutral-200 p-3 text-neutral-900">
                                <p className="text-[11px] leading-relaxed">
                                    No significant deviations from the plan. Every detail is approved before we ship.
                                </p>
                                <button className="mt-2 w-full rounded-md border border-neutral-300 bg-white py-1.5 text-[10px]">
                                    Meet the team
                                </button>
                                <button className="mt-1.5 w-full rounded-md bg-neutral-900 py-1.5 text-[10px] text-white">
                                    Start a project
                                </button>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Bottom middle card */}
                    <BentoCard className="min-h-72 lg:min-h-0 lg:col-span-3 p-5">
                        <div className="relative flex h-full flex-col justify-end">
                            <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-5 opacity-40">
                                <div className="w-1/2 space-y-1 text-[10px] leading-relaxed text-neutral-400 dark:text-neutral-600">
                                    {Array.from({ length: 6 }).map((_, i) => (
                                        <p key={i}>
                                            Effortless hand-off, precise typography, harmonious palettes, seamless light and dark modes, and a system built to scale.
                                        </p>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <h3 className="font-istok text-2xl leading-tight">
                                    Impeccable<br />Design System
                                </h3>
                                <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                                    Custom-tailored typography, harmonious color palettes, and seamless light/dark mode support built natively with Tailwind CSS v4.
                                </p>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Bottom right card */}
                    <BentoCard className="min-h-72 lg:min-h-0 lg:col-span-2 p-5">
                        <div className="flex flex-col h-full justify-between gap-3">
                            <p className="text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                                Production-grade code architecture, robust type safety with TypeScript, and maintainable modular components designed to grow effortlessly with your business.
                            </p>
                            <button className="w-full rounded-md bg-neutral-900 py-2 text-[11px] text-white dark:bg-white dark:text-neutral-900">
                                Built to endure
                            </button>
                            <div className="space-y-2">
                                {files.map((file) => (
                                    <div
                                        key={file}
                                        className="flex items-center justify-between rounded-md border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-[10px]"
                                    >
                                        <span className="flex items-center gap-2">
                                            <FileText className="size-3" strokeWidth={1.5} />
                                            {file}
                                        </span>
                                        <Download className="size-3" strokeWidth={1.5} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </BentoCard>
                </div>
            </Container>
        </section>
    )
}
