import { Instagram, Mail, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from "@/lib/whatsapp";

const Footer = () => {
  const { t } = useTranslation();
  const whatsappUrl = buildWhatsAppUrl(t("nav.whatsappMessage"));

  return (
    <footer className="bg-[#060608] pt-14 pb-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-6">
            <a
              href="#top"
              className="font-heading text-xl font-black tracking-[0.14em] uppercase text-white inline-flex items-center gap-2 mb-4"
            >
              <span>DANIEL JARDIM</span>
              <span className="bg-primary text-[#060608] px-1.5 py-0.5 text-xs font-black">
                AI
              </span>
            </a>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col sm:flex-row sm:justify-end gap-8 sm:gap-12">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500 mb-4">
                {t("nav.contact")}
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-zinc-300 hover:text-primary transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>{WHATSAPP_DISPLAY}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-zinc-300 hover:text-primary transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2.5 text-zinc-300 hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} DANIEL JARDIM AI. {t("footer.rights")}
          </p>
          <p>{INSTAGRAM_HANDLE}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
