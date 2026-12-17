import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PricingTier {
  id: string;
  duration: string;
  tag: string;
  price: string;
  featured?: boolean;
  desc: string;
  whatsappMsg: string;
}

const PricingSection = () => {
  const { t } = useTranslation();
  const tiers = t("pricing.tiers", { returnObjects: true }) as PricingTier[];

  return (
    <section id="pricing" className="py-20 md:py-28 border-b border-white/10">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
              {t("pricing.eyebrow")}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
            {t("pricing.title")}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            {t("pricing.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`p-7 sm:p-8 border flex flex-col justify-between gap-8 ${
                tier.featured
                  ? "bg-[#111117] border-primary"
                  : "bg-[#0E0E12] border-white/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                    {tier.duration}
                  </span>
                  <span
                    className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-widest ${
                      tier.featured
                        ? "bg-primary text-[#060608]"
                        : "border border-white/15 text-zinc-300"
                    }`}
                  >
                    {tier.tag}
                  </span>
                </div>

                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-1">
                  {t("pricing.startingLabel")}
                </p>
                <div className="font-heading text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                  {tier.price}
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {tier.desc}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(tier.whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 text-xs font-black uppercase tracking-[0.15em] transition-colors ${
                  tier.featured
                    ? "bg-white text-[#060608] hover:bg-primary"
                    : "border border-white/20 text-white hover:border-primary hover:text-primary"
                }`}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t("pricing.ctaCard")}</span>
              </a>
            </div>
          ))}
        </div>

        {/* Payment Terms & Script Approval Note */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border border-white/10 bg-[#0E0E12] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-primary/40 bg-primary/10 flex items-center justify-center shrink-0">
              <Check className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-black uppercase tracking-wider text-white mb-1">
                {t("pricing.paymentTitle")}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {t("pricing.paymentMain")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-white/15 bg-white/[0.03] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-zinc-300 leading-relaxed pt-1">
                {t("pricing.quoteNote")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
