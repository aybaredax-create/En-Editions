import { useEffect, useRef, useState } from "react";
import { Menu, Volume2, VolumeX, X, Globe } from "lucide-react";
import { LOCALE_META, SUPPORTED_LOCALES, type Locale, type StudioTranslations } from "../i18n";
import { STUDIO_ASSETS } from "../data/studioData";

interface TopBarProps {
  t: StudioTranslations;
  locale: Locale;
  onSelectLocale: (locale: Locale) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenProjectStart: () => void;
}

export function TopBar({
  t,
  locale,
  onSelectLocale,
  soundOn,
  onToggleSound,
  onOpenProjectStart,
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
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Seamless brand-cobalt scrolling announcement strip */}
      <div className="w-full overflow-hidden bg-[#1E245E] text-[#F6F5F1] h-8 flex items-center select-none">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? "true" : undefined}
              className="flex items-center"
            >
              {t.announcementBar.map((msg, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center text-[10px] tracking-[0.26em] uppercase font-medium px-6 text-[#F6F5F1]/90"
                >
                  {msg}
                  <span className="ms-10 text-[#F6F5F1]/35 font-light">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Pure white three-zone header bar */}
      <div className="bg-white text-[#111115]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 grid grid-cols-3 items-center gap-2">
          {/* LEFT: EN EDITIONS + compact menu drawer trigger */}
          <div className="flex items-center gap-3 justify-start">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={t.nav.menuLabel}
              className="p-2 -ms-2 text-[#111115]/75 hover:text-[#1E245E] transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-start cursor-pointer group leading-none"
            >
              <span className="block text-[12px] sm:text-[13px] font-semibold tracking-[0.26em] uppercase text-[#111115] group-hover:text-[#1E245E] transition-colors">
                EN EDITIONS
              </span>
              <span className="block text-[10px] font-editorial italic font-normal tracking-[0.12em] text-[#111115]/60 mt-0.5">
                By Eda
              </span>
            </button>
          </div>

          {/* CENTER: Unmodified small official logo */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="EN EDITIONS By Eda"
              className="cursor-pointer focus:outline-none"
            >
              <img
                src={STUDIO_ASSETS.logoWordmark}
                alt="EN EDITIONS By Eda Official Logo"
                className="h-9 sm:h-10 w-auto max-w-[140px] object-contain"
              />
            </button>
          </div>

          {/* RIGHT: Sound, Language switcher, PROJE BAŞLAT */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundOn ? t.nav.soundOn : t.nav.soundOff}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-[#111115]/75 hover:text-[#1E245E] border border-black/10 transition-colors cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-[#1E245E]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#111115]/55" />
              )}
              <span className="hidden md:inline">
                {soundOn ? t.nav.soundOn : t.nav.soundOff}
              </span>
            </button>

            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#111115]/80 hover:text-[#1E245E] border border-black/10 cursor-pointer transition-colors"
              >
                <Globe className="w-3 h-3" />
                <span>{LOCALE_META[locale].label}</span>
              </button>
              {langOpen && (
                <div className="absolute end-0 mt-1.5 w-36 bg-white border border-black/12 shadow-lg py-1 z-50">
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
                          ? "bg-[#1E245E] text-white font-medium"
                          : "text-[#111115]/85 hover:bg-black/5"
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
              className="px-3.5 sm:px-4 py-2 bg-[#111115] text-[#F6F5F1] text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-[#1E245E] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.nav.startProject}
            </button>
          </div>
        </div>

        {/* Very thin red and white bottom signature hairlines */}
        <div className="w-full h-[2px] bg-[#A61F2D]" />
        <div className="w-full h-[2px] bg-white" />
        <div className="w-full h-px bg-black/10" />
      </div>

      {/* Expandable clean navigation bar when Menu is clicked */}
      {drawerOpen && (
        <nav
          aria-label="Primary studio sections"
          className="bg-white/95 backdrop-blur-md border-b border-black/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="text-[11px] tracking-[0.2em] uppercase text-[#111115]/75 hover:text-[#1E245E] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <span className="text-[10px] tracking-[0.24em] uppercase text-[#111115]/45">
              {t.hero.studioTagline}
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
