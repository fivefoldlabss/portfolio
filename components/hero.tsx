'use client';

import Image from "next/image";
import { motion } from "motion/react";
import Button from "./button";
import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";
import Navbar from "./navbar";

export default function Hero() {
    return (
        <div className="relative overflow-hidden">
            {/* Background Image Logic */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-background.png"
                    alt="Hero background"
                    fill
                    priority
                    className="object-cover object-center opacity-20 dark:opacity-10"
                />
            </div>

            <Container className="relative z-10 pt-28 sm:pt-32 md:pt-36 pb-12 sm:pb-16 md:pb-24">
                <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center">
                    <Heading as="h1" className="font-bold leading-tight">
                        Agents that do the work. <br className="hidden sm:inline" /> Approvals that keep you safe.
                    </Heading>
                    <Subheading className="py-6 sm:py-8 text-left sm:text-center">
                        Deploy autonomous AI agents across service, sales, marketing, and commerce that reason, take action, and seamlessly hand off to humans whenever critical business approvals are needed.
                    </Subheading>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start sm:justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                        <Button variant='primary' className="hover:shadow-brand w-full sm:w-auto">Start your free trial</Button>
                        <Button variant='secondary' className="w-full sm:w-auto">View role based demos</Button>
                    </div>
                </div>

                <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="mt-10 sm:mt-14 md:mt-16 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-lg bg-neutral-100 dark:bg-neutral-900 aspect-[16/9] relative cursor-pointer"
                >
                    <Image
                        src="/hero-image.png"
                        alt="Agentforce Dashboard Preview"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </Container>
            <div className="absolute inset-x-0 bottom-0 h-120 bg-gradient-to-t from-background to-transparent pointer-events-none z-10" />
        </div>
    )
}
