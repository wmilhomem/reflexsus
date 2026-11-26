import { SITE_CONFIG } from "@/src/config/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";

export function FaqSection() {
  const { faq } = SITE_CONFIG;

  return (
    <section id="duvidas" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#25D366]">{faq.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white/95 sm:text-4xl text-balance">
            {faq.title}
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {faq.items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
