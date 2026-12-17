import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import pt from "./locales/pt.json";
import en from "./locales/en.json";

export const LANG_STORAGE_KEY = "djai_lang";

const BRAZIL_TIMEZONES = new Set<string>([
  "America/Sao_Paulo",
  "America/Fortaleza",
  "America/Recife",
  "America/Maceio",
  "America/Araguaina",
  "America/Bahia",
  "America/Belem",
  "America/Boa_Vista",
  "America/Campo_Grande",
  "America/Cuiaba",
  "America/Manaus",
  "America/Porto_Velho",
  "America/Rio_Branco",
  "America/Noronha",
]);

function detectDefaultLanguage(): "en" | "pt" {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // Ignore storage read errors in restricted contexts
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (typeof tz === "string" && BRAZIL_TIMEZONES.has(tz)) {
      return "pt";
    }
  } catch {
    // Fallback to English outside Brazil or when timezone is unavailable
  }

  return "en";
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pt: { translation: pt },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "pt"],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: LANG_STORAGE_KEY,
      caches: [],
      convertDetectedLanguage: () => detectDefaultLanguage(),
    },
  });

export function setAppLanguage(lang: "en" | "pt") {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors
  }
  i18n.changeLanguage(lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title = i18n.t("seo.title");
}

export default i18n;
