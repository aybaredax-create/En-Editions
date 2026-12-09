import { useEffect, useRef, useState } from "react";
import { Menu, Volume2, VolumeX, X, Globe } from "lucide-react";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
  type StudioTranslations,
} from "../i18n";
import { BrandMonogram, BrandWordmark } from "./BrandMarks";

interface TopBarProps {
  t: StudioTranslations;
  locale: Locale;
  onSelectLocale: (locale: Locale) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenProjectStart: () => void;
  onSelectDiscipline: (serviceId: string) => void;
}

export function TopBar({
  t,
  locale,
  onSelectLocale,
  soundOn,
  onToggleSound,
  onOpenProjectStart,
  onSelectDiscipline,
}: TopBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  const navLinks = [
    { href: "#creative-world", label: t.nav.creativeWorld },
    { href: "#selected-work", label: t.nav.selectedWork },
    { href: "#social-archive", label: t.nav.socialArchive },
    { href: "#websites", label: t.nav.liveProjects },
    { href: "#packages", label: t.nav.packages },
    { href: "#contact", label: t.nav.contact },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setDrawerOpen(false);
  };

  const handleMarqueeClick = (serviceId: string) => {
    onSelectDiscipline(serviceId);
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Signature Royal Plum / Purple Marquee Announcement Strip */}
      <div className="w-full overflow-hidden bg-[#3C1E58] text-[#FAF7F2] h-8 flex items-center select-none border-b border-white/10">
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
                    className="inline-flex items-center text-[10px] tracking-[0.22em] uppercase font-medium px-5 text-[#FAF7F2]/90 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                  <span className="text-[#FAF7F2]/35 text-[10px] font-light">/</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Warm Ivory / Near-White Logo Header Bar so official EN emblem & EN EDITIONS wordmark pop cleanly */}
      <div className="bg-[#FAF7F2] text-[#1D0B29]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 grid grid-cols-3 items-center gap-2">
          {/* LEFT: Menu trigger + Reference 1 EN EDITIONS wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 justify-start">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={t.nav.menuLabel}
              className="p-2 -ms-2 text-[#1D0B29]/75 hover:text-[#3C1E58] transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="EN EDITIONS"
              className="text-start cursor-pointer focus:outline-none flex items-center"
            >
              <BrandWordmark
                tone="dark"
                className="h-5 sm:h-6 md:h-7 w-auto"
                alt="EN EDITIONS"
              />
            </button>
          </div>

          {/* CENTER: Dead-center unmodified Reference 2 official embossed monogram */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="EN EDITIONS Official Monogram"
              className="cursor-pointer focus:outline-none flex items-center justify-center"
            >
              <BrandMonogram className="h-9 sm:h-11 w-auto" />
            </button>
          </div>

          {/* RIGHT: Jazz audio toggle, minimal Language selector, and Proje Başlat action */}
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? t.nav.soundOn : t.nav.soundOff}
              title={soundOn ? t.nav.soundOn : t.nav.soundOff}
              className="p-1.5 text-[#1D0B29]/75 hover:text-[#3C1E58] transition-colors cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-[#3C1E58]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#1D0B29]/55" />
              )}
            </button>

            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-label={LOCALE_META[locale].nativeName}
                className="inline-flex items-center gap-1 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#1D0B29]/80 hover:text-[#3C1E58] cursor-pointer transition-colors"
              >
                <Globe className="w-3.5 h-3.5 opacity-75" />
                <span>{LOCALE_META[locale].label}</span>
              </button>
              {langOpen && (
                <div className="absolute end-0 mt-2 w-36 bg-[#FAF7F2] border border-[#1D0B29]/15 shadow-2xl py-1 z-50">
                  {SUPPORTED_LOCALES.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        onSelectLocale(loc);
                        setLangOpen(false);
                      }}
                      className={`w-full text-start px-3 py-1.5 text-[11px] flex items-center justify-between cursor-pointer transition-colors ${
                        loc === locale
                          ? "bg-[#3C1E58] text-[#FAF7F2] font-medium"
                          : "text-[#1D0B29]/85 hover:bg-[#1D0B29]/8 hover:text-[#1D0B29]"
                      }`}
                    >
                      <span>{LOCALE_META[loc].nativeName}</span>
                      <span className="text-[9px] tracking-[0.14em] opacity-70">
                        {LOCALE_META[loc].label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenProjectStart}
              className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1D0B29] hover:text-[#B81D2B] border-b border-[#B81D2B] pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.nav.startProject}
            </button>
          </div>
        </div>

        {/* Crisp signature red & pure white horizontal lines directly below header */}
        <div className="w-full h-[3px] bg-[#B81D2B]" />
        <div className="w-full h-[3px] bg-white" />
      </div>

      {/* Expandable minimal navigation bar */}
      {drawerOpen && (
        <nav
          aria-label="Primary studio sections"
          className="bg-[#230E34]/98 backdrop-blur-md border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="text-[11px] tracking-[0.2em] uppercase text-[#FAF7F2]/80 hover:text-white transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#FAF7F2]/45">
              {t.hero.studioTagline}
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
