/** @format */

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import EN_TRANSLATE from "./en/translate";
import EN_MESSAGE from "./en/message";
import VI_TRANSLATE from "./vi/translate";
import VI_MESSAGE from "./vi/message";
import JA_TRANSLATE from "./ja/translate";
import JA_MESSAGE from "./ja/message";

const resources = {
  en: { translation: EN_TRANSLATE, message: EN_MESSAGE },
  vi: { translation: VI_TRANSLATE, message: VI_MESSAGE },
  ja: { translation: JA_TRANSLATE, message: JA_MESSAGE },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    detection: {
      order: ["querystring", "cookie", "localStorage", "navigate"],
      lookupQuerystring: "lng",
      lookupCookie: "lang",
      lookupLocalStorage: "lang",
      caches: ["localStorage", "cookie"],
    },
    lng: "vi",
    debug: true,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
