import { useEffect, useState } from "react";
import { Globe, X } from "lucide-react";
import { LOCALE_META, isSupportedLocale, type Locale } from "../i18n";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { trackEvent } from "../utils/analytics";

const DISMISS_STORAGE_KEY = "en_editions_lang_banner_dismissed_v1";

function detectBrowserPreferredLocale(): Locale | null {
  if (typeof window === "undefined") return null;

  const candidates = Array.isArray(window.navigator?.languages) &&
    window.navigator.languages.length > 0
    ? window.navigator.languages
    : window.navigator?.language
    ? [window.navigator.language]
    : [];

  for (const raw of candidates) {
    const base = raw.toLowerCase().split("-")[0];
    if (isSupportedLocale(base)) {
      return base;
    }
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Europe/Rome")) return "it";
    if (tz.includes("Europe/Paris")) return "fr";
    if (tz.includes("Europe/Berlin") || tz.includes("Europe/Zurich") || tz.includes("Europe/Vienna")) return "de";
    if (tz.includes("Europe/Madrid")) return "es";
    if (tz.includes("Asia/Dubai") || tz.includes("Asia/Riyadh") || tz.includes("Asia/Qatar")) return "ar";
    if (tz.includes("Europe/London") || tz.includes("America/New_York") || tz.includes("America/Los_Angeles")) return "en";
    if (tz.includes("Europe/Istanbul")) return "tr";
  } catch {
    // Ignore Intl errors
  }

  return null;
}

interface LanguageSuggestionBannerProps {
  currentLocale: Locale;
  onAcceptLocale: (next: Locale) => void;
}

export function LanguageSuggestionBanner({
  currentLocale,
  onAcceptLocale,
}: LanguageSuggestionBannerProps) {
  const [suggestedLocale, setSuggestedLocale] = useState<Locale | null>(null);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(DISMISS_STORAGE_KEY);
      if (dismissed) return;
    } catch {
      // Ignore storage blocks
    }

    const detected = detectBrowserPreferredLocale();
    if (detected && detected !== currentLocale) {
      setSuggestedLocale(detected);
    } else {
      setSuggestedLocale(null);
    }
  }, [currentLocale]);

  if (!suggestedLocale) return null;

  const targetMeta = LOCALE_META[suggestedLocale];
  const bannerCopy = SEO_UI_COPY[suggestedLocale];

  const handleDismiss = () => {
    setSuggestedLocale(null);
    trackEvent("language_banner_dismiss", {
      current_locale: currentLocale,
      suggested_locale: suggestedLocale,
    });
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, currentLocale);
    } catch {
      // Ignore storage blocks
    }
  };

  const handleAccept = () => {
    const next = suggestedLocale;
    setSuggestedLocale(null);
    trackEvent("language_banner_accept", {
      from_locale: currentLocale,
      to_locale: next,
    });
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, next);
    } catch {
      // Ignore storage blocks
    }
    onAcceptLocale(next);
  };

  return (
    <aside
      aria-label={bannerCopy.languageBannerTitle}
      className="fixed bottom-20 sm:bottom-4 start-4 end-4 sm:end-auto z-40 sm:max-w-sm bg-[#10101A]/95 backdrop-blur-md border border-white/18 text-[#FAF6EE] p-4 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Globe className="w-4 h-4 text-[#C4B3D6] shrink-0 mt-0.5" />
          <div className="space-y-2.5">
            <p className="text-xs leading-relaxed text-[#FAF6EE]/90">
              {bannerCopy.languageBannerTitle}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAccept}
                className="px-3 py-1.5 bg-[#B81D2B] text-white text-[10px] tracking-[0.16em] uppercase font-medium hover:bg-[#991521] transition-colors cursor-pointer"
              >
                {targetMeta.nativeName}
              </button>
              <button
                type="button"
                onClick={handleDismiss}
                className="px-2.5 py-1.5 border border-white/18 text-[10px] tracking-[0.14em] uppercase text-[#D4CFC6]/80 hover:text-white transition-colors cursor-pointer"
              >
                {bannerCopy.languageBannerDismiss}
              </button>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={bannerCopy.languageBannerDismiss}
          className="p-1 text-white/50 hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
