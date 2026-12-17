import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { setAppLanguage } from "@/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const currentLang: "en" | "pt" = i18n.language?.startsWith("pt") ? "pt" : "en";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t("nav.work"), href: "#work" },
    { label: t("nav.services"), href: "#services" },
    { label: t("nav.process"), href: "#process" },
    { label: t("nav.pricing"), href: "#pricing" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const whatsappHref = buildWhatsAppUrl(t("nav.whatsappMessage"));

  const handleLangChange = (lang: "en" | "pt") => {
    setAppLanguage(lang);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#060608]/90 backdrop-blur-md border-b border-white/10 py-3.5"
          : "bg-gradient-to-b from-[#060608]/90 to-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-heading text-base sm:text-lg font-black tracking-[0.14em] uppercase text-white flex items-center gap-2 shrink-0"
        >
          <span>DANIEL JARDIM</span>
          <span className="bg-primary text-[#060608] px-1.5 py-0.5 text-[11px] font-black tracking-widest">
            AI
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-bold tracking-[0.18em] uppercase text-zinc-400 hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <div
            className="inline-flex border border-white/15 bg-white/[0.03]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => handleLangChange("en")}
              className={`px-2.5 py-1.5 text-[11px] font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                currentLang === "en"
                  ? "bg-white text-[#060608]"
                  : "text-zinc-400 hover:text-white"
              }`}
              aria-pressed={currentLang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLangChange("pt")}
              className={`px-2.5 py-1.5 text-[11px] font-bold tracking-widest uppercase transition-colors cursor-pointer ${
                currentLang === "pt"
                  ? "bg-white text-[#060608]"
                  : "text-zinc-400 hover:text-white"
              }`}
              aria-pressed={currentLang === "pt"}
            >
              PT
            </button>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#060608] hover:bg-primary hover:text-[#060608] px-4 py-2 text-xs font-black tracking-[0.16em] uppercase transition-colors"
          >
            <span className="w-2 h-2 bg-[#25D366] shrink-0" aria-hidden="true" />
            <span>{t("nav.whatsappCta")}</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div
            className="inline-flex border border-white/15 bg-white/[0.03]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => handleLangChange("en")}
              className={`px-2 py-1 text-[10px] font-bold uppercase cursor-pointer ${
                currentLang === "en" ? "bg-white text-[#060608]" : "text-zinc-400"
              }`}
              aria-pressed={currentLang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleLangChange("pt")}
              className={`px-2 py-1 text-[10px] font-bold uppercase cursor-pointer ${
                currentLang === "pt" ? "bg-white text-[#060608]" : "text-zinc-400"
              }`}
              aria-pressed={currentLang === "pt"}
            >
              PT
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-2 border border-white/15 text-white hover:border-primary transition-colors cursor-pointer"
            aria-expanded={isOpen}
            aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#060608]/98 border-b border-white/10 backdrop-blur-xl">
          <div className="container mx-auto py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-2 text-lg font-heading font-extrabold uppercase tracking-wider text-zinc-200 hover:text-primary border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2.5 bg-white text-[#060608] hover:bg-primary py-3.5 px-5 text-xs font-black uppercase tracking-[0.18em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t("hero.ctaPrimary")}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
