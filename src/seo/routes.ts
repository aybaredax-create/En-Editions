import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  isSupportedLocale,
  type Locale,
} from "../i18n/index";
import type { ParsedStudioRoute } from "./types";
import { SEO_SERVICES, findServiceBySlug } from "./data/servicesData";
import { SEO_INSIGHTS, findInsightBySlug } from "./data/insightsData";
import {
  SEO_MARKETS,
  SEO_WORK_CASES,
  findMarketBySlug,
  findWorkBySlug,
} from "./data/workAndMarketsData";

export function normalizePathname(pathname: string): string {
  const withoutQuery = pathname.split("?")[0].split("#")[0];
  const collapsed = withoutQuery.replace(/\/+/g, "/");
  if (collapsed === "" || collapsed === "/") return "/";
  return collapsed.replace(/\/+$/, "");
}

export function parseStudioRoute(pathname: string): ParsedStudioRoute {
  const clean = normalizePathname(pathname);
  if (clean === "/") {
    return {
      locale: DEFAULT_LOCALE,
      kind: "home",
      isRoot: true,
      isKnownRoute: true,
      subPath: "",
    };
  }

  const segments = clean.split("/").filter(Boolean);
  if (segments.length === 0 || !isSupportedLocale(segments[0])) {
    return {
      locale: DEFAULT_LOCALE,
      kind: "not-found",
      isRoot: false,
      isKnownRoute: false,
      subPath: "",
    };
  }

  const locale = segments[0].toLowerCase() as Locale;

  if (segments.length === 1) {
    return {
      locale,
      kind: "home",
      isRoot: false,
      isKnownRoute: true,
      subPath: "",
    };
  }

  const section = segments[1].toLowerCase();
  const slug = segments[2]?.toLowerCase();

  if (segments.length === 2) {
    if (section === "services") {
      return {
        locale,
        kind: "services-hub",
        isRoot: false,
        isKnownRoute: true,
        subPath: "services/",
      };
    }
    if (section === "insights") {
      return {
        locale,
        kind: "insights-hub",
        isRoot: false,
        isKnownRoute: true,
        subPath: "insights/",
      };
    }
    if (section === "work") {
      return {
        locale,
        kind: "work-hub",
        isRoot: false,
        isKnownRoute: true,
        subPath: "work/",
      };
    }
    if (section === "markets") {
      return {
        locale,
        kind: "markets-hub",
        isRoot: false,
        isKnownRoute: true,
        subPath: "markets/",
      };
    }
    return {
      locale,
      kind: "not-found",
      isRoot: false,
      isKnownRoute: false,
      subPath: "",
    };
  }

  if (segments.length === 3 && slug) {
    if (section === "services" && findServiceBySlug(slug)) {
      return {
        locale,
        kind: "service",
        slug,
        isRoot: false,
        isKnownRoute: true,
        subPath: `services/${slug}/`,
      };
    }
    if (section === "insights" && findInsightBySlug(slug)) {
      return {
        locale,
        kind: "insight",
        slug,
        isRoot: false,
        isKnownRoute: true,
        subPath: `insights/${slug}/`,
      };
    }
    if (section === "work" && findWorkBySlug(slug)) {
      return {
        locale,
        kind: "work",
        slug,
        isRoot: false,
        isKnownRoute: true,
        subPath: `work/${slug}/`,
      };
    }
    if (section === "markets" && findMarketBySlug(slug)) {
      return {
        locale,
        kind: "market",
        slug,
        isRoot: false,
        isKnownRoute: true,
        subPath: `markets/${slug}/`,
      };
    }
  }

  return {
    locale,
    kind: "not-found",
    isRoot: false,
    isKnownRoute: false,
    subPath: "",
  };
}

export function buildLocalizedRoute(locale: Locale, subPath = ""): string {
  const cleanSub = subPath.replace(/^\/+/, "");
  if (!cleanSub) return `/${locale}/`;
  return cleanSub.endsWith("/") ? `/${locale}/${cleanSub}` : `/${locale}/${cleanSub}/`;
}

export interface SitemapRouteEntry {
  subPath: string;
  priority: string;
  changefreq: "weekly" | "monthly";
}

export function getAllCanonicalSubPaths(): SitemapRouteEntry[] {
  const entries: SitemapRouteEntry[] = [
    { subPath: "", priority: "1.0", changefreq: "weekly" },
    { subPath: "services/", priority: "0.9", changefreq: "weekly" },
    { subPath: "insights/", priority: "0.85", changefreq: "weekly" },
    { subPath: "work/", priority: "0.85", changefreq: "monthly" },
    { subPath: "markets/", priority: "0.85", changefreq: "monthly" },
  ];

  for (const s of SEO_SERVICES) {
    entries.push({
      subPath: `services/${s.slug}/`,
      priority: "0.9",
      changefreq: "weekly",
    });
  }
  for (const a of SEO_INSIGHTS) {
    entries.push({
      subPath: `insights/${a.slug}/`,
      priority: "0.8",
      changefreq: "monthly",
    });
  }
  for (const w of SEO_WORK_CASES) {
    entries.push({
      subPath: `work/${w.slug}/`,
      priority: "0.8",
      changefreq: "monthly",
    });
  }
  for (const m of SEO_MARKETS) {
    entries.push({
      subPath: `markets/${m.slug}/`,
      priority: "0.8",
      changefreq: "monthly",
    });
  }

  return entries;
}

export function generateMultilingualSitemapXml(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const subPaths = getAllCanonicalSubPaths();
  const blocks: string[] = [];

  for (const entry of subPaths) {
    const xDefault = `${cleanOrigin}${buildLocalizedRoute(DEFAULT_LOCALE, entry.subPath)}`;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefault}" />`,
      ...SUPPORTED_LOCALES.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[alt].hreflang}" href="${cleanOrigin}${buildLocalizedRoute(alt, entry.subPath)}" />`
      ),
    ].join("\n");

    for (const loc of SUPPORTED_LOCALES) {
      const locUrl = `${cleanOrigin}${buildLocalizedRoute(loc, entry.subPath)}`;
      const locPriority =
        entry.subPath === ""
          ? loc === DEFAULT_LOCALE || loc === "en"
            ? "1.0"
            : "0.9"
          : entry.priority;

      blocks.push(
        `  <url>\n    <loc>${locUrl}</loc>\n${alternates}\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${locPriority}</priority>\n  </url>`
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${blocks.join("\n")}\n</urlset>\n`;
}
