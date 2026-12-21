import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";

const steps = [
    {
        number: "01.",
        title: "Understand Your Goals",
        description:
            "Start by learning about your brand, audience, and project goals to make sure the website truly fits your vision.",
    },
    {
        number: "02.",
        title: "Plan & Design",
        description:
            "Create clean, functional designs that focus on clarity and user experience, ensuring your message comes across effortlessly.",
    },
    {
        number: "03.",
        title: "Build with No-Code",
        description:
            "Using no-code tools, I bring the design to life quickly, making the site easy to manage and update.",
    },
    {
        number: "04.",
        title: "Launch & Support",
        description:
            "Once live, I ensure everything works perfectly and provide guidance so you can confidently manage your website.",
    },
];

export default function Process() {
    return (
        <section id="process" className="py-12 sm:py-16 scroll-mt-16">
            <Container>
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-10 lg:gap-16">
                    {/* Intro column */}
                    <div className="self-start lg:sticky lg:top-28">
                        <Heading
                            as="h1"
                            className="max-w-md text-4xl sm:text-4xl lg:text-4xl font-bold leading-tight tracking-tight"
                        >
                            From concept to{" "}
                            <span className="text-neutral-400">launch,</span> step by step
                        </Heading>
                        <Subheading className="mt-4 max-w-sm">
                            A simple, transparent path from your first idea to a website you can confidently call your own.
                        </Subheading>
                    </div>

                    {/* Steps column */}
                    <div>
                        {steps.map((step, index) => (
                            <div
                                key={step.number}
                                className={`grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_1fr] gap-3 sm:gap-6 border-b border-neutral-200 ${
                                    index === 0 ? "pb-6 sm:pb-8" : "py-6 sm:py-8"
                                }`}
                            >
                                <span className="font-istok text-xl sm:text-2xl font-bold text-neutral-900">
                                    {step.number}
                                </span>
                                <div>
                                    <h3 className="font-istok text-lg sm:text-xl font-bold leading-tight tracking-tight text-neutral-900">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-neutral-600">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
