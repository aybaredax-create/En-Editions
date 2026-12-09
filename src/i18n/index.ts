import {
  AR_TRANSLATIONS,
  EN_TRANSLATIONS,
  TR_TRANSLATIONS,
} from "./locales/en_tr_ar";
import {
  DE_TRANSLATIONS,
  ES_TRANSLATIONS,
  FR_TRANSLATIONS,
  IT_TRANSLATIONS,
} from "./locales/eu";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  type Locale,
  type StudioTranslations,
} from "./types";

export * from "./types";

export const TRANSLATIONS: Record<Locale, StudioTranslations> = {
  tr: TR_TRANSLATIONS,
  en: EN_TRANSLATIONS,
  ar: AR_TRANSLATIONS,
  fr: FR_TRANSLATIONS,
  de: DE_TRANSLATIONS,
  es: ES_TRANSLATIONS,
  it: IT_TRANSLATIONS,
};

export function isSupportedLocale(value: string | undefined | null): value is Locale {
  if (!value) return false;
  return (SUPPORTED_LOCALES as string[]).includes(value.toLowerCase());
}

export function getLocaleFromPathname(pathname: string): {
  locale: Locale;
  isRoot: boolean;
  isKnownRoute: boolean;
} {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") {
    // First-visit default language is Turkish
    return { locale: DEFAULT_LOCALE, isRoot: true, isKnownRoute: true };
  }
  const segments = clean.split("/").filter(Boolean);
  if (segments.length === 1 && isSupportedLocale(segments[0])) {
    return {
      locale: segments[0].toLowerCase() as Locale,
      isRoot: false,
      isKnownRoute: true,
    };
  }
  return { locale: DEFAULT_LOCALE, isRoot: false, isKnownRoute: false };
}

export function getLocaleMeta(locale: Locale) {
  return LOCALE_META[locale];
}
