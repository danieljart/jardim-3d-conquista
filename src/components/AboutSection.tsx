import { useTranslation } from "react-i18next";
import danielProfile from "@/assets/daniel-profile.jpg";

interface Milestone {
  year: string;
  label: string;
}

const AboutSection = () => {
  const { t } = useTranslation();
  const milestones = t("about.milestones", { returnObjects: true }) as Milestone[];

  return (
    <section id="about" className="py-20 md:py-28 border-b border-white/10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="w-full max-w-[320px] aspect-[3/4] border border-white/15 bg-[#0E0E12] p-2">
              <img
                src={danielProfile}
                alt="Daniel Jardim — AI Commercial Video Creator"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
                {t("about.eyebrow")}
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white mb-6">
              {t("about.title")}
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mb-10 border-l-2 border-white/20 pl-5">
              {t("about.bio")}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/10 bg-[#0E0E12] divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {milestones.map((m) => (
                <div key={m.year} className="p-5 sm:p-6">
                  <div className="font-heading text-2xl font-black text-primary mb-1">
                    {m.year}
                  </div>
                  <div className="text-sm font-medium text-zinc-200">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
