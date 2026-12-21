import Container from "@/components/ui/container";
import Heading from "@/components/ui/heading";
import Subheading from "@/components/ui/subheading";
import ContactForm from "./contact-form";

export default function Contact() {
  return (
    <section id="contact" className="py-16 scroll-mt-16">
      <Container>
        <div className="max-w-4xl mx-auto text-left sm:text-center flex flex-col items-start sm:items-center mb-16">
          <Heading as="h2" className="font-bold leading-tight tracking-tight">
            Get in Touch
          </Heading>
          <Subheading className="text-left sm:text-center max-w-3xl">
            Have a project in mind or a question for our team? Send us a message
            and we&apos;ll get back to you shortly.
          </Subheading>
        </div>

        <div className="max-w-6xl mx-auto">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
