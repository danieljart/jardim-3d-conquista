import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { REELS_DATA, ReelItem } from "@/data/reelsData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface HeroSectionProps {
  onSelectReel: (reel: ReelItem) => void;
  isModalOpen: boolean;
}

const heroReels = REELS_DATA;

const HeroSection = ({ onSelectReel, isModalOpen }: HeroSectionProps) => {
  const { t, i18n } = useTranslation();
  const lang: "en" | "pt" = i18n.language?.startsWith("pt") ? "pt" : "en";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const activeReel = heroReels[activeIndex] ?? REELS_DATA[0];
  const whatsappUrl = buildWhatsAppUrl(t("nav.whatsappMessage"));

  useEffect(() => {
    const video = videoRef.current;
    const bgVideo = bgVideoRef.current;

    [video, bgVideo].forEach((el) => {
      if (!el) return;
      if (isModalOpen || !isPlaying) {
        el.pause();
      } else {
        el.play().catch(() => {
          // Ignore autoplay rejection if browser blocks unmuted playback
        });
      }
    });
  }, [activeReel.id, isPlaying, isModalOpen]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const metrics = [
    { value: t("hero.metrics.viewsValue"), label: t("hero.metrics.viewsLabel") },
    { value: t("hero.metrics.reelsValue"), label: t("hero.metrics.reelsLabel") },
    { value: t("hero.metrics.formatValue"), label: t("hero.metrics.formatLabel") },
    { value: t("hero.metrics.ideaValue"), label: t("hero.metrics.ideaLabel") },
  ];

  return (
    <section
      id="top"
      className="relative pt-24 pb-14 md:pt-36 md:pb-24 overflow-hidden border-b border-white/10"
    >
      {/* Blurred Ambient Background Video */}
      <div
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <video
          ref={bgVideoRef}
          key={`bg-${activeReel.id}`}
          src={activeReel.videoUrl}
          poster={activeReel.thumbnail}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          className="w-full h-full object-cover scale-110 blur-xl"
        />
        <div className="absolute inset-0 bg-[#060608]/60" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060608] to-transparent" />
      </div>

      <div
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[520px] bg-primary/10 blur-[150px] z-0"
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

            <h1 className="font-heading text-[2rem] leading-[0.98] sm:text-5xl lg:text-6xl xl:text-[4.15rem] font-black uppercase tracking-tighter sm:leading-[0.95] break-words text-white mb-6">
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

          {/* Right Vertical 9:16 Native Video Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[330px] sm:max-w-[360px] border border-white/15 bg-[#0E0E12] p-2.5 shadow-2xl">
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-black group">
                <video
                  ref={videoRef}
                  key={activeReel.id}
                  src={activeReel.videoUrl}
                  poster={activeReel.thumbnail}
                  autoPlay
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() =>
                    setActiveIndex((prev) => (prev + 1) % heroReels.length)
                  }
                  onClick={handleTogglePlay}
                  className={`w-full h-full cursor-pointer ${
                    activeReel.orientation === "vertical"
                      ? "object-cover"
                      : "object-contain bg-black"
                  }`}
                />

                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

                {/* Top Controls */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                  <span className="bg-[#060608]/85 border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
                    {t(`portfolio.badges.${activeReel.badgeType}`)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 bg-[#060608]/85 border border-white/15 px-2 py-1 text-[10px] font-bold text-white">
                      <Eye className="w-3 h-3 text-primary" aria-hidden="true" />
                      {activeReel.viewsLabel}
                    </span>

                    <button
                      type="button"
                      onClick={handleToggleMute}
                      aria-label={
                        isMuted
                          ? t("hero.showcase.unmuteAudio")
                          : t("hero.showcase.muteAudio")
                      }
                      className="w-7 h-7 flex items-center justify-center bg-[#060608]/85 border border-white/20 text-white hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-primary" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={
                        isPlaying
                          ? t("hero.showcase.pauseCycle")
                          : t("hero.showcase.resumeCycle")
                      }
                      className="w-7 h-7 flex items-center justify-center bg-[#060608]/85 border border-white/20 text-white hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Bottom Caption & Expand */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 z-10">
                  <div className="pointer-events-none min-w-0">
                    <p className="font-heading text-sm sm:text-base font-black uppercase text-white leading-tight truncate">
                      {activeReel.title[lang]}
                    </p>
                    <p className="text-[11px] text-zinc-300 mt-0.5 line-clamp-1">
                      {activeReel.duration} · {activeReel.subtitle[lang]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectReel(activeReel)}
                    aria-label={`${t("hero.showcase.expandVideo")}: ${activeReel.title[lang]}`}
                    className="w-8 h-8 shrink-0 flex items-center justify-center bg-white/95 text-[#060608] hover:bg-primary transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Reel Selector Bars + Prev/Next */}
              <div className="flex items-center gap-2 mt-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(
                      (prev) => (prev - 1 + heroReels.length) % heroReels.length
                    );
                    setIsPlaying(true);
                  }}
                  aria-label="Previous reel"
                  className="w-6 h-6 shrink-0 flex items-center justify-center border border-white/15 text-zinc-400 hover:text-white hover:border-primary transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <div className="grid grid-cols-9 gap-1 flex-1">
                  {heroReels.map((reel, idx) => (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setIsPlaying(true);
                      }}
                      aria-label={reel.title[lang]}
                      className={`h-1.5 transition-colors cursor-pointer ${
                        idx === activeIndex
                          ? "bg-primary"
                          : "bg-white/15 hover:bg-white/35"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex((prev) => (prev + 1) % heroReels.length);
                    setIsPlaying(true);
                  }}
                  aria-label="Next reel"
                  className="w-6 h-6 shrink-0 flex items-center justify-center border border-white/15 text-zinc-400 hover:text-white hover:border-primary transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
