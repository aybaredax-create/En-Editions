import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Instagram,
  MessageCircle,
  Volume2,
  VolumeX,
} from "lucide-react";
import { INSTAGRAM_URL, buildWhatsAppUrl } from "../data/studioData";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
  type StudioTranslations,
} from "../i18n";
import { trackEvent } from "../utils/analytics";
import { BrandWordmark } from "./BrandMarks";

interface VisualWorldAndContactProps {
  t: StudioTranslations;
  locale: Locale;
  onSelectLocale: (next: Locale) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  selectedPackageNote?: string | null;
}

export function VisualWorldAndContact({
  t,
  locale,
  onSelectLocale,
  soundOn,
  onToggleSound,
  selectedPackageNote,
}: VisualWorldAndContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brand, setBrand] = useState("");
  const [projectType, setProjectType] = useState(t.contact.projectTypes[0]);
  const [preferredLanguage, setPreferredLanguage] = useState(
    LOCALE_META[locale].nativeName
  );
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setProjectType(t.contact.projectTypes[0]);
    setPreferredLanguage(LOCALE_META[locale].nativeName);
  }, [locale, t.contact.projectTypes]);

  useEffect(() => {
    if (!selectedPackageNote) return;
    setMessage((prev) =>
      prev.trim() ? `${selectedPackageNote}\n\n${prev}` : `${selectedPackageNote}\n\n`
    );
  }, [selectedPackageNote]);

  const buildFormWhatsAppUrl = () => {
    const lines = [
      `Merhaba EN EDITIONS By Eda,`,
      name ? `Ad Soyad: ${name}` : "",
      brand ? `Marka: ${brand}` : "",
      email ? `E-posta: ${email}` : "",
      projectType ? `Kapsam / Alan: ${projectType}` : "",
      preferredLanguage ? `Dil: ${preferredLanguage}` : "",
      message ? `Not: ${message}` : "",
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join("\n"));
  };

  const handleWhatsAppLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setValidationError(null);
    if (name.trim() && email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      e.preventDefault();
      setValidationError(t.contact.validationEmail);
      return;
    }
    trackEvent("whatsapp_click", {
      source: "contact_form_handoff",
      locale,
      project_type: projectType,
    });
  };

  return (
    <>
      {/* PROJE BAŞLAT / İLETİŞİM (Deep Dark Plum Luxury Surface, Direct Working WhatsApp Flow) */}
      <section
        id="contact"
        className="bg-[#180923] text-[#FAF6EE] py-16 lg:py-24 border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
                {t.contact.kicker}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#EADFF2]/75 leading-relaxed max-w-md">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="border-t border-white/12 pt-8 space-y-6">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#D4CFC6]/50 uppercase mb-2">
                  {t.contact.studioLabel}
                </p>
                <BrandWordmark
                  tone="light"
                  className="h-6 sm:h-7 w-auto"
                  alt="EN EDITIONS"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-[#D4CFC6]/50 uppercase">
                    {t.contact.whatsappLabel}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      "Merhaba EN EDITIONS By Eda, yeni bir proje görüşmek istiyorum."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    onClick={() =>
                      trackEvent("whatsapp_click", { source: "contact_info" })
                    }
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#F2EFE9] hover:text-[#B81D2B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>+90 543 933 69 16</span>
                  </a>
                </div>

                <div>
                  <p className="text-[10px] tracking-[0.2em] text-[#D4CFC6]/50 uppercase">
                    {t.contact.instagramLabel}
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#F2EFE9] hover:text-[#B81D2B] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>@eneditions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-s border-white/12 pt-8 lg:pt-0 lg:ps-12">
            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/60 mb-2"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-0 py-2.5 bg-transparent border-b border-white/20 text-sm text-[#F2EFE9] placeholder:text-white/30 focus:outline-none focus:border-[#B81D2B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/60 mb-2"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-0 py-2.5 bg-transparent border-b border-white/20 text-sm text-[#F2EFE9] placeholder:text-white/30 focus:outline-none focus:border-[#B81D2B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label
                    htmlFor="contact-brand"
                    className="block text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/60 mb-2"
                  >
                    {t.contact.brandLabel}
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder={t.contact.brandPlaceholder}
                    className="w-full px-0 py-2.5 bg-transparent border-b border-white/20 text-sm text-[#F2EFE9] placeholder:text-white/30 focus:outline-none focus:border-[#B81D2B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/60 mb-2"
                  >
                    {t.contact.projectTypeLabel}
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-0 py-2.5 bg-[#180923] border-b border-white/20 text-sm text-[#FAF6EE] focus:outline-none focus:border-[#B81D2B]"
                  >
                    {t.contact.projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#1E0C2A]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-lang"
                    className="block text-[10px] tracking-[0.18em] uppercase text-[#EADFF2]/60 mb-2"
                  >
                    {t.contact.preferredLangLabel}
                  </label>
                  <select
                    id="contact-lang"
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value)}
                    className="w-full px-0 py-2.5 bg-[#180923] border-b border-white/20 text-sm text-[#FAF6EE] focus:outline-none focus:border-[#B81D2B]"
                  >
                    {SUPPORTED_LOCALES.map((loc) => (
                      <option
                        key={loc}
                        value={LOCALE_META[loc].nativeName}
                        className="bg-[#1E0C2A]"
                      >
                        {LOCALE_META[loc].nativeName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/60 mb-2"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-0 py-2.5 bg-transparent border-b border-white/20 text-sm text-[#F2EFE9] placeholder:text-white/30 focus:outline-none focus:border-[#B81D2B]"
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs text-[#E57373]">
                  {validationError}
                </p>
              )}

              <div className="pt-2">
                <a
                  href={buildFormWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppLinkClick}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#B81D2B] text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#991521] transition-colors"
                >
                  <span>{t.contact.sendWhatsAppBtn}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* DEEP PLUM LUXURY FOOTER — Exact Ref 1 EN EDITIONS wordmark, clean minimal bottom-right EN EDITIONS BY EDA + short bio */}
      <footer className="bg-[#11061A] text-[#FAF6EE] border-t border-white/10 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10 items-start">
            {/* Prominent Exact Reference 1 Typography Logo */}
            <div className="lg:col-span-4 space-y-5">
              <BrandWordmark
                tone="light"
                className="h-9 sm:h-11 w-auto"
                alt="EN EDITIONS"
              />
              <div>
                <button
                  type="button"
                  onClick={onToggleSound}
                  aria-label={soundOn ? t.nav.soundOn : t.nav.soundOff}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#D4CFC6]/65 hover:text-white transition-colors cursor-pointer"
                >
                  {soundOn ? (
                    <Volume2 className="w-3.5 h-3.5 text-[#B81D2B]" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
                </button>
              </div>
            </div>

            {/* Clean Sections Navigation (no dot bullets) */}
            <div className="lg:col-span-3">
              <p className="text-[10px] tracking-[0.24em] text-[#D4CFC6]/45 uppercase mb-4">
                {t.footer.navigationLabel}
              </p>
              <nav
                aria-label={t.footer.navigationLabel}
                className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs tracking-[0.08em]"
              >
                <a href="#creative-world" className="text-[#D4CFC6]/75 hover:text-white">
                  {t.nav.creativeWorld}
                </a>
                <a href="#selected-work" className="text-[#D4CFC6]/75 hover:text-white">
                  {t.nav.selectedWork}
                </a>
                <a href="#social-archive" className="text-[#D4CFC6]/75 hover:text-white">
                  {t.nav.socialArchive}
                </a>
                <a href="#websites" className="text-[#D4CFC6]/75 hover:text-white">
                  {t.nav.liveProjects}
                </a>
                <a href="#packages" className="text-[#D4CFC6]/75 hover:text-white">
                  {t.nav.packages}
                </a>
                <a href="#contact" className="text-[#D4CFC6]/75 hover:text-white">
                  {t.nav.contact}
                </a>
              </nav>
            </div>

            {/* Minimal Language Selector */}
            <div className="lg:col-span-2">
              <p className="text-[10px] tracking-[0.24em] text-[#D4CFC6]/45 uppercase mb-4">
                {t.footer.languagesLabel}
              </p>
              <div className="flex flex-wrap gap-3 text-xs">
                {SUPPORTED_LOCALES.map((loc) => (
                  <a
                    key={loc}
                    href={`/${loc}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLocale(loc);
                    }}
                    className={`pb-0.5 border-b transition-colors ${
                      loc === locale
                        ? "text-[#F2EFE9] border-[#B81D2B] font-medium"
                        : "text-[#D4CFC6]/55 border-transparent hover:text-white"
                    }`}
                  >
                    {LOCALE_META[loc].label}
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Channels */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-[10px] tracking-[0.24em] text-[#D4CFC6]/45 uppercase mb-4">
                {t.footer.connectLabel}
              </p>
              <div className="flex flex-col gap-3 text-xs tracking-[0.1em]">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-[#D4CFC6]/80 hover:text-white transition-colors"
                >
                  <span>@eneditions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Merhaba EN EDITIONS By Eda, bir proje hakkında görüşmek istiyorum."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  onClick={() => trackEvent("whatsapp_click", { source: "footer" })}
                  className="inline-flex items-center gap-2 text-[#D4CFC6]/80 hover:text-white transition-colors"
                >
                  <span>+90 543 933 69 16</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Minimal Bottom Row — Concise short bio + quiet bottom-right EN EDITIONS BY EDA signature (zero titles) */}
          <div className="pt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-[11px] leading-relaxed text-[#D4CFC6]/50 max-w-xl">
              {t.footer.shortBio}
            </p>
            <span className="text-[10px] tracking-[0.26em] uppercase text-[#D4CFC6]/65 whitespace-nowrap">
              {t.footer.signature}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
