import { useState } from "react";
import { Menu, X, Volume2, VolumeX, Globe, Play, ArrowUpRight } from "lucide-react";
import { STUDIO_ASSETS, WHATSAPP_BASE_URL, buildWhatsAppUrl } from "../data/studioData";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
  type StudioTranslations,
} from "../i18n";

interface TopBarProps {
  t: StudioTranslations;
  locale: Locale;
  onSelectLocale: (next: Locale) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onReplayIntro: () => void;
  onOpenProjectStart: () => void;
}

export function TopBar({
  t,
  locale,
  onSelectLocale,
  soundOn,
  onToggleSound,
  onReplayIntro,
  onOpenProjectStart,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.creativeWorld, href: "#creative-world" },
    { label: t.nav.photography, href: "#photography" },
    { label: t.nav.selectedWork, href: "#selected-work" },
    { label: t.nav.stopMotion, href: "#stop-motion" },
    { label: t.nav.liveProjects, href: "#live-projects" },
    { label: t.nav.packages, href: "#packages" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F6F5F1]/95 backdrop-blur-md border-b border-[#111115]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Official EN EDITIONS Logo — blended cleanly into warm parchment background */}
        <a
          href={`/${locale}/#home`}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="EN EDITIONS BY EDA Home"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B4AE3]"
        >
          <div className="h-9 w-[138px] sm:w-[152px] overflow-hidden flex items-center justify-center">
            <img
              src={STUDIO_ASSETS.logoWordmark}
              alt="EN EDITIONS Official Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_46.2%] scale-[1.28] mix-blend-multiply"
            />
          </div>
        </a>

        {/* Single-Line Navigation */}
        <nav
          aria-label={t.footer.navigationLabel}
          className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[11px] tracking-[0.13em] uppercase font-medium text-[#111115]/80"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111115] hover:text-[#111115] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls: Sound Toggle, 7-Language Selector, Start a Project */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? t.nav.soundOff : t.nav.soundOn}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 border border-[#111115]/15 text-[10px] tracking-[0.14em] font-medium text-[#111115] hover:bg-[#111115] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
          </button>

          {/* 7-Language Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((o) => !o)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label={t.footer.languagesLabel}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 border border-[#111115]/15 text-[11px] tracking-[0.12em] font-semibold text-[#111115] hover:border-[#111115] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{LOCALE_META[locale].label}</span>
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.footer.languagesLabel}
                className="absolute end-0 mt-2 w-40 bg-[#F6F5F1] border border-[#111115]/20 shadow-xl py-1 z-50"
              >
                {SUPPORTED_LOCALES.map((loc) => {
                  const meta = LOCALE_META[loc];
                  const active = loc === locale;
                  return (
                    <a
                      key={loc}
                      href={`/${loc}/`}
                      role="option"
                      aria-selected={active}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectLocale(loc);
                        setLangMenuOpen(false);
                      }}
                      className={`flex items-center justify-between px-3.5 py-2 text-xs transition-colors ${
                        active
                          ? "bg-[#111115] text-[#F6F5F1] font-semibold"
                          : "text-[#111115] hover:bg-[#E7E3D9]"
                      }`}
                    >
                      <span>{meta.nativeName}</span>
                      <span className="font-mono-code text-[10px] opacity-70">
                        {meta.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenProjectStart}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[#111115] text-[#F6F5F1] text-[11px] tracking-[0.14em] uppercase font-medium hover:bg-[#5B4AE3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.nav.startProject}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 border border-[#111115]/20 text-[#111115] hover:bg-[#111115] hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F6F5F1] border-t border-[#111115]/10 px-6 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-xs tracking-[0.14em] uppercase font-medium border-b border-[#111115]/10"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenProjectStart();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#5B4AE3] text-white text-xs tracking-[0.12em] uppercase cursor-pointer"
            >
              <span>{t.nav.startProject}</span>
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111115]/20 text-xs cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#111115]/20 text-xs cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{t.nav.replayIntro}</span>
            </button>
            <a
              href={buildWhatsAppUrl("Hello EN EDITIONS, I would like to start a creative project.") || WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111115] text-white text-xs tracking-[0.12em] uppercase"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
