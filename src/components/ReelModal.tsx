import { Clock, ExternalLink, Eye, MessageCircle, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ReelItem } from "@/data/reelsData";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ReelModalProps {
  reel: ReelItem | null;
  onClose: () => void;
}

const ReelModal = ({ reel, onClose }: ReelModalProps) => {
  const { t, i18n } = useTranslation();
  const lang: "en" | "pt" = i18n.language?.startsWith("pt") ? "pt" : "en";

  if (!reel) return null;

  const title = reel.title[lang];
  const isHorizontal = reel.orientation === "horizontal";
  const whatsappUrl = buildWhatsAppUrl(
    t("portfolio.modal.whatsappSimilarMsg", { title })
  );

  return (
    <Dialog open={!!reel} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={`${
          isHorizontal ? "max-w-4xl" : "max-w-3xl"
        } bg-[#0B0B0F] border border-white/15 p-0 gap-0 overflow-hidden sm:rounded-none [&>button]:hidden max-h-[92vh] overflow-y-auto`}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Native HTML5 Video Player */}
          <div
            className={`${
              isHorizontal
                ? "md:col-span-12 border-b"
                : "md:col-span-6 border-b md:border-b-0 md:border-r"
            } bg-black flex items-center justify-center border-white/10`}
          >
            <div
              className={
                isHorizontal
                  ? "w-full aspect-video bg-black"
                  : "w-full max-w-[360px] aspect-[9/16] bg-black"
              }
            >
              <video
                key={reel.id}
                src={reel.videoUrl}
                poster={reel.thumbnail}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="w-full h-full object-contain bg-black"
              />
            </div>
          </div>

          {/* Info & Conversion Actions */}
          <div
            className={`${
              isHorizontal ? "md:col-span-12" : "md:col-span-6"
            } p-6 sm:p-8 flex flex-col justify-between gap-6`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  {t(`portfolio.badges.${reel.badgeType}`)}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t("portfolio.modal.close")}
                  className="p-2 border border-white/15 text-zinc-400 hover:text-white hover:border-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <DialogTitle className="font-heading text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-2">
                {title}
              </DialogTitle>

              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                {reel.subtitle[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
                  <Eye className="w-4 h-4 text-primary" />
                  <span className="font-bold text-white">{reel.viewsLabel}</span>
                  <span className="text-zinc-400">
                    {t("portfolio.modal.viewsLabel")}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="font-bold text-white">{reel.duration}</span>
                </div>
              </div>

              {reel.badgeType === "spec" && (
                <p className="text-xs text-zinc-400 border-l-2 border-white/20 pl-3">
                  {t("portfolio.modal.specDisclaimer")}
                </p>
              )}

              {reel.collabHandle && (
                <p className="text-xs text-zinc-300 border-l-2 border-primary pl-3">
                  {t("portfolio.modal.collabLabel")}{" "}
                  <span className="font-bold text-white">{reel.collabHandle}</span>
                </p>
              )}
            </div>

            <div
              className={`flex ${
                isHorizontal ? "flex-col sm:flex-row" : "flex-col"
              } gap-3 pt-4 border-t border-white/10`}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-white text-[#060608] hover:bg-primary px-5 py-4 text-xs font-black uppercase tracking-[0.14em] transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t("portfolio.modal.requestSimilar")}</span>
              </a>

              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-zinc-200 hover:border-primary hover:text-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>{t("portfolio.modal.openInstagram")}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReelModal;
