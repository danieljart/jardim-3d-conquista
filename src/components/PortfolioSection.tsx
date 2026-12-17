import { useMemo, useState } from "react";
import { ArrowUpRight, Eye, Play } from "lucide-react";
import { useTranslation } from "react-i18next";
import { REELS_DATA, ReelCategory, ReelItem } from "@/data/reelsData";
import { INSTAGRAM_URL } from "@/lib/whatsapp";

interface PortfolioSectionProps {
  onSelectReel: (reel: ReelItem) => void;
}

type FilterKey = "all" | ReelCategory;

const PortfolioSection = ({ onSelectReel }: PortfolioSectionProps) => {
  const { t, i18n } = useTranslation();
  const lang: "en" | "pt" = i18n.language?.startsWith("pt") ? "pt" : "en";
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const filterTabs: { key: FilterKey; label: string; count: number }[] = useMemo(
    () => [
      { key: "all", label: t("portfolio.filters.all"), count: REELS_DATA.length },
      {
        key: "product",
        label: t("portfolio.filters.product"),
        count: REELS_DATA.filter((r) => r.category === "product").length,
      },
      {
        key: "brand",
        label: t("portfolio.filters.brand"),
        count: REELS_DATA.filter((r) => r.category === "brand").length,
      },
      {
        key: "reunion",
        label: t("portfolio.filters.reunion"),
        count: REELS_DATA.filter((r) => r.category === "reunion").length,
      },
      {
        key: "viral",
        label: t("portfolio.filters.viral"),
        count: REELS_DATA.filter((r) => r.category === "viral").length,
      },
      {
        key: "cinematic",
        label: t("portfolio.filters.cinematic"),
        count: REELS_DATA.filter((r) => r.category === "cinematic").length,
      },
    ],
    [t]
  );

  const filteredReels = useMemo(() => {
    if (activeFilter === "all") {
      return showAllInAllTab ? REELS_DATA : REELS_DATA.slice(0, 8);
    }
    return REELS_DATA.filter((r) => r.category === activeFilter);
  }, [activeFilter, showAllInAllTab]);

  return (
    <section id="work" className="py-20 md:py-28 border-b border-white/10">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-primary" aria-hidden="true" />
              <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-primary">
                {t("portfolio.eyebrow")}
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white">
              {t("portfolio.title")}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-3 leading-relaxed">
              {t("portfolio.subtitle")}
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:border-primary hover:text-primary transition-colors self-start lg:self-auto shrink-0"
          >
            <span>{t("portfolio.profileLink")}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(tab.key);
                  if (tab.key !== "all") setShowAllInAllTab(false);
                }}
                className={`px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-white text-[#060608] border-white"
                    : "bg-[#0E0E12] text-zinc-400 border-white/10 hover:border-primary/60 hover:text-white"
                }`}
              >
                {tab.label}{" "}
                <span className={isActive ? "text-[#060608]/70" : "text-zinc-500"}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* 9:16 Vertical Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredReels.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => onSelectReel(reel)}
              className="group relative aspect-[9/16] w-full overflow-hidden border border-white/10 bg-[#0E0E12] text-left cursor-pointer hover:border-primary transition-colors"
              aria-label={`${reel.title[lang]} — ${reel.viewsLabel} views`}
            >
              <img
                src={reel.thumbnail}
                alt={reel.title[lang]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/35" />

              {/* Top badges */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                <span className="bg-[#060608]/85 border border-white/15 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-primary">
                  {t(`portfolio.badges.${reel.badgeType}`)}
                </span>
                <span className="inline-flex items-center gap-1 bg-[#060608]/85 border border-white/15 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-white">
                  <Eye className="w-3 h-3 text-primary" aria-hidden="true" />
                  {reel.viewsLabel}
                </span>
              </div>

              {/* Center Play Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                <span className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-[#060608]/75 border border-white/30 text-white group-hover:bg-primary group-hover:text-[#060608] group-hover:border-primary transition-colors">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-primary truncate">
                    {t(`portfolio.filters.${reel.category}`)}
                  </p>
                  <span className="text-[10px] font-bold text-zinc-300 shrink-0">
                    {reel.duration}
                  </span>
                </div>
                <h3 className="font-heading text-xs sm:text-sm font-black uppercase text-white leading-tight line-clamp-2">
                  {reel.title[lang]}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* Show More / Less in All Tab */}
        {activeFilter === "all" && REELS_DATA.length > 8 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInAllTab((prev) => !prev)}
              className="border border-white/20 bg-[#0E0E12] hover:border-primary hover:text-primary px-7 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-white transition-colors cursor-pointer"
            >
              {showAllInAllTab
                ? t("portfolio.showLess")
                : t("portfolio.showAll", { count: REELS_DATA.length })}
            </button>
          </div>
        )}

        <p className="text-xs text-zinc-500 mt-6 text-center">
          {t("portfolio.specNote")}
        </p>
      </div>
    </section>
  );
};

export default PortfolioSection;
