import { ClipboardList, Rocket, ShieldCheck, Workflow } from "lucide-react";
import Container from "./container";
import Heading from "./heading";
import Subheading from "./subheading";
import Card from "./card";
import ReasonPlanIllustration from "./illustrations/reason-plan";
import TakeActionIllustration from "./illustrations/take-action";
import VerifyApproveIllustration from "./illustrations/verify-approve";
import IntroIllustration from "./illustrations/intro";

export default function Process() {
    return (
        <section id="process" className="py-16">
            <Container>
                <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center mb-16">
                    <Heading as="h2" className="font-bold leading-tight tracking-tight">
                        How We Build & Execute
                    </Heading>
                    <Subheading className="text-left sm:text-center max-w-3xl">
                        A seamless blend of intelligent planning, autonomous execution, and rigorous human verification.
                    </Subheading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2 max-w-6xl mx-auto">
                    {/* Intro Card */}
                    <Card
                        title="How It Works"
                        description="One clear path from first idea to verified outcome — intelligent automation moving fast, with people in control where it matters."
                        icon={<Workflow className="size-5" strokeWidth={1.5} />}
                        subtitle="Five Folds · Overview"
                        image={<IntroIllustration />}
                    />

                    {/* 2nd Card: Reason & Plan */}
                    <Card
                        title="Reason & Plan"
                        description="Agents analyze context, parse user intent, and formulate multi-step execution plans tailored to your business rules."
                        icon={<ClipboardList className="size-5" strokeWidth={1.5} />}
                        image={<ReasonPlanIllustration />}
                    />

                    {/* 3rd Card: Take Action */}
                    <Card
                        title="Take Action"
                        description="Autonomous execution across SaaS tools, databases, and APIs with robust error handling and self-correction."
                        icon={<Rocket className="size-5" strokeWidth={1.5} />}
                        image={<TakeActionIllustration />}
                    />

                    {/* 4th Card: Verify & Approve */}
                    <Card
                        title="Verify & Approve"
                        description="High-stakes actions trigger secure human approvals via Slack, email, or dashboard before final completion."
                        icon={<ShieldCheck className="size-5" strokeWidth={1.5} />}
                        image={<VerifyApproveIllustration />}
                    />
                </div>
            </Container>
        </section>
    )
}
