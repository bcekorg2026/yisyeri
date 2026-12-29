import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import i18n from "./i18n";
import tr from "./locales/tr.json";
import en from "./locales/en.json";
import Header from "../layouts/main/header/Header";
import Hero from "../layouts/main/Hero";

jest.mock(
  "react-router-dom",
  () => ({
    Link: ({ children, to, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
    NavLink: ({ children, to, className, end, ...props }) => (
      <a
        href={to}
        className={typeof className === "function" ? className({ isActive: to === "/" }) : className}
        {...props}
      >
        {children}
      </a>
    ),
  }),
  { virtual: true }
);

function collectKeys(obj, prefix = "") {
  return Object.keys(obj).flatMap((key) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return collectKeys(value, fullKey);
    }
    return [fullKey];
  });
}

jest.mock("../config/siteConfig", () => ({
  __esModule: true,
  default: {
    SITE_LOGO: "logo1.png",
    SITE_YAZISI: "logo2.png",
    COP31_LOGO: "cop31.webp",
    LOGO2: "belediye.png",
    BELEDIYE_NAME: "Büyükçekmece Belediyesi",
    BELEDIYE_URL: "https://bcekmece.bel.tr",
    SITE_NAME: "Yeşil İşyeri",
    HERO_HIGHLIGHT: "Projesi",
    SITE_DESCRIPTION_2: "Büyükçekmece Belediyesi Ruhsat ve Denetim Müdürlüğü",
    CTATEXT: "İşyerinizi Kaydedin",
    CTAURL: "https://example.com/cta1",
    CTA2TEXT: "Bücep Grubuna Katılın",
    CTA2URL: "https://example.com/cta2",
    HERO_VIDEOS: ["hero.mp4"],
    NAVLINKS: [
      { NAME: "Ana Sayfa", TO: "/" },
      { NAME: "COP31", TO: "/cop31" },
      { NAME: "Başkan Hakkında", TO: "/baskan-hakkinda" },
      { NAME: "Hakkımızda", TO: "/hakkimizda" },
      { NAME: "Bize Ulaşın", TO: "/iletisim" },
      { NAME: "Logomuz", TO: "/logomuz" },
    ],
  },
}));

describe("i18n configuration and LanguageToggle", () => {
  beforeEach(async () => {
    localStorage.clear();
    await i18n.changeLanguage("tr");
  });

  test("tr.json and en.json have identical translation keys", () => {
    const trKeys = collectKeys(tr).sort();
    const enKeys = collectKeys(en).sort();
    expect(trKeys).toEqual(enKeys);
  });

  test("switches UI language to English without reload and persists in localStorage", async () => {
    render(
      <>
        <Header />
        <Hero />
      </>
    );

    expect(screen.getAllByText("Ana Sayfa").length).toBeGreaterThan(0);
    expect(screen.getByText("İşyerinizi Kaydedin")).toBeInTheDocument();

    const enButtons = screen.getAllByRole("button", { name: /İngilizceye geç/i });
    expect(enButtons[0]).toHaveAttribute("lang", "en");
    expect(enButtons[0]).toHaveAttribute("aria-pressed", "false");

    const trButtons = screen.getAllByRole("button", { name: /Türkçeye geç/i });
    expect(trButtons[0]).toHaveAttribute("lang", "tr");
    expect(trButtons[0]).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(enButtons[0]);

    await waitFor(() => {
      expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    });
    expect(screen.getByText("Register Your Business")).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("i18nextLng")).toBe("en");

    const updatedEnButtons = screen.getAllByRole("button", { name: /Switch to English/i });
    expect(updatedEnButtons[0]).toHaveAttribute("aria-pressed", "true");
  });

  test("restores persisted language from localStorage", async () => {
    localStorage.setItem("i18nextLng", "en");
    const detected = i18n.services.languageDetector.detect();
    const detectedLang = Array.isArray(detected) ? detected[0] : detected;
    await i18n.changeLanguage(detectedLang);

    render(<Header />);

    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
    expect(document.documentElement.lang).toBe("en");
  });
});
