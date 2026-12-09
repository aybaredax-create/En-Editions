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
  nav: {
    creativeWorld: string;
    photography: string;
    selectedWork: string;
    stopMotion: string;
    liveProjects: string;
    packages: string;
    about: string;
    contact: string;
    startProject: string;
    soundOn: string;
    soundOff: string;
    replayIntro: string;
  };
  opening: {
    skip: string;
    enterStudio: string;
    soundPrompt: string;
    signature: string;
    scenes: string[];
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
  };
  manifesto: {
    kicker: string;
    statement: string;
    pillars: string[];
  };
  creativeWorld: {
    kicker: string;
    title: string;
    subtitle: string;
    inspectCta: string;
    inquireService: string;
    services: {
      index: string;
      title: string;
      summary: string;
      deliverables: string;
    }[];
  };
  photography: {
    kicker: string;
    title: string;
    subtitle: string;
    aiSectionLabel: string;
    aiTitle: string;
    aiDescription: string;
    aiCapabilities: string[];
    proSectionLabel: string;
    proTitle: string;
    proDescription: string;
    proCapabilities: string[];
    proItems: {
      title: string;
      genre: string;
    }[];
    inquireCta: string;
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
  stopMotion: {
    kicker: string;
    title: string;
    subtitle: string;
    stages: {
      index: string;
      shortLabel: string;
      title: string;
      subtitle: string;
      description: string;
      notes: string[];
    }[];
    scrubberLabel: string;
    playFrames: string;
    pauseFrames: string;
    beforeAfter: string;
    rawRig: string;
    cleanPlate: string;
    fullscreen: string;
    prevStage: string;
    nextStage: string;
  };
  liveWebsites: {
    kicker: string;
    title: string;
    dragHint: string;
    openExternal: string;
  };
  studioIntro: {
    kicker: string;
    title: string;
    biography: string;
    credentials: string[];
  };
  packages: {
    kicker: string;
    title: string;
    note: string;
    requestQuote: string;
    customProminentLabel: string;
    customTitle: string;
    customDescription: string;
    customSelectedPrefix: string;
    customEmpty: string;
    customCta: string;
    tiers: {
      id: string;
      name: string;
      subtitle: string;
      items: string[];
      whatsappMessage: string;
      featured?: boolean;
    }[];
    customOptions: string[];
  };
  projectModal: {
    kicker: string;
    title: string;
    subtitle: string;
    continueContact: string;
    continueWhatsApp: string;
    close: string;
  };
  eni: {
    name: string;
    subtitle: string;
    demoBadge: string;
    demoNotice: string;
    welcome: string;
    starters: string[];
    placeholder: string;
    thinking: string;
    briefTitle: string;
    openWhatsApp: string;
    retry: string;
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
    webhookNotice: string;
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
    submitBtn: string;
    submittingBtn: string;
    sendWhatsAppBtn: string;
    checkBackendBtn: string;
    validationRequired: string;
    validationEmail: string;
    successMessage: string;
    projectTypes: string[];
  };
  footer: {
    tagline: string;
    navigationLabel: string;
    connectLabel: string;
    languagesLabel: string;
    closingLine: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}
