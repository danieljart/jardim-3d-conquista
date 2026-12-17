import { useEffect, useState } from "react";
import { ArrowDownRight, Eye, Pause, Play, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { REELS_DATA, ReelItem } from "@/data/reelsData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface HeroSectionProps {
  onSelectReel: (reel: ReelItem) => void;
}

const heroReels = REELS_DATA.filter((r) => r.featuredInHero);

const HeroSection = ({ onSelectReel }: HeroSectionProps) => {
  const { t, i18n } = useTranslation();
  const lang: "en" | "pt" = i18n.language?.startsWith("pt") ? "pt" : "en";
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || heroReels.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroReels.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeReel = heroReels[activeIndex] ?? REELS_DATA[0];
  const whatsappUrl = buildWhatsAppUrl(t("nav.whatsappMessage"));

  const metrics = [
    { value: t("hero.metrics.viewsValue"), label: t("hero.metrics.viewsLabel") },
    { value: t("hero.metrics.reelsValue"), label: t("hero.metrics.reelsLabel") },
    { value: t("hero.metrics.formatValue"), label: t("hero.metrics.formatLabel") },
    { value: t("hero.metrics.ideaValue"), label: t("hero.metrics.ideaLabel") },
  ];

  return (
    <section id="top" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-white/10">
      {/* Subtle cinema ambient lighting */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] bg-primary/10 blur-[150px]"
        aria-hidden="true"
      />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
                {t("hero.eyebrow")}
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-[4.15rem] font-black uppercase tracking-tighter leading-[0.95] text-white mb-6">
              {t("hero.headline")}{" "}
              <span className="text-primary">{t("hero.headlineAccent")}</span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed mb-8 border-l-2 border-primary pl-5">
              {t("hero.subheadline")}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white text-[#060608] hover:bg-primary px-7 py-4 text-xs sm:text-sm font-black uppercase tracking-[0.16em] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t("hero.ctaPrimary")}</span>
              </a>

              <a
                href="#work"
                className="inline-flex items-center justify-center gap-3 border border-white/20 text-white hover:border-primary hover:text-primary px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors"
              >
                <span>{t("hero.ctaSecondary")}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>

            {/* Verified Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-white/10 bg-[#0E0E12]/70 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {metrics.map((m) => (
                <div key={m.label} className="p-4">
                  <div className="font-heading text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-[11px] text-zinc-400 leading-snug mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Vertical 9:16 Showcase Frame */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[330px] sm:max-w-[360px] border border-white/15 bg-[#0E0E12] p-2.5 shadow-2xl">
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-black group">
                <img
                  src={activeReel.thumbnail}
                  alt={activeReel.title[lang]}
                  className={`w-full h-full object-cover object-center transition-transform duration-700 ${
                    isPlaying ? "scale-105" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40" />

                {/* Top Controls */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="bg-[#060608]/85 border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
                    {t(`portfolio.badges.${activeReel.badgeType}`)}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-[#060608]/85 border border-white/15 px-2.5 py-1 text-[10px] font-bold text-white">
                      <Eye className="w-3 h-3 text-primary" />
                      {activeReel.viewsLabel} {t("hero.showcase.viewsSuffix")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={isPlaying ? t("hero.showcase.pauseCycle") : t("hero.showcase.resumeCycle")}
                      className="w-7 h-7 flex items-center justify-center bg-[#060608]/85 border border-white/20 text-white hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Center Play Action */}
                <button
                  type="button"
                  onClick={() => onSelectReel(activeReel)}
                  aria-label={`${t("hero.showcase.playReel")}: ${activeReel.title[lang]}`}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer group/play"
                >
                  <span className="w-16 h-16 flex items-center justify-center bg-white/95 text-[#060608] group-hover/play:bg-primary group-hover/play:scale-105 transition-all">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </span>
                  <span className="bg-[#060608]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                    {t("hero.showcase.hint")}
                  </span>
                </button>

                {/* Bottom Caption */}
                <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                  <p className="font-heading text-base font-black uppercase text-white leading-tight">
                    {activeReel.title[lang]}
                  </p>
                  <p className="text-xs text-zinc-300 mt-1 line-clamp-1">
                    {activeReel.subtitle[lang]}
                  </p>
                </div>
              </div>

              {/* Reel Selector Tabs */}
              <div className="grid grid-cols-4 gap-1.5 mt-2.5">
                {heroReels.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsPlaying(false);
                    }}
                    aria-label={reel.title[lang]}
                    className={`h-1.5 transition-colors cursor-pointer ${
                      idx === activeIndex ? "bg-primary" : "bg-white/15 hover:bg-white/35"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
