import { useEffect, useRef, useState } from "react";
import { Menu, Volume2, VolumeX, X, Globe } from "lucide-react";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
  type StudioTranslations,
} from "../i18n";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { BrandMonogram, BrandWordmark } from "./BrandMarks";

interface TopBarProps {
  t: StudioTranslations;
  locale: Locale;
  currentSubPath: string;
  onSelectLocale: (locale: Locale) => void;
  onNavigate: (path: string) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenProjectStart: () => void;
  onSelectDiscipline: (serviceId: string) => void;
}

export function TopBar({
  t,
  locale,
  currentSubPath,
  onSelectLocale,
  onNavigate,
  soundOn,
  onToggleSound,
  onOpenProjectStart,
  onSelectDiscipline,
}: TopBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const ui = SEO_UI_COPY[locale];

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const homeUrl = buildLocalizedRoute(locale);
  const sectionLinks = [
    { hash: "#creative-world", label: t.nav.creativeWorld },
    { hash: "#workshop-research", label: t.nav.workshop },
    { hash: "#selected-work", label: t.nav.selectedWork },
    { hash: "#social-archive", label: t.nav.socialArchive },
    { hash: "#websites", label: t.nav.liveProjects },
    { hash: "#packages", label: t.nav.packages },
    { hash: "#contact", label: t.nav.contact },
  ];

  const directoryLinks = [
    { path: buildLocalizedRoute(locale, "services/"), label: ui.servicesLabel },
    { path: buildLocalizedRoute(locale, "insights/"), label: ui.insightsLabel },
    { path: buildLocalizedRoute(locale, "work/"), label: ui.workLabel },
    { path: buildLocalizedRoute(locale, "markets/"), label: ui.marketsLabel },
  ];

  const handleGoHomeTop = () => {
    setDrawerOpen(false);
    if (currentSubPath !== "") {
      onNavigate(homeUrl);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSectionAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    setDrawerOpen(false);
    if (currentSubPath !== "") {
      e.preventDefault();
      onNavigate(`${homeUrl}${hash}`);
    }
  };

  const handleMarqueeClick = (serviceId: string) => {
    setDrawerOpen(false);
    onSelectDiscipline(serviceId);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Hero-Matched Midnight Indigo-Plum Marquee Band */}
      <div className="w-full overflow-hidden bg-[#10101A] text-[#FAF7F2] h-7 sm:h-8 flex items-center select-none border-b border-[#C4B3D6]/18">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex items-center"
            >
              {t.marqueeServices.map((item, idx) => (
                <div key={`${dup}-${item.serviceId}-${idx}`} className="flex items-center">
                  <button
                    type="button"
                    tabIndex={dup === 1 ? -1 : 0}
                    onClick={() => handleMarqueeClick(item.serviceId)}
                    className="inline-flex items-center text-[10px] tracking-[0.22em] uppercase font-medium px-5 text-[#FAF7F2]/90 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                  <span
                    aria-hidden="true"
                    className="inline-block w-px h-2.5 bg-white/25 shrink-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Off-White / Ivory Logo Header Strip */}
      <div className="bg-[#FAF7F2] text-[#161621]">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-10 h-[66px] sm:h-[82px] lg:h-[94px] grid grid-cols-[auto_1fr_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-1.5 sm:gap-4">
          {/* LEFT: Menu trigger + Prominent EN EDITIONS wordmark */}
          <div className="flex items-center gap-1.5 sm:gap-4 justify-start min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={t.nav.menuLabel}
              className="p-1.5 sm:p-2 -ms-1 sm:-ms-2 text-[#161621]/85 hover:text-[#1F1A2C] transition-colors cursor-pointer shrink-0"
            >
              {drawerOpen ? <X className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> : <Menu className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />}
            </button>

            <a
              href={homeUrl}
              onClick={(e) => {
                e.preventDefault();
                handleGoHomeTop();
              }}
              aria-label="EN EDITIONS"
              className="text-start cursor-pointer focus:outline-none inline-flex flex-col items-end shrink-0 group"
            >
              <BrandWordmark
                tone="dark"
                className="h-[26px] min-[420px]:h-[30px] sm:h-[38px] md:h-[44px] lg:h-[52px] w-auto transition-opacity duration-200 group-hover:opacity-85"
                alt="EN EDITIONS"
              />
              <span className="mt-0.5 font-editorial italic text-[10px] sm:text-[12px] lg:text-[13px] leading-none tracking-[0.04em] text-[#161621]/78">
                by Eda
              </span>
            </a>
          </div>

          {/* CENTER: Unmodified Reference 2 official embossed monogram */}
          <div className="flex items-center justify-center px-1">
            <a
              href={homeUrl}
              onClick={(e) => {
                e.preventDefault();
                handleGoHomeTop();
              }}
              aria-label="EN EDITIONS Official Monogram"
              className="cursor-pointer focus:outline-none flex items-center justify-center"
            >
              <BrandMonogram className="h-6 min-[420px]:h-7 sm:h-10 lg:h-12 w-auto" />
            </a>
          </div>

          {/* RIGHT: Sound toggle, Language selector, and Proje Başlat CTA */}
          <div className="flex items-center justify-end gap-1 sm:gap-5 min-w-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? t.nav.soundOn : t.nav.soundOff}
              title={soundOn ? t.nav.soundOn : t.nav.soundOff}
              className="p-1 sm:p-2 text-[#161621]/75 hover:text-[#1F1A2C] transition-colors cursor-pointer shrink-0"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B81D2B]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#161621]/55" />
              )}
            </button>

            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-label={LOCALE_META[locale].nativeName}
                className="inline-flex items-center gap-0.5 sm:gap-1 py-1.5 text-[9.5px] sm:text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#161621]/80 hover:text-[#1F1A2C] cursor-pointer transition-colors whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 opacity-75" />
                <span>{LOCALE_META[locale].label}</span>
              </button>
              {langOpen && (
                <div className="absolute end-0 mt-2 w-36 bg-[#FAF7F2] border border-[#161621]/15 shadow-2xl py-1 z-50">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <a
                      key={loc}
                      href={buildLocalizedRoute(loc, currentSubPath)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectLocale(loc);
                        setLangOpen(false);
                      }}
                      className={`w-full text-start px-3 py-1.5 text-[11px] flex items-center justify-between cursor-pointer transition-colors ${
                        loc === locale
                          ? "bg-[#161621] text-[#FAF7F2] font-medium"
                          : "text-[#161621]/85 hover:bg-[#161621]/8 hover:text-[#161621]"
                      }`}
                    >
                      <span>{LOCALE_META[loc].nativeName}</span>
                      <span className="text-[9px] tracking-[0.14em] opacity-70">
                        {LOCALE_META[loc].label}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenProjectStart}
              className="text-[9px] min-[420px]:text-[9.5px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.16em] uppercase text-[#161621] hover:text-[#B81D2B] border-b border-[#B81D2B] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.nav.startProject}
            </button>
          </div>
        </div>

        {/* Crisp signature red & pure white horizontal lines */}
        <div className="w-full h-[2px] bg-[#B81D2B]" />
        <div className="w-full h-[2px] bg-white" />
      </div>

      {/* Expandable minimal navigation bar with sections + dedicated SEO index routes */}
      {drawerOpen && (
        <nav
          aria-label="Primary studio sections"
          className="bg-[#10101A]/98 backdrop-blur-md border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {sectionLinks.map((link) => (
                  <a
                    key={link.hash}
                    href={`${homeUrl}${link.hash}`}
                    onClick={(e) => handleSectionAnchor(e, link.hash)}
                    className="text-[11px] tracking-[0.2em] uppercase text-[#FAF7F2]/80 hover:text-white transition-colors py-1 whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#FAF7F2]/50">
                {t.hero.studioTagline}
              </span>
            </div>

            <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2">
              {directoryLinks.map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setDrawerOpen(false);
                    onNavigate(item.path);
                  }}
                  className="text-[10px] tracking-[0.22em] uppercase text-[#C4B3D6] hover:text-white transition-colors py-0.5 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
