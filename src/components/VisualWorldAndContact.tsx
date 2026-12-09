import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Instagram,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
  Volume2,
  VolumeX,
  Play,
} from "lucide-react";
import { INSTAGRAM_URL, buildWhatsAppUrl } from "../data/studioData";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
  type StudioTranslations,
} from "../i18n";
import { trackEvent } from "../utils/analytics";

interface VisualWorldAndContactProps {
  t: StudioTranslations;
  locale: Locale;
  onSelectLocale: (next: Locale) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onReplayIntro: () => void;
  selectedPackageNote?: string | null;
}

export function VisualWorldAndContact({
  t,
  locale,
  onSelectLocale,
  soundOn,
  onToggleSound,
  onReplayIntro,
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
  const [webhookConfigured, setWebhookConfigured] = useState<boolean | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "success" | "unconfigured" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    setProjectType(t.contact.projectTypes[0]);
    setPreferredLanguage(LOCALE_META[locale].nativeName);
  }, [locale, t.contact.projectTypes]);

  useEffect(() => {
    if (!selectedPackageNote) return;
    setMessage((prev) =>
      prev.trim()
        ? prev
        : `${selectedPackageNote}\n\n`
    );
  }, [selectedPackageNote]);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => res.json())
      .then((data) => {
        setWebhookConfigured(Boolean(data?.contactWebhookConfigured));
      })
      .catch(() => setWebhookConfigured(false));
  }, []);

  const buildFormWhatsAppUrl = () => {
    const lines = [
      `Hello EN EDITIONS BY EDA,`,
      name ? `Name: ${name}` : "",
      brand ? `Brand: ${brand}` : "",
      email ? `Email: ${email}` : "",
      projectType ? `Project Type: ${projectType}` : "",
      preferredLanguage ? `Preferred Language: ${preferredLanguage}` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join("\n"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setSubmitState({
        type: "error",
        text: t.contact.validationRequired,
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubmitState({
        type: "error",
        text: t.contact.validationEmail,
      });
      return;
    }

    trackEvent("contact_form_attempt", {
      locale,
      project_type: projectType,
    });

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          brand,
          email,
          projectType,
          preferredLanguage,
          description: message,
        }),
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setSubmitState({
          type: "success",
          text: t.contact.successMessage,
        });
        setName("");
        setBrand("");
        setEmail("");
        setMessage("");
      } else if (data?.mode === "unconfigured") {
        setSubmitState({
          type: "unconfigured",
          text: t.contact.webhookNotice,
        });
      } else {
        setSubmitState({
          type: "error",
          text: data?.error || t.contact.webhookNotice,
        });
      }
    } catch {
      setSubmitState({
        type: "error",
        text: t.contact.webhookNotice,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* SECTION 12: CONTACT EXPERIENCE */}
      <section
        id="contact"
        className="bg-[#F6F5F1] text-[#111115] py-20 lg:py-28 border-t border-[#111115]/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <p className="text-xs tracking-[0.24em] text-[#6E6A63] uppercase mb-3">
                {t.contact.kicker}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-balance">
                {t.contact.title}
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#57534C] leading-relaxed max-w-md">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="border-t border-[#111115]/15 pt-8 space-y-6">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-[#6E6A63] uppercase">
                  {t.contact.studioLabel}
                </p>
                <p className="font-editorial text-2xl mt-1">EN EDITIONS BY EDA</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] tracking-[0.18em] text-[#6E6A63] uppercase">
                    {t.contact.whatsappLabel}
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello EN EDITIONS, I would like to start a creative project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    onClick={() =>
                      trackEvent("whatsapp_click", { source: "contact_info" })
                    }
                    className="mt-1 inline-flex items-center gap-2 text-base font-medium hover:text-[#5B4AE3] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>+90 543 933 69 16</span>
                  </a>
                </div>

                <div>
                  <p className="text-[11px] tracking-[0.18em] text-[#6E6A63] uppercase">
                    {t.contact.instagramLabel}
                  </p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-1 inline-flex items-center gap-2 text-base font-medium hover:text-[#5B4AE3] transition-colors"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    <span>@eneditions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-s border-[#111115]/15 pt-8 lg:pt-0 lg:ps-12">
            {webhookConfigured === false && (
              <div className="mb-6 pb-4 border-b border-[#111115]/15 text-xs text-[#57534C] flex items-start gap-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#5B4AE3]" />
                <span>{t.contact.webhookNotice}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-4 py-3 bg-white border border-[#111115]/15 text-sm focus:outline-none focus:border-[#5B4AE3]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full px-4 py-3 bg-white border border-[#111115]/15 text-sm focus:outline-none focus:border-[#5B4AE3]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="contact-brand"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                  >
                    {t.contact.brandLabel}
                  </label>
                  <input
                    id="contact-brand"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder={t.contact.brandPlaceholder}
                    className="w-full px-4 py-3 bg-white border border-[#111115]/15 text-sm focus:outline-none focus:border-[#5B4AE3]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                  >
                    {t.contact.projectTypeLabel}
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#111115]/15 text-sm focus:outline-none focus:border-[#5B4AE3]"
                  >
                    {t.contact.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-lang"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                  >
                    {t.contact.preferredLangLabel}
                  </label>
                  <select
                    id="contact-lang"
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#111115]/15 text-sm focus:outline-none focus:border-[#5B4AE3]"
                  >
                    {SUPPORTED_LOCALES.map((loc) => (
                      <option key={loc} value={LOCALE_META[loc].nativeName}>
                        {LOCALE_META[loc].nativeName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] mb-2"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-4 py-3 bg-white border border-[#111115]/15 text-sm focus:outline-none focus:border-[#5B4AE3]"
                />
              </div>

              {submitState && (
                <div
                  role="status"
                  className={`p-4 border text-xs leading-relaxed flex items-start gap-2.5 ${
                    submitState.type === "success"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                      : "bg-[#EAE7DF] border-[#111115]/20 text-[#111115]"
                  }`}
                >
                  {submitState.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#5B4AE3]" />
                  )}
                  <span>{submitState.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {webhookConfigured && (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3.5 bg-[#111115] text-[#F6F5F1] text-xs tracking-[0.16em] font-semibold hover:bg-[#5B4AE3] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? t.contact.submittingBtn : t.contact.submitBtn}
                  </button>
                )}

                <a
                  href={buildFormWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "contact_form_handoff" })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#5B4AE3] text-white text-xs tracking-[0.16em] font-semibold hover:bg-[#111115] transition-colors"
                >
                  <span>{t.contact.sendWhatsAppBtn}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>

                {!webhookConfigured && (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-3.5 border border-[#111115]/25 text-xs tracking-[0.14em] font-medium hover:bg-[#EAE7DF] transition-colors cursor-pointer"
                  >
                    {t.contact.checkBackendBtn}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 13: FOOTER (ZERO DOT BULLETS) */}
      <footer className="bg-[#0B0B0D] text-[#F6F5F1] border-t border-white/10 pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-editorial text-4xl sm:text-5xl tracking-tight">
                EN EDITIONS
              </p>
              <p className="text-xs tracking-[0.22em] text-white/60 uppercase">
                {t.footer.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-[11px] tracking-[0.14em] hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
                </button>
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-[11px] tracking-[0.14em] hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{t.nav.replayIntro}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] tracking-[0.18em] text-white/45 uppercase mb-4">
                {t.footer.navigationLabel}
              </p>
              <nav
                aria-label={t.footer.navigationLabel}
                className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs tracking-[0.1em]"
              >
                <a href="#creative-world" className="text-white/75 hover:text-white">
                  {t.nav.creativeWorld}
                </a>
                <a href="#photography" className="text-white/75 hover:text-white">
                  {t.nav.photography}
                </a>
                <a href="#selected-work" className="text-white/75 hover:text-white">
                  {t.nav.selectedWork}
                </a>
                <a href="#stop-motion" className="text-white/75 hover:text-white">
                  {t.nav.stopMotion}
                </a>
                <a href="#live-projects" className="text-white/75 hover:text-white">
                  {t.nav.liveProjects}
                </a>
                <a href="#packages" className="text-white/75 hover:text-white">
                  {t.nav.packages}
                </a>
                <a href="#about" className="text-white/75 hover:text-white">
                  {t.nav.about}
                </a>
                <a href="#contact" className="text-white/75 hover:text-white">
                  {t.nav.contact}
                </a>
              </nav>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[11px] tracking-[0.18em] text-white/45 uppercase mb-4">
                {t.footer.languagesLabel}
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {SUPPORTED_LOCALES.map((loc) => (
                  <a
                    key={loc}
                    href={`/${loc}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLocale(loc);
                    }}
                    className={`px-2 py-1 border transition-colors ${
                      loc === locale
                        ? "bg-white text-black border-white font-semibold"
                        : "border-white/20 text-white/75 hover:border-white"
                    }`}
                  >
                    {LOCALE_META[loc].label}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-[11px] tracking-[0.18em] text-white/45 uppercase mb-4">
                {t.footer.connectLabel}
              </p>
              <div className="flex flex-col gap-3 text-xs tracking-[0.14em]">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-[#8E86F5] transition-colors"
                >
                  <span>INSTAGRAM / @eneditions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hello EN EDITIONS, I would like to discuss a creative project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "footer" })
                  }
                  className="inline-flex items-center gap-2 text-white/80 hover:text-[#8E86F5] transition-colors"
                >
                  <span>WHATSAPP / +90 543 933 69 16</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs tracking-[0.18em] text-white/55">
            <span>{t.footer.closingLine}</span>
            <span>EN EDITIONS BY EDA</span>
          </div>
        </div>
      </footer>
    </>
  );
}
