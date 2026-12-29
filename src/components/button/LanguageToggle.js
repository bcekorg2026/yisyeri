import React from "react";
import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "tr", label: "TR", ariaKey: "common.switchToTurkish", defaultAria: "Türkçeye geç" },
  { code: "en", label: "EN", ariaKey: "common.switchToEnglish", defaultAria: "İngilizceye geç" },
];

/**
 * Compact pill-shaped TR / EN language switcher.
 */
const LanguageToggle = ({ className = "" }) => {
  const { i18n, t } = useTranslation();
  const currentLang = (i18n.resolvedLanguage || i18n.language || "tr").split("-")[0];
  const activeLang = currentLang === "en" ? "en" : "tr";

  return (
    <div
      role="group"
      aria-label={t("common.languageSwitcherLabel", "Dil seçimi")}
      className={`inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50/80 p-0.5 shadow-sm ${className}`}
    >
      {LANGUAGES.map(({ code, label, ariaKey, defaultAria }) => {
        const isActive = activeLang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            aria-label={t(ariaKey, defaultAria)}
            onClick={() => i18n.changeLanguage(code)}
            className={`px-2.5 py-1 text-xs font-semibold tracking-wide rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1 ${
              isActive
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-emerald-900 hover:bg-emerald-100"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
