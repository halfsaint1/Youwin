import { faqs } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Faq() {
  return (
    <section className="bg-cream">
      <div className="container-site grid gap-12 section-pad lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          align="left"
          eyebrow="FAQs"
          title="Answers to your common questions"
          description="Everything you need to know about working with YouWin — and what to expect on your journey."
          className="lg:sticky lg:top-32 lg:self-start"
        />
        <div>
          <Accordion
            type="single"
            collapsible
            className="rounded-lg border bg-white px-6 sm:px-8"
          >
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.question} value={`faq-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
