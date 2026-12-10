export type Locale = "tr" | "en" | "ar" | "fr" | "de" | "es" | "it";

export const DEFAULT_LOCALE: Locale = "tr";

export const SUPPORTED_LOCALES: Locale[] = [
  "tr",
  "en",
  "ar",
  "fr",
  "de",
  "es",
  "it",
];

export const LOCALE_META: Record<
  Locale,
  { code: Locale; label: string; nativeName: string; dir: "ltr" | "rtl"; hreflang: string }
> = {
  tr: { code: "tr", label: "TR", nativeName: "Türkçe", dir: "ltr", hreflang: "tr" },
  en: { code: "en", label: "EN", nativeName: "English", dir: "ltr", hreflang: "en" },
  ar: { code: "ar", label: "AR", nativeName: "العربية", dir: "rtl", hreflang: "ar" },
  fr: { code: "fr", label: "FR", nativeName: "Français", dir: "ltr", hreflang: "fr" },
  de: { code: "de", label: "DE", nativeName: "Deutsch", dir: "ltr", hreflang: "de" },
  es: { code: "es", label: "ES", nativeName: "Español", dir: "ltr", hreflang: "es" },
  it: { code: "it", label: "IT", nativeName: "Italiano", dir: "ltr", hreflang: "it" },
};

export interface StatMetricItem {
  id: string;
  prefix: string;
  value: number | null;
  suffix: string;
  label: string;
  placeholderText?: string;
  verified?: boolean;
  editable?: boolean;
}

export interface PackageHighlight {
  num: string;
  label: string;
}

export interface PackageTier {
  id: string;
  indexLabel: string;
  editorialTitle: string;
  name: string;
  subtitle: string;
  cadenceLabel: string;
  highlights: PackageHighlight[];
  deliverables: string[];
  exclusionNote?: string;
  whatsappMessage: string;
  featured?: boolean;
}

export interface StudioTranslations {
  locale: Locale;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  marqueeServices: {
    serviceId: string;
    label: string;
  }[];
  nav: {
    creativeWorld: string;
    selectedWork: string;
    socialArchive: string;
    liveProjects: string;
    packages: string;
    contact: string;
    startProject: string;
    soundOn: string;
    soundOff: string;
    menuLabel: string;
  };
  hero: {
    studioTagline: string;
    headline: string;
    servicesLine: string;
  };
  manifesto: {
    kicker: string;
    lead: string;
    body: string;
  };
  creativeWorld: {
    kicker: string;
    title: string;
    subtitle: string;
    inspectCta: string;
    inquireService: string;
    dragHint: string;
    closeDetail: string;
    services: {
      id: string;
      index: string;
      title: string;
      editionColumn: string;
      summary: string;
      detailText: string;
      tags: string[];
    }[];
  };
  selectedWork: {
    kicker: string;
    title: string;
    subtitle: string;
    openCaseStudy: string;
    directionLabel: string;
    servicesLabel: string;
    closeModal: string;
    cases: {
      id: string;
      title: string;
      category: string;
      description: string;
      direction: string;
      services: string[];
    }[];
  };
  phoneGallery: {
    kicker: string;
    title: string;
    dragHint: string;
    closeLabel: string;
  };
  liveWebsites: {
    kicker: string;
    title: string;
    dragHint: string;
  };
  packages: {
    kicker: string;
    title: string;
    note: string;
    scopeDisclaimer: string;
    requestQuote: string;
    detailToggleOpen: string;
    detailToggleClose: string;
    compareToggleOpen: string;
    compareToggleClose: string;
    compareTitle: string;
    compareSubtitle: string;
    tiers: PackageTier[];
  };
  statsStrip: {
    kicker: string;
    editButtonLabel: string;
    saveButtonLabel: string;
    cancelButtonLabel: string;
    resetButtonLabel: string;
    unverifiedLabel: string;
    editorHint: string;
    items: StatMetricItem[];
  };
  projectModal: {
    kicker: string;
    title: string;
    subtitle: string;
    categoriesTitle: string;
    packagesTitle: string;
    continueContact: string;
    continueWhatsApp: string;
    close: string;
    categories: string[];
  };
  elin: {
    name: string;
    subtitle: string;
    welcome: string;
    starters: string[];
    placeholder: string;
    thinking: string;
    briefTitle: string;
    openWhatsApp: string;
    retry: string;
    errorMissingKey: string;
    errorFallback: string;
    whatsappDirect: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    studioLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    brandLabel: string;
    brandPlaceholder: string;
    projectTypeLabel: string;
    preferredLangLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendWhatsAppBtn: string;
    validationRequired: string;
    validationEmail: string;
    projectTypes: string[];
  };
  footer: {
    navigationLabel: string;
    connectLabel: string;
    languagesLabel: string;
    signature: string;
    shortBio: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}
