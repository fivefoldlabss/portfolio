'use client';

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Button from "./button";
import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 400], [1, 0.95]);

    return (
        <div className="relative overflow-hidden">
            {/* Background Image Logic */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Image
                    src="/hero-background.png"
                    alt="Studio background"
                    fill
                    priority
                    className="object-cover object-center opacity-45 dark:opacity-10"
                />
                <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
            </div>

            <Container className="relative z-10 pt-32 sm:pt-36 md:pt-40 pb-16">
                <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center">

                    <Heading as="h1" className="font-bold leading-tight tracking-tight">
                        Every brand has a story worth telling. <br /> We build where it's heard.
                    </Heading>
                    <Subheading className="py-6 sm:py-8 text-left sm:text-center max-w-2xl">
                        An independent creative digital studio of five developers. We craft custom, audience-focused web experiences that feel familiar, meaningful, and memorable.
                    </Subheading>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start sm:justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                        <Link href="#contact" className="w-full sm:w-auto">
                            <Button variant='primary' className="w-full sm:w-auto flex items-center justify-center gap-2">
                                <span>Start a project</span>
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href="#process" className="w-full sm:w-auto">
                            <Button variant='secondary' className="w-full sm:w-auto">
                                Our process
                            </Button>
                        </Link>
                    </div>
                </div>

                <motion.div
                    style={{ scale, transformOrigin: "top center" }}
                    className="mt-12 sm:mt-16 md:mt-20 rounded-2xl overflow-hidden border-2 border-neutral-200 dark:border-neutral-700 shadow-xl bg-neutral-100 dark:bg-neutral-900 aspect-[16/9] relative cursor-pointer"
                >
                    <Image
                        src="/hero-image.png"
                        alt="Five Folds Studio Showcase"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </Container>
        </div>
    )
}
