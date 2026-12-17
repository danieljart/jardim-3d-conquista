import { useTranslation } from "react-i18next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  q: string;
  a: string;
}

const FaqSection = () => {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true }) as FaqItem[];

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#09090D] border-b border-white/10">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
              {t("faq.eyebrow")}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
            {t("faq.title")}
          </h2>
        </div>

        <Accordion type="single" collapsible className="border-t border-white/10">
          {items.map((item, idx) => (
            <AccordionItem
              key={item.q}
              value={`faq-${idx}`}
              className="border-b border-white/10"
            >
              <AccordionTrigger className="py-5 text-left font-heading text-base sm:text-lg font-bold uppercase tracking-tight text-white hover:text-primary hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-zinc-300 leading-relaxed pb-5">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
