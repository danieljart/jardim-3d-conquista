import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const FloatingButton = () => {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl(t("nav.whatsappMessage"));

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("floatingWhatsapp")}
        className="w-13 h-13 sm:w-14 sm:h-14 p-3.5 bg-white text-[#060608] hover:bg-primary border border-black/20 flex items-center justify-center shadow-2xl transition-colors"
      >
        <MessageCircle className="w-6 h-6" strokeWidth={2.25} />
      </a>
    </div>
  );
};

export default FloatingButton;
