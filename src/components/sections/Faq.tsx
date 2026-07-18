import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { faqs } from "@/data/faqs";

export function Faq() {
  return (
    <section id="faq" className="relative px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions? We've got answers"
          subtitle="Everything you need to know before you get started."
        />

        <div className="mt-14">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
