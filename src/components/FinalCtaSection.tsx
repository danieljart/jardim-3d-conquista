import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buildWhatsAppUrl, INSTAGRAM_URL } from "@/lib/whatsapp";

const FinalCtaSection = () => {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl(t("nav.whatsappMessage"));

  return (
    <section id="contact" className="py-20 md:py-28 border-b border-white/10 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,169,60,0.12),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="container mx-auto relative z-10">
        <div className="border border-primary/40 bg-[#0E0E12]/90 p-8 sm:p-14 lg:p-20 text-center max-w-5xl mx-auto">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.28em] text-primary mb-5">
            {t("finalCta.eyebrow")}
          </span>

          <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-white leading-[0.95] mb-6">
            {t("finalCta.title")}
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("finalCta.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white text-[#060608] hover:bg-primary px-8 py-4 text-xs sm:text-sm font-black uppercase tracking-[0.16em] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{t("finalCta.whatsappBtn")}</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white hover:border-primary hover:text-primary px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors"
            >
              <span>{t("finalCta.instagramBtn")}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaSection;
