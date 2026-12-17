import { Check, Layers, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const AgencySection = () => {
  const { t } = useTranslation();
  const points = t("agency.points", { returnObjects: true }) as string[];
  const whatsappUrl = buildWhatsAppUrl(t("agency.whatsappMsg"));

  return (
    <section className="py-16 md:py-24 bg-[#09090D] border-b border-white/10">
      <div className="container mx-auto">
        <div className="border border-white/15 bg-[#0E0E12] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <Layers className="w-4 h-4 text-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
                {t("agency.eyebrow")}
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl font-black uppercase tracking-tight text-white mb-4 leading-tight">
              {t("agency.title")}
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
              {t("agency.desc")}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
            <ul className="space-y-3">
              {points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-zinc-200">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2.5 bg-white text-[#060608] hover:bg-primary px-6 py-4 text-xs font-black uppercase tracking-[0.16em] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{t("agency.cta")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgencySection;
