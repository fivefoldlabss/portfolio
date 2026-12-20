import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";
import BentoCard from "./bento-card";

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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 max-w-6xl mx-auto">
                    {/* Card 1: Lightning Fast Performance */}
                    <BentoCard
                        title="Lightning Fast Performance"
                        description="Optimized with Next.js App Router and Turbopack for instant page transitions and superior core web vitals."
                        className="md:col-span-1 h-86"
                    />

                    {/* Card 2: Uncompromising Craft & Story */}
                    <BentoCard
                        title="Uncompromising Craft & Story"
                        description="We translate your core values into immersive, audience-focused digital experiences that leave a lasting impression."
                        className="md:col-span-2 h-86"
                    />

                    {/* Card 3: Five Senior Developers */}
                    <BentoCard
                        title="Five Senior Developers"
                        description="You work directly with a tight-knit team of five elite creators and engineers dedicated to your success."
                        className="md:col-span-2 h-86"
                    />

                    {/* Card 4: Impeccable Design System */}
                    <BentoCard
                        title="Impeccable Design System"
                        description="Custom-tailored typography, harmonious color palettes, and seamless light/dark mode support built natively with Tailwind CSS v4."
                        className="md:col-span-1 h-86"
                    />

                    {/* Card 5: Built to Scale & Endure */}
                    <BentoCard
                        title="Built to Scale & Endure"
                        description="Production-grade code architecture, robust type safety with TypeScript, and maintainable modular components designed to grow effortlessly with your business."
                        className="md:col-span-3 h-86"
                    />
                </div>
            </Container>
        </section>
    )
}
