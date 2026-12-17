import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  what: string;
  who: string;
  result: string;
  whatsappMsg: string;
}

const ServicesSection = () => {
  const { t } = useTranslation();
  const items = t("services.items", { returnObjects: true }) as ServiceItem[];

  return (
    <section id="services" className="py-20 md:py-28 border-b border-white/10">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
              {t("services.eyebrow")}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
            {t("services.title")}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
            {t("services.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((service) => (
            <article
              key={service.id}
              className="cinema-card p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-white/10">
                  <span className="font-heading text-2xl font-black text-primary">
                    {service.number}
                  </span>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400 hover:text-primary transition-colors"
                  >
                    <span>{t("services.cta")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-5 leading-tight">
                  {service.title}
                </h3>

                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                      {t("services.labels.what")}
                    </dt>
                    <dd className="text-zinc-300 mt-0.5 leading-relaxed">
                      {service.what}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                      {t("services.labels.who")}
                    </dt>
                    <dd className="text-zinc-300 mt-0.5 leading-relaxed">
                      {service.who}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                      {t("services.labels.result")}
                    </dt>
                    <dd className="text-white font-medium mt-0.5 leading-relaxed">
                      {service.result}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
