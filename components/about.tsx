import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";
import Card from "./card";
import { Users, Globe } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 sm:py-28 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
            <Container>
                <div className="text-left sm:text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 block">
                        Who We Are & What We Offer
                    </span>
                    <Heading as="h2" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                        An Independent Creative Digital Studio
                    </Heading>
                    <Subheading className="mx-auto text-left sm:text-center">
                        We are a tight-knit team of five developers building custom, audience-focused websites that feel familiar, meaningful, and memorable.
                    </Subheading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    <Card
                        icon={<Users className="w-6 h-6" />}
                        title="Five Developers, One Vision"
                        description="We are an independent creative digital studio. We build websites that bring brands and people closer, drawing deeply on the cultures, stories, and traditions behind each unique business."
                    />

                    <Card
                        icon={<Globe className="w-6 h-6" />}
                        title="Custom, Meaningful Web Experiences"
                        description="We craft custom, audience-focused websites that feel familiar, meaningful, and memorable. Every project is approached with warmth, curiosity, and uncompromising craft."
                    />
                </div>
            </Container>
        </section>
    )
}
