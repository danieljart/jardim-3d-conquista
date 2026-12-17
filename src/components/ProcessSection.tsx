import { MessageCircle, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ProcessStep {
  number: string;
  title: string;
  desc: string;
  highlight: boolean;
}

const ProcessSection = () => {
  const { t } = useTranslation();
  const steps = t("process.steps", { returnObjects: true }) as ProcessStep[];
  const whatsappUrl = buildWhatsAppUrl(t("nav.whatsappMessage"));

  return (
    <section id="process" className="py-20 md:py-28 bg-[#09090D] border-b border-white/10">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
                {t("process.eyebrow")}
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
              {t("process.title")}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              {t("process.subtitle")}
            </p>
          </div>

          <span className="inline-flex items-center gap-2 bg-primary text-[#060608] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] self-start lg:self-auto">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{t("process.freeBadge")}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`p-6 sm:p-7 border flex flex-col justify-between ${
                step.highlight
                  ? "bg-primary/10 border-primary"
                  : "bg-[#0E0E12] border-white/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span
                    className={`font-heading text-3xl font-black ${
                      step.highlight ? "text-primary" : "text-zinc-500"
                    }`}
                  >
                    {step.number}
                  </span>
                  {step.highlight && (
                    <span className="bg-primary text-[#060608] px-2.5 py-1 text-[10px] font-black uppercase tracking-widest">
                      {t("process.freeBadge")}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-lg sm:text-xl font-black uppercase text-white mb-3 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:justify-start">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-[#060608] hover:bg-primary px-7 py-4 text-xs sm:text-sm font-black uppercase tracking-[0.16em] transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{t("process.cta")}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
