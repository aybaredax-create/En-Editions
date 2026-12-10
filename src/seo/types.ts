import type { Locale } from "../i18n/types";

export interface LocalizedText {
  tr: string;
  en: string;
  it: string;
  ar: string;
  fr: string;
  de: string;
  es: string;
}

export interface LocalizedList {
  tr: string[];
  en: string[];
  it: string[];
  ar: string[];
  fr: string[];
  de: string[];
  es: string[];
}

export interface ServiceFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceSeoPage {
  slug: string;
  index: string;
  disciplineId: string;
  title: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  h1: LocalizedText;
  lead: LocalizedText;
  primaryKeyword: LocalizedText;
  targetKeywords: LocalizedList;
  needSolvedTitle: LocalizedText;
  needSolvedBody: LocalizedText;
  scopeTitle: LocalizedText;
  scopeItems: LocalizedList;
  processTitle: LocalizedText;
  processSteps: LocalizedList;
  deliverableSummary: LocalizedText;
  faqs: ServiceFaqItem[];
  relatedServiceSlugs: string[];
  relatedWorkSlugs: string[];
  relatedInsightSlugs: string[];
  ctaText: LocalizedText;
  previewImage: string;
}

export interface InsightSectionBlock {
  heading: LocalizedText;
  body: LocalizedText;
}

export interface InsightSeoArticle {
  slug: string;
  category: LocalizedText;
  publishDate: string;
  readingMinutes: number;
  title: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  excerpt: LocalizedText;
  keyTakeaways: LocalizedList;
  sections: InsightSectionBlock[];
  relatedServiceSlugs: string[];
  relatedWorkSlugs: string[];
  coverImage: string;
}

export interface PortfolioWorkPage {
  slug: string;
  caseId: string;
  title: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  category: LocalizedText;
  sector: LocalizedText;
  summary: LocalizedText;
  objective: LocalizedText;
  creativeApproach: LocalizedText;
  productionProcess: LocalizedText;
  disciplines: LocalizedList;
  images: string[];
  relatedServiceSlugs: string[];
}

export interface InternationalMarketPage {
  slug: string;
  countryCode: string;
  regionLabel: LocalizedText;
  h1: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  heroSummary: LocalizedText;
  marketContextHeading: LocalizedText;
  marketContextBody: LocalizedText;
  clientDemandsHeading: LocalizedText;
  clientDemands: LocalizedList;
  remoteCollabNote: LocalizedText;
  priorityServiceSlugs: string[];
  targetKeywords: string[];
}

export type StudioRouteKind =
  | "home"
  | "services-hub"
  | "service"
  | "insights-hub"
  | "insight"
  | "work-hub"
  | "work"
  | "markets-hub"
  | "market"
  | "not-found";

export interface ParsedStudioRoute {
  locale: Locale;
  kind: StudioRouteKind;
  slug?: string;
  isRoot: boolean;
  isKnownRoute: boolean;
  subPath: string;
}
