import { Film } from "lucide-react";
import { useTranslation } from "react-i18next";

const FormatStrip = () => {
  const { t } = useTranslation();
  const items = t("strip.items", { returnObjects: true }) as string[];
  const repeated = [...items, ...items];

  return (
    <section
      aria-label="Formats and categories"
      className="border-b border-white/10 bg-[#0B0B0E] py-4 overflow-hidden"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-4 px-6 text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 whitespace-nowrap"
          >
            <Film className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FormatStrip;
