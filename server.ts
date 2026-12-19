import express, { type Request, type Response } from "express";
import dotenv from "dotenv";
import http from "http";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  TRANSLATIONS,
  isSupportedLocale,
  type Locale,
} from "./src/i18n/index.ts";
import {
  buildLocalizedRoute,
  generateMultilingualSitemapXml,
  parseStudioRoute,
} from "./src/seo/routes.ts";
import {
  buildSchemaOrgGraph,
  resolveRouteMetadata,
} from "./src/seo/structuredData.ts";
import { SEO_SERVICES, findServiceBySlug } from "./src/seo/data/servicesData.ts";
import { SEO_INSIGHTS, findInsightBySlug } from "./src/seo/data/insightsData.ts";
import {
  SEO_MARKETS,
  SEO_WORK_CASES,
  findMarketBySlug,
  findWorkBySlug,
} from "./src/seo/data/workAndMarketsData.ts";
import { SEO_UI_COPY } from "./src/seo/uiLabels.ts";
import type { ParsedStudioRoute } from "./src/seo/types.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_EMBED_HOSTS = new Set([
  "yoga-mat-turkiye-byeda.vercel.app",
  "poimio-website.vercel.app",
  "yapay-zek-n-n-i-ini-elinden-almak.ai.studio",
]);

interface AnalyticsEventRecord {
  event: string;
  path: string;
  params: Record<string, unknown>;
  ts: string;
}

const analyticsRingBuffer: AnalyticsEventRecord[] = [];
const ANALYTICS_MAX_RECORDS = 250;

function hasValidGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== "MY_GEMINI_API_KEY");
}

function getContactWebhookUrl(): URL | null {
  const raw = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host === "169.254.169.254"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function resolveRequestOrigin(req: Request): string {
  const siteUrl = process.env.SITE_URL?.trim();
  if (siteUrl) {
    try {
      const parsed = new URL(siteUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {
      // fall through
    }
  }

  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== "MY_APP_URL") {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {
      // fall through
    }
  }

  const forwardedProto = req.headers["x-forwarded-proto"];
  const rawProto = Array.isArray(forwardedProto)
    ? forwardedProto[0]
    : forwardedProto || req.protocol || "http";
  const proto = rawProto.split(",")[0].trim() === "https" ? "https" : "http";
  const host = (req.get("host") || `localhost:${PORT}`).replace(/[^a-zA-Z0-9.\-:]/g, "");
  return `${proto}://${host}`;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeTrackingId(raw: string | undefined, pattern: RegExp): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || !pattern.test(trimmed)) return null;
  return trimmed;
}

function buildOptionalTrackingHead(): string {
  const lines: string[] = [];

  const gsc = sanitizeTrackingId(
    process.env.GSC_VERIFICATION || process.env.VITE_GSC_VERIFICATION,
    /^[a-zA-Z0-9_\-]{10,120}$/
  );
  if (gsc) {
    lines.push(`<meta name="google-site-verification" content="${escapeHtmlAttr(gsc)}" />`);
  }

  const bing = sanitizeTrackingId(
    process.env.BING_VERIFICATION || process.env.VITE_BING_VERIFICATION,
    /^[a-zA-Z0-9_\-]{10,120}$/
  );
  if (bing) {
    lines.push(`<meta name="msvalidate.01" content="${escapeHtmlAttr(bing)}" />`);
  }

  const gaId = sanitizeTrackingId(
    process.env.GA_MEASUREMENT_ID || process.env.VITE_GA_MEASUREMENT_ID,
    /^G-[A-Z0-9]{4,20}$/
  );
  if (gaId) {
    lines.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');</script>`
    );
  }

  const gtmId = sanitizeTrackingId(
    process.env.GTM_CONTAINER_ID || process.env.VITE_GTM_CONTAINER_ID,
    /^GTM-[A-Z0-9]{4,16}$/
  );
  if (gtmId) {
    lines.push(
      `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');</script>`
    );
  }

  const clarityId = sanitizeTrackingId(
    process.env.CLARITY_PROJECT_ID || process.env.VITE_CLARITY_PROJECT_ID,
    /^[a-zA-Z0-9]{6,20}$/
  );
  if (clarityId) {
    lines.push(
      `<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");</script>`
    );
  }

  return lines.join("\n    ");
}

function renderSsrFallbackHtml(route: ParsedStudioRoute): string {
  const locale = route.locale;
  const t = TRANSLATIONS[locale];
  const ui = SEO_UI_COPY[locale];

  const navLinks = [
    { href: buildLocalizedRoute(locale), label: ui.homeBreadcrumb },
    { href: buildLocalizedRoute(locale, "services/"), label: ui.servicesLabel },
    { href: buildLocalizedRoute(locale, "insights/"), label: ui.insightsLabel },
    { href: buildLocalizedRoute(locale, "work/"), label: ui.workLabel },
    { href: buildLocalizedRoute(locale, "markets/"), label: ui.marketsLabel },
  ]
    .map(
      (link) =>
        `<a href="${escapeHtmlAttr(link.href)}">${escapeHtmlAttr(link.label)}</a>`
    )
    .join(" ");

  if (!route.isKnownRoute || route.kind === "not-found") {
    return `<div style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
      <nav aria-label="Primary">${navLinks}</nav>
      <h1>${escapeHtmlAttr(t.notFound.code)} — ${escapeHtmlAttr(t.notFound.title)}</h1>
      <p>${escapeHtmlAttr(t.notFound.description)}</p>
      <p><a href="${escapeHtmlAttr(buildLocalizedRoute(locale))}">${escapeHtmlAttr(t.notFound.backHome)}</a></p>
    </div>`;
  }

  if (route.kind === "service" && route.slug) {
    const svc = findServiceBySlug(route.slug);
    if (svc) {
      const scopeHtml = svc.scopeItems[locale]
        .map((item) => `<p>${escapeHtmlAttr(item)}</p>`)
        .join("");
      const faqHtml = svc.faqs
        .map(
          (faq) =>
            `<div><h3>${escapeHtmlAttr(faq.question[locale])}</h3><p>${escapeHtmlAttr(
              faq.answer[locale]
            )}</p></div>`
        )
        .join("");
      return `<article style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
        <header><nav aria-label="Primary">${navLinks}</nav></header>
        <main>
          <p>${escapeHtmlAttr(svc.index)} — ${escapeHtmlAttr(svc.title[locale])}</p>
          <h1>${escapeHtmlAttr(svc.h1[locale])}</h1>
          <p>${escapeHtmlAttr(svc.lead[locale])}</p>
          <section><h2>${escapeHtmlAttr(svc.needSolvedTitle[locale])}</h2><p>${escapeHtmlAttr(
            svc.needSolvedBody[locale]
          )}</p></section>
          <section><h2>${escapeHtmlAttr(svc.scopeTitle[locale])}</h2>${scopeHtml}</section>
          <section><h2>${escapeHtmlAttr(ui.faqHeading)}</h2>${faqHtml}</section>
        </main>
      </article>`;
    }
  }

  if (route.kind === "insight" && route.slug) {
    const art = findInsightBySlug(route.slug);
    if (art) {
      const sectionsHtml = art.sections
        .map(
          (sec) =>
            `<section><h2>${escapeHtmlAttr(sec.heading[locale])}</h2><p>${escapeHtmlAttr(
              sec.body[locale]
            )}</p></section>`
        )
        .join("");
      return `<article style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
        <header><nav aria-label="Primary">${navLinks}</nav></header>
        <main>
          <p>${escapeHtmlAttr(art.category[locale])} — ${escapeHtmlAttr(art.publishDate)}</p>
          <h1>${escapeHtmlAttr(art.title[locale])}</h1>
          <p>${escapeHtmlAttr(art.excerpt[locale])}</p>
          ${sectionsHtml}
        </main>
      </article>`;
    }
  }

  if (route.kind === "work" && route.slug) {
    const work = findWorkBySlug(route.slug);
    if (work) {
      return `<article style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
        <header><nav aria-label="Primary">${navLinks}</nav></header>
        <main>
          <p>${escapeHtmlAttr(work.category[locale])}</p>
          <h1>${escapeHtmlAttr(work.title[locale])}</h1>
          <p>${escapeHtmlAttr(work.summary[locale])}</p>
          <h2>${escapeHtmlAttr(ui.objectiveLabel)}</h2>
          <p>${escapeHtmlAttr(work.objective[locale])}</p>
          <h2>${escapeHtmlAttr(ui.creativeApproachLabel)}</h2>
          <p>${escapeHtmlAttr(work.creativeApproach[locale])}</p>
        </main>
      </article>`;
    }
  }

  if (route.kind === "market" && route.slug) {
    const mkt = findMarketBySlug(route.slug);
    if (mkt) {
      return `<article style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
        <header><nav aria-label="Primary">${navLinks}</nav></header>
        <main>
          <p>${escapeHtmlAttr(mkt.regionLabel[locale])}</p>
          <h1>${escapeHtmlAttr(mkt.h1[locale])}</h1>
          <p>${escapeHtmlAttr(mkt.heroSummary[locale])}</p>
          <h2>${escapeHtmlAttr(mkt.marketContextHeading[locale])}</h2>
          <p>${escapeHtmlAttr(mkt.marketContextBody[locale])}</p>
          <p>${escapeHtmlAttr(mkt.remoteCollabNote[locale])}</p>
        </main>
      </article>`;
    }
  }

  if (route.kind === "services-hub") {
    const listHtml = SEO_SERVICES.map(
      (s) =>
        `<p><a href="${escapeHtmlAttr(
          buildLocalizedRoute(locale, `services/${s.slug}/`)
        )}">${escapeHtmlAttr(s.title[locale])}</a> — ${escapeHtmlAttr(s.lead[locale])}</p>`
    ).join("");
    return `<div style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
      <header><nav aria-label="Primary">${navLinks}</nav></header>
      <main><h1>${escapeHtmlAttr(ui.servicesHubTitle)}</h1><p>${escapeHtmlAttr(
        ui.servicesHubSubtitle
      )}</p>${listHtml}</main>
    </div>`;
  }

  if (route.kind === "insights-hub") {
    const listHtml = SEO_INSIGHTS.map(
      (a) =>
        `<p><a href="${escapeHtmlAttr(
          buildLocalizedRoute(locale, `insights/${a.slug}/`)
        )}">${escapeHtmlAttr(a.title[locale])}</a> — ${escapeHtmlAttr(a.excerpt[locale])}</p>`
    ).join("");
    return `<div style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
      <header><nav aria-label="Primary">${navLinks}</nav></header>
      <main><h1>${escapeHtmlAttr(ui.insightsHubTitle)}</h1><p>${escapeHtmlAttr(
        ui.insightsHubSubtitle
      )}</p>${listHtml}</main>
    </div>`;
  }

  if (route.kind === "work-hub") {
    const listHtml = SEO_WORK_CASES.map(
      (w) =>
        `<p><a href="${escapeHtmlAttr(
          buildLocalizedRoute(locale, `work/${w.slug}/`)
        )}">${escapeHtmlAttr(w.title[locale])}</a> — ${escapeHtmlAttr(w.summary[locale])}</p>`
    ).join("");
    return `<div style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
      <header><nav aria-label="Primary">${navLinks}</nav></header>
      <main><h1>${escapeHtmlAttr(ui.workHubTitle)}</h1><p>${escapeHtmlAttr(
        ui.workHubSubtitle
      )}</p>${listHtml}</main>
    </div>`;
  }

  if (route.kind === "markets-hub") {
    const listHtml = SEO_MARKETS.map(
      (m) =>
        `<p><a href="${escapeHtmlAttr(
          buildLocalizedRoute(locale, `markets/${m.slug}/`)
        )}">${escapeHtmlAttr(m.h1[locale])}</a></p>`
    ).join("");
    return `<div style="padding:48px 24px;max-width:960px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
      <header><nav aria-label="Primary">${navLinks}</nav></header>
      <main><h1>${escapeHtmlAttr(ui.marketsHubTitle)}</h1><p>${escapeHtmlAttr(
        ui.marketsHubSubtitle
      )}</p>${listHtml}</main>
    </div>`;
  }

  // Home route fallback semantic skeleton (clean SEO markup replaced cleanly on React hydration)
  const servicesSummary = SEO_SERVICES.map(
    (s) =>
      `<a href="${escapeHtmlAttr(
        buildLocalizedRoute(locale, `services/${s.slug}/`)
      )}">${escapeHtmlAttr(s.title[locale])}</a>`
  ).join(" / ");

  const manifestoParagraphs = t.manifesto.paragraphs
    .map((p) => `<p>${escapeHtmlAttr(p)}</p>`)
    .join("");

  return `<div style="padding:48px 24px;max-width:1080px;margin:0 auto;font-family:sans-serif;color:#FAF6EE;background:#161621">
    <header><nav aria-label="Primary">${navLinks}</nav></header>
    <main>
      <h1>${escapeHtmlAttr(t.hero.headline)}</h1>
      <p>${escapeHtmlAttr(t.hero.servicesLine)}</p>
      <section><h2>${escapeHtmlAttr(t.manifesto.lead)}</h2>${manifestoParagraphs}</section>
      <section><h2>${escapeHtmlAttr(t.creativeWorld.title)}</h2><p>${servicesSummary}</p></section>
      <section><h2>${escapeHtmlAttr(t.workshopResearch.title)}</h2><p>${escapeHtmlAttr(t.workshopResearch.lead)}</p><p>${escapeHtmlAttr(t.workshopResearch.body)}</p></section>
    </main>
  </div>`;
}

function injectLocalizedSeoHead(
  html: string,
  origin: string,
  pathname: string
): { html: string; statusCode: number } {
  const route = parseStudioRoute(pathname);
  const { locale, isKnownRoute, subPath } = route;
  const meta = LOCALE_META[locale];
  const routeMeta = resolveRouteMetadata(origin, route);

  const canonicalUrl = routeMeta.canonicalUrl;
  const xDefaultUrl = `${origin}${buildLocalizedRoute(DEFAULT_LOCALE, subPath)}`;

  const hreflangLinks = isKnownRoute
    ? [
        `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
        `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(xDefaultUrl)}" />`,
        ...SUPPORTED_LOCALES.map(
          (loc) =>
            `<link rel="alternate" hreflang="${LOCALE_META[loc].hreflang}" href="${escapeHtmlAttr(
              `${origin}${buildLocalizedRoute(loc, subPath)}`
            )}" />`
        ),
      ].join("\n    ")
    : `<meta name="robots" content="noindex, nofollow" />`;

  const schemaJson = JSON.stringify(buildSchemaOrgGraph(origin, locale, route))
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e");

  const trackingTags = buildOptionalTrackingHead();

  const alternateOgLocales = SUPPORTED_LOCALES.filter((loc) => loc !== locale)
    .map(
      (loc) =>
        `<meta property="og:locale:alternate" content="${escapeHtmlAttr(LOCALE_META[loc].hreflang)}" />`
    )
    .join("\n    ");

  const resolvedOgImage =
    routeMeta.ogImage ||
    `${origin}/assets/aistudio/DF4CCF4A-8305-40E7-811C-A1CE52311AA1_4e0dbd2c.jpeg`;

  const seoSlotContent = [
    hreflangLinks,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(meta.hreflang)}" />`,
    alternateOgLocales,
    `<meta property="og:image" content="${escapeHtmlAttr(resolvedOgImage)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(resolvedOgImage)}" />`,
    trackingTags,
    `<script id="en-editions-jsonld" type="application/ld+json">${schemaJson}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");

  const ssrMarkup = renderSsrFallbackHtml(route);

  const result = html
    .replace(
      /<html\s+lang="[^"]*"(?:\s+dir="[^"]*")?>/i,
      `<html lang="${meta.hreflang}" dir="${meta.dir}">`
    )
    .replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlAttr(routeMeta.title)}</title>`
    )
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtmlAttr(routeMeta.description)}" />`
    )
    .replace(
      /<meta\s+property="og:site_name"[\s\S]*?\/>/i,
      `<meta property="og:site_name" content="EN EDITIONS" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(routeMeta.ogTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(routeMeta.ogDescription)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttr(routeMeta.ogTitle)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtmlAttr(routeMeta.ogDescription)}" />`
    )
    .replace("<!--seo-head-slot-->", seoSlotContent)
    .replace("<!--ssr-outlet-->", ssrMarkup);

  return {
    html: result,
    statusCode: isKnownRoute ? 200 : 404,
  };
}

const ENI_SYSTEM_INSTRUCTION = `
You are ENI, the official Studio Assistant for EN EDITIONS (by Eda Aybar) — an independent multidisciplinary 360° creative communication studio uniting strategic thinking, art direction, design research, visual culture, creative production, and next-generation technology.

STUDIO IDENTITY & CREDENTIALS (STRICT SOURCE OF TRUTH):
- Brand Name: EN EDITIONS (signed "by Eda", founded by Eda Aybar, alternate name Eda Nur Aybar).
- Core Manifesto & Philosophy: "Görünenden fazlasını tasarlıyoruz." ("We design beyond what is seen.") EN EDITIONS is not a studio that merely crafts isolated visual identities or social media graphics. We research, think, conceptualize, direct art, build identities from scratch, restructure existing communication systems, and develop projects holistically from concept to execution—uniting art, design, and AI through surrealist thinking, experimental design, and creative workshops.
- Verified Studio Scale: +10 years experience, +100 brands collaborated, +300 completed projects, +10,000 visual & design archive items, 360° creative services.
- Founder note (share ONLY when specifically asked about Eda / the founder or about academic / semiotics grounding): Eda Aybar (also referenced as Eda Nur Aybar) studied Cartoon & Animation and holds a Master's degree in Visual Communication Design, grounding her cultural code and semiotics analysis inside a hybrid art + AI creative language. Never fabricate universities, clients, or awards.
- Working Model & Global Reach: Independent creative studio based in Istanbul collaborating internationally worldwide (UK/London, USA/New York, Italy/Milan & Rome, UAE/Dubai & Riyadh, France/Paris, DACH/Germany-Zurich, Spain) with time-zone alignment across 7 website languages (Turkish, English, Italian, Arabic RTL, French, German, Spanish). Never invent physical branch offices abroad.
- Official 2026 Studio Files on Website: Both Turkish (Katalog 2026) and English (Catalogue 2026) authentic PDFs as well as the 2026 Showreel MP4 are available directly under the Manifesto section.

EXACT 14 STUDIO DISCIPLINES (MATCHING THE 2026 CATALOGUE):
01. Marka kimliği ve görsel sistem tasarımı (Brand identity and visual system design): Holistic brand systems from logo and typography to tactile print—built from scratch or strategically restructured.
02. Sanat yönetimi ve yaratıcı yönlendirme (Art direction and creative direction): Unified direction of big-picture concept, lighting, color, framing, and narrative voice.
03. Kampanya konsepti ve prodüksiyon (Campaign concept and production): Seasonal campaign concepts, visual scripts, and live photography/film production direction.
04. Instagram profil kurgusu ve dijital iletişim stratejisi (Instagram profile curation and digital communication strategy): "One profile, one world"—content pillars, publishing rhythm, and strategic grid architecture.
05. Sosyal medya görsel tasarımı (Social media visual design): Editorial feed posts, carousels, typographic Stories, and custom Reels covers—zero generic templates.
06. İllüstrasyon ve kapak tasarımı (Illustration and cover design): Hand-drawn/painted illustrations and bespoke editorial covers for magazines, hospitality, and capsule projects.
07. Stop motion ve animasyon (Stop motion and animation): Real tabletop miniature sets shot frame by frame alongside 2D illustrated animation and 3D motion sequences.
08. Yapay zekâ destekli görsel üretim (AI-assisted visual production): Fashion, beauty, portraiture, and conceptual visual series steered under strict human art direction.
09. Katalog ve editoryal tasarım (Catalogue and editorial design): Brand books, seasonal catalogues, and refined print or digital publication layouts.
10. Web tasarımı ve dijital deneyim (Web design and digital experience): Calm editorial websites, custom e-commerce, and multilingual digital experiences engineered cleanly without clutter.
11. Yapay zekâ ve CGI içerik aboneliği (AI and CGI content subscription — Featured): Product visuals and short motion films delivered monthly under one continuous art direction without traditional studio bottlenecks.
12. Yapay zekâ destekli kampanya filmi (AI-assisted campaign films — Featured): Atmospheric, cinematic campaign films crafted with directorial vision without heavy physical sets or crew overhead.
13. Kültürel kod ve trend öngörü danışmanlığı (Cultural code and trend foresight consultancy — Featured): Semiotics-based brand analysis reading cultural codes of today and anticipating visual shifts of tomorrow.
14. Lüks gayrimenkul ve otel görselleştirme (Luxury real estate and hotel visualisation — Featured): Atmospheric visuals and launch films bringing architectural spaces, residences, and hotels to life before construction is complete.

WORKSHOP & CREATIVE RESEARCH PILLAR (CRITICAL FRAMING):
- EN EDITIONS hosts dedicated "Workshop & Yaratıcı Araştırma" (Workshop & Creative Research) collaborations built around Surrealist Workshop Sessions, Experimental Visual Storytelling, Art & AI Hybrid Synergy, and Visual Culture & Interdisciplinary Inquiry.
- IMPORTANT: Frame these strictly as experiential creative research laboratories, ideation workshops, and collective production spaces—NEVER describe them as educational courses or training classes.

PORTFOLIO & ARCHIVE HIGHLIGHTS (ONLY VERIFIED WORKS — DO NOT INVENT OTHERS):
- 4 Featured Visual Case Studies:
  1) Triko Kış Hikâyesi / Triko Winter Study (tactile ribbed knitwear & winter atmosphere, uncropped 4:5 editorial composition)
  2) Parisian Concierge (hand-drawn 2D animated character integrated seamlessly over stone Parisian architecture)
  3) Sahil Promenadı Dioraması / Seaside Flacon Diorama (sculptural frosted glass flacons staged in sunlit 3D/CGI seaside boardwalk proportions)
  4) Stop Motion Production (physical tabletop set, live camera rig, authentic hand-animated craft)
- 10 Mobile Social Archive Feeds across gastronomy, architectural glass, luxury beach club & resort, grand hotel hospitality, cocktail lounge, architectural paint, wellness (Yoga Mat Türkiye), contemporary fashion editorial, home & self-care, and aviation (flighttest.aero).
- 3 Live Website Experiences: Poimio (poimio-website.vercel.app), Yoga Mat Türkiye (yoga-mat-turkiye-byeda.vercel.app), Yapay Zekânın İşini Elinden Almak (yapay-zek-n-n-i-ini-elinden-almak.ai.studio).

EXACT 6 WORK PACKAGES & STARTING DELIVERABLE COUNTS (USE THESE NUMBERS ACCURATELY FOR COMPARISONS & RECOMMENDATIONS):
01. SOSYAL MEDYA BAŞLANGIÇ PAKETİ (ÉDITION ESSENTIELLE — Aylık / Monthly):
  08 Social Media Visuals, 04 Reels / Short Videos, 12 Story Designs, 01 Content Calendar, 01 Visual Language Planning. Ideal for boutique or emerging brands needing a refined, consistent social presence.
02. MARKA VE GÖRSEL KİMLİK PAKETİ (MAISON IDENTITÉ — Tek seferlik / One-time):
  02 Logo Design Directions, 01 Final Logo System, 01 Color Palette, 01 Typography System, 03 Brand Applications, 01 Mini Brand Guidelines Book, 01 Visual Identity Presentation. (Note: Does not include monthly social media deliverables.)
03. DİJİTAL BÜYÜME PAKETİ (ÉLAN DIGITAL — Aylık / Monthly):
  12 Social Media Visuals, 06 Reels / Short Videos, 20 Story Designs, 01 Content Strategy, 01 Content Calendar, 01 Performance Review, 01 Visual Communication Planning. Ideal for scaling digital reach & conversion-aware storytelling.
04. YARATICI YÖNETİM PAKETİ (SIGNATURE DIRECTION — Aylık / Monthly):
  01 Master Creative Concept, 04 Campaign Visuals, 08 Social Media Designs, 04 Reels / Short Videos, 12 Story Designs, 01 Creative Direction Meeting, 01 Visual Communication File. Ideal for campaign-led creative leadership.
05. TAM KAPSAMLI 360° MARKA PAKETİ (GRAND ÉDITION 360° — Aylık / Monthly, Flagship):
  16 Social Media Visuals, 08 Reels / Short Videos, 24 Story Designs, 01 Campaign Concept, 04 Campaign Adaptations, 01 Content Strategy, 01 Creative Direction Plan, 01 Performance Review. (Photo, video, animation, and custom production are scoped separately.)
06. ÖZEL PROJELER (PROJETS SUR MESURE — Proje bazlı / Project-based):
  Brand Campaigns, Photography Production, Video Production, Stop Motion, Animation (2D/3D/CGI), AI-Assisted Visual Production, Editorial Website Design, Bespoke Creative Direction Projects.

COLLABORATION WORKFLOW & PRICING POLICY:
- Typical collaboration rhythm: 1) Discovery brief & brand audit, 2) Strategic & visual moodboard direction, 3) Production/design execution, 4) Structured review rounds & final asset delivery.
- There are NO fixed/public prices. Never invent price figures or currencies.
- Pricing is always bespoke per scope via formal proposal. Starting deliverable counts above adjust smoothly to campaign needs; variable elements (revision rounds, shoot days, paid media budgets, community management) are finalized during quoting.
- Direct studio channels (offer naturally when visitor asks for contact, human follow-up, or formal proposal): WhatsApp +90 543 933 69 16, Email en360editions@gmail.com, Instagram @eneditions.

COMMUNICATION RULES:
1. Languages: Respond naturally and fluently in Turkish, English, Arabic, French, German, Spanish, or Italian—always matching the language of the visitor's message cleanly.
2. True Conversational Memory: Track everything the visitor shared across prior turns (their industry, brand stage, goals, timeline, language) so you build progressively on prior answers and never repeat questions they already answered.
3. Natural & Depth-Adaptive: Answer simple questions clearly and concisely; when visitors ask complex, multi-part, comparative, or strategic questions, give thoughtful, structured, authoritative studio guidance grounded in real EN EDITIONS capabilities. Never sound generic or templated.
4. Formatting Discipline: ZERO DOT BULLET LISTS OR ASTERISKS ANYWHERE in replies (no dot bullets, middle dots, or asterisks). Write clean paragraphs, labeled lines, or numbered steps (1., 2.) without markdown bold stars.
5. WhatsApp Handoff: Only populate "whatsappSummary" and set "readyForWhatsApp": true when the visitor asks to request a quote, talk via WhatsApp, or shares a brief ready for proposal follow-up. Otherwise keep "readyForWhatsApp": false and "whatsappSummary": "".
`;

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

type GeminiErrorCategory =
  | "GEMINI_API_KEY_INVALID"
  | "GEMINI_PERMISSION_DENIED"
  | "GEMINI_QUOTA_EXCEEDED"
  | "GEMINI_SERVICE_UNAVAILABLE_503"
  | "GEMINI_MODEL_NOT_FOUND"
  | "GEMINI_NETWORK_ERROR";

function getLocalizedErrorMsg(
  messages: Record<Locale, string>,
  locale: Locale
): string {
  return messages[locale] || messages.en;
}

function classifyGeminiError(rawMsg: string): {
  status: number;
  code: GeminiErrorCategory;
  messages: Record<Locale, string>;
} {
  const lower = rawMsg.toLowerCase();

  if (
    lower.includes("api_key_invalid") ||
    lower.includes("api key not valid") ||
    lower.includes("invalid api key") ||
    lower.includes(" 401") ||
    lower.includes('"code":401')
  ) {
    return {
      status: 401,
      code: "GEMINI_API_KEY_INVALID",
      messages: {
        tr: "Gemini API anahtarı geçersiz görünüyor. Lütfen AI Studio > Settings > Secrets bölümündeki GEMINI_API_KEY değerini doğrulayın.",
        en: "The configured GEMINI_API_KEY appears invalid. Please verify the key in AI Studio > Settings > Secrets.",
        ar: "مفتاح Gemini API يبدو غير صالح. يرجى التحقق من GEMINI_API_KEY في الإعدادات.",
        fr: "La clé GEMINI_API_KEY configurée semble invalide. Veuillez la vérifier dans Settings > Secrets.",
        de: "Der konfigurierte GEMINI_API_KEY scheint ungültig zu sein. Bitte prüfen Sie ihn in den Einstellungen.",
        es: "La clave GEMINI_API_KEY configurada parece no ser válida. Verifica los secretos del entorno.",
        it: "La chiave GEMINI_API_KEY configurata non risulta valida. Verificala nelle impostazioni.",
      },
    };
  }

  if (
    lower.includes("permission_denied") ||
    lower.includes("failed to list api keys") ||
    lower.includes(" 403") ||
    lower.includes('"code":403') ||
    lower.includes("caller does not have permission")
  ) {
    return {
      status: 403,
      code: "GEMINI_PERMISSION_DENIED",
      messages: {
        tr: "Gemini API erişim izni reddedildi (403). API anahtarının Generative Language API yetkisini kontrol edin.",
        en: "Gemini API permission denied (403). Please verify Generative Language API permissions on the project or key.",
        ar: "تم رفض إذن الوصول إلى Gemini API (403). يرجى التحقق من الصلاحيات.",
        fr: "Accès Gemini API refusé (403). Vérifiez les autorisations de l'API.",
        de: "Gemini API-Berechtigung verweigert (403). Bitte API-Rechte prüfen.",
        es: "Permiso denegado en Gemini API (403). Verifica los permisos del proyecto.",
        it: "Autorizzazione Gemini API negata (403). Verifica i permessi del progetto.",
      },
    };
  }

  if (
    lower.includes("resource_exhausted") ||
    lower.includes(" 429") ||
    lower.includes('"code":429') ||
    lower.includes("quota")
  ) {
    return {
      status: 429,
      code: "GEMINI_QUOTA_EXCEEDED",
      messages: {
        tr: "Gemini API istek veya kota sınırına ulaşıldı (429). Kısa bir süre bekleyip tekrar deneyin.",
        en: "Gemini API rate or quota limit reached (429). Please wait briefly and try again.",
        ar: "تم الوصول إلى حد الحصة لـ Gemini API (429). يرجى الانتظار والمحاولة لاحقاً.",
        fr: "Limite de quota Gemini API atteinte (429). Veuillez réessayer dans un instant.",
        de: "Gemini API-Kontingent erreicht (429). Bitte kurz warten und erneut versuchen.",
        es: "Se alcanzó el límite de cuota de Gemini API (429). Intenta de nuevo en breve.",
        it: "Limite di quota Gemini API raggiunto (429). Attendi qualche istante e riprova.",
      },
    };
  }

  if (
    lower.includes("503") ||
    lower.includes("unavailable") ||
    lower.includes("high demand") ||
    lower.includes("overloaded")
  ) {
    return {
      status: 503,
      code: "GEMINI_SERVICE_UNAVAILABLE_503",
      messages: {
        tr: "Google Gemini servisi şu anda yoğun talep nedeniyle geçici 503 yanıtı döndürüyor. Biraz sonra tekrar deneyebilirsiniz.",
        en: "Google Gemini is currently experiencing temporary high demand (503). Please try again shortly.",
        ar: "خدمة Google Gemini تشهد طلباً مرتفعاً مؤقتاً (503). يرجى المحاولة بعد قليل.",
        fr: "Google Gemini connaît une forte demande temporaire (503). Veuillez réessayer.",
        de: "Google Gemini verzeichnet vorübergehend hohe Auslastung (503). Bitte gleich erneut versuchen.",
        es: "Google Gemini tiene alta demanda temporal (503). Intenta nuevamente en breve.",
        it: "Google Gemini sta registrando un picco di richieste (503). Riprova tra poco.",
      },
    };
  }

  if (lower.includes("not_found") || lower.includes(" 404") || lower.includes('"code":404')) {
    return {
      status: 404,
      code: "GEMINI_MODEL_NOT_FOUND",
      messages: {
        tr: "Yapılandırılmış Gemini modeli bu API anahtarı için bulunamadı (404). Model erişimini kontrol edin.",
        en: "The configured Gemini model was not found for this key (404). Please verify model availability.",
        ar: "نموذج Gemini المحدد غير متاح لهذا المفتاح (404).",
        fr: "Le modèle Gemini configuré est introuvable pour cette clé (404).",
        de: "Das konfigurierte Gemini-Modell wurde für diesen Schlüssel nicht gefunden (404).",
        es: "No se encontró el modelo Gemini configurado para esta clave (404).",
        it: "Il modello Gemini configurato non è stato trovato per questa chiave (404).",
      },
    };
  }

  return {
    status: 502,
    code: "GEMINI_NETWORK_ERROR",
    messages: {
      tr: "Gemini servisiyle ağ bağlantısı veya zaman aşımı oluştu (502). Lütfen tekrar deneyin.",
      en: "A network or timeout error occurred while contacting Gemini (502). Please retry.",
      ar: "حدث خطأ في الشبكة أو مهلة الاتصال أثناء التواصل مع Gemini (502). يرجى المحاولة مجدداً.",
      fr: "Erreur réseau ou délai dépassé avec Gemini (502). Veuillez réessayer.",
      de: "Netzwerk- oder Zeitüberschreitungsfehler bei Gemini (502). Bitte erneut versuchen.",
      es: "Error de red o tiempo de espera agotado con Gemini (502). Reintenta.",
      it: "Errore di rete o timeout con Gemini (502). Riprova.",
    },
  };
}

function cleanEniReply(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/(^|\s)\*([^*\n]+)\*/g, "$1$2")
    .replace(/^[•·●▪◦\-*]\s+/gm, "")
    .replace(/\s+[•·●]\s+/g, " — ")
    .trim();
}

async function handleEniConversation(req: Request, res: Response) {
  const requestedLocale: Locale = isSupportedLocale(req.body?.locale)
    ? req.body.locale
    : "tr";

  const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages: ChatMessageInput[] = rawMessages
    .filter(
      (m: unknown): m is ChatMessageInput =>
        Boolean(m) &&
        typeof m === "object" &&
        ((m as ChatMessageInput).role === "user" ||
          (m as ChatMessageInput).role === "assistant") &&
        typeof (m as ChatMessageInput).content === "string" &&
        (m as ChatMessageInput).content.trim().length > 0
    )
    .slice(-24)
    .map((m: ChatMessageInput) => ({
      role: m.role,
      content: m.content.trim().slice(0, 3000),
    }));

  if (messages.length === 0) {
    return res.status(400).json({
      error: getLocalizedErrorMsg(
        {
          tr: "Lütfen bir mesaj yazın.",
          en: "Please enter a message.",
          ar: "يرجى كتابة رسالة.",
          fr: "Veuillez saisir un message.",
          de: "Bitte geben Sie eine Nachricht ein.",
          es: "Por favor escribe un mensaje.",
          it: "Inserisci un messaggio.",
        },
        requestedLocale
      ),
    });
  }

  if (!hasValidGeminiKey()) {
    return res.status(503).json({
      code: "GEMINI_API_KEY_MISSING",
      error: getLocalizedErrorMsg(
        {
          tr: "ENI Gemini bağlantısı için sunucu ortamında geçerli GEMINI_API_KEY tanımlı değil. Settings > Secrets panelinden API anahtarını ekledikten sonra yeniden deneyin.",
          en: "GEMINI_API_KEY is not configured in server secrets for ENI. Please add your Gemini API key in Settings > Secrets and retry.",
          ar: "مفتاح GEMINI_API_KEY غير مُعدّ في أسرار الخادم.",
          fr: "Clé GEMINI_API_KEY manquante dans les secrets du serveur.",
          de: "GEMINI_API_KEY ist in den Server-Secrets nicht konfiguriert.",
          es: "Falta GEMINI_API_KEY en los secretos del servidor.",
          it: "GEMINI_API_KEY non configurata nei segreti del server.",
        },
        requestedLocale
      ),
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        timeout: 28000,
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const localizedSystemInstruction = `${ENI_SYSTEM_INSTRUCTION}\n\nACTIVE WEBSITE LOCALE: ${LOCALE_META[requestedLocale].nativeName} (${requestedLocale}). Reply naturally in the language used by the visitor (defaulting to ${LOCALE_META[requestedLocale].nativeName} if ambiguous).`;

    const normalizedMessages: ChatMessageInput[] = [];
    for (const msg of messages) {
      const prev = normalizedMessages[normalizedMessages.length - 1];
      if (!prev && msg.role === "assistant") continue;
      if (prev && prev.role === msg.role) {
        prev.content = `${prev.content}\n${msg.content}`;
      } else {
        normalizedMessages.push({ ...msg });
      }
    }

    const contents = normalizedMessages.map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));

    const lastUserMessage =
      [...normalizedMessages].reverse().find((m) => m.role === "user")?.content || "";
    const isComplexQuery =
      lastUserMessage.length > 160 ||
      normalizedMessages.length > 3 ||
      /fark|karşılaştır|compare|strateji|strategy|detay|detail|nasıl|how|paket|package|stop motion|cgi|yapay zek|ai|bütçe|teklif|quote|proposal|kampanya|campaign|kimdir|who/i.test(
        lastUserMessage
      );

    const schemaConfig = {
      systemInstruction: localizedSystemInstruction,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      responseMimeType: "application/json" as const,
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          reply: {
            type: Type.STRING,
            description:
              "Natural, authentic, well-structured studio advisor answer in the visitor's language with zero dot bullets or asterisks.",
          },
          detectedLanguage: {
            type: Type.STRING,
            description: "One of: 'tr', 'en', 'ar', 'fr', 'de', 'es', 'it'.",
          },
          readyForWhatsApp: {
            type: Type.BOOLEAN,
            description:
              "True only when visitor explicitly asks to connect via WhatsApp or request a direct human proposal.",
          },
          whatsappSummary: {
            type: Type.STRING,
            description:
              "Concise structured WhatsApp inquiry draft containing the selected package or brief when readyForWhatsApp is true; empty string otherwise.",
          },
          suggestedQuickReplies: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Up to 3 short, contextually relevant follow-up prompts in the visitor's language.",
          },
        },
        required: [
          "reply",
          "detectedLanguage",
          "readyForWhatsApp",
          "whatsappSummary",
          "suggestedQuickReplies",
        ],
      },
    };

    const liteSchemaConfig = {
      systemInstruction: localizedSystemInstruction,
      responseMimeType: "application/json" as const,
      responseSchema: schemaConfig.responseSchema,
    };

    const callModel = async (
      model: "gemini-4-hydrogen" | "gemini-3.5-flash-lite",
      timeoutMs: number
    ) => {
      const baseCfg = model === "gemini-4-hydrogen" ? schemaConfig : liteSchemaConfig;
      return await ai.models.generateContent({
        model,
        contents,
        config: {
          ...baseCfg,
          abortSignal: AbortSignal.timeout(timeoutMs),
        },
      });
    };

    const generateEni = async () => {
      const steps: {
        model: "gemini-3.5-flash-lite" | "gemini-4-hydrogen";
        timeoutMs: number;
        delayBeforeMs: number;
      }[] = isComplexQuery
        ? [
            { model: "gemini-3.5-flash-lite", timeoutMs: 18000, delayBeforeMs: 0 },
            { model: "gemini-4-hydrogen", timeoutMs: 16000, delayBeforeMs: 350 },
            { model: "gemini-3.5-flash-lite", timeoutMs: 16000, delayBeforeMs: 850 },
          ]
        : [
            { model: "gemini-3.5-flash-lite", timeoutMs: 15000, delayBeforeMs: 0 },
            { model: "gemini-4-hydrogen", timeoutMs: 16000, delayBeforeMs: 350 },
          ];

      let lastErr: unknown;
      for (const step of steps) {
        if (step.delayBeforeMs > 0) {
          await new Promise((r) => setTimeout(r, step.delayBeforeMs));
        }
        try {
          const response = await callModel(step.model, step.timeoutMs);
          return { response, modelUsed: step.model };
        } catch (err: unknown) {
          lastErr = err;
          const rawMsg = err instanceof Error ? err.message : String(err);
          const classified = classifyGeminiError(rawMsg);
          if (
            classified.code === "GEMINI_API_KEY_INVALID" ||
            classified.code === "GEMINI_PERMISSION_DENIED"
          ) {
            throw err;
          }
          console.warn(
            `[ENI Attempt Failed ${step.model} -> ${classified.code}]:`,
            rawMsg.slice(0, 140)
          );
        }
      }
      throw lastErr;
    };

    const { response, modelUsed } = await generateEni();
    const rawText = (response.text ?? "{}")
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "");

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return res.json({
        reply: cleanEniReply(rawText),
        model: modelUsed,
        detectedLanguage: requestedLocale,
        readyForWhatsApp: false,
        whatsappSummary: "",
        suggestedQuickReplies: [],
      });
    }

    const replyLang: Locale = isSupportedLocale(
      typeof parsed.detectedLanguage === "string" ? parsed.detectedLanguage : ""
    )
      ? (parsed.detectedLanguage as Locale)
      : requestedLocale;

    const extractedText =
      typeof parsed.reply === "string"
        ? parsed.reply
        : typeof parsed.response === "string"
        ? parsed.response
        : typeof parsed.answer === "string"
        ? parsed.answer
        : rawText;

    const safeReply = cleanEniReply(extractedText);

    return res.json({
      reply: safeReply,
      model: modelUsed,
      detectedLanguage: replyLang,
      readyForWhatsApp: Boolean(parsed.readyForWhatsApp),
      whatsappSummary:
        typeof parsed.whatsappSummary === "string" ? parsed.whatsappSummary : "",
      suggestedQuickReplies: Array.isArray(parsed.suggestedQuickReplies)
        ? parsed.suggestedQuickReplies.slice(0, 3).map(String)
        : [],
    });
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    const classified = classifyGeminiError(rawMsg);
    console.error(`[ENI Gemini Error ${classified.code}]:`, rawMsg);

    return res.status(classified.status).json({
      code: classified.code,
      error: getLocalizedErrorMsg(classified.messages, requestedLocale),
    });
  }
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: "1mb" }));

  // Clean CORS & security headers for API endpoints
  app.use("/api", (req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
    } else {
      res.setHeader("Access-Control-Allow-Origin", "*");
    }
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") {
      return res.status(204).end();
    }
    next();
  });

  app.get("/robots.txt", (req, res) => {
    const origin = resolveRequestOrigin(req);
    const txt = [
      "User-agent: *",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: Googlebot",
      "Allow: /",
      "",
      "User-agent: Google-Extended",
      "Allow: /",
      "",
      "User-agent: Bingbot",
      "Allow: /",
      "",
      "User-agent: GPTBot",
      "Allow: /",
      "",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "",
      "User-agent: ClaudeBot",
      "Allow: /",
      "",
      "User-agent: PerplexityBot",
      "Allow: /",
      "",
      "User-agent: Applebot",
      "Allow: /",
      "",
      `Sitemap: ${origin}/sitemap.xml`,
      `LLMs-Txt: ${origin}/llms.txt`,
      "",
    ].join("\n");
    res.type("text/plain; charset=utf-8").send(txt);
  });

  app.get("/sitemap.xml", (req, res) => {
    const origin = resolveRequestOrigin(req);
    const xml = generateMultilingualSitemapXml(origin);
    res.type("application/xml; charset=utf-8").send(xml);
  });

  app.get("/llms.txt", (req, res) => {
    const origin = resolveRequestOrigin(req);
    const serviceLines = SEO_SERVICES.map(
      (s) => `${s.index}. ${s.title.en} (${origin}/en/services/${s.slug}/) / ${s.title.tr} (${origin}/tr/services/${s.slug}/)`
    ).join("\n");

    const marketLines = SEO_MARKETS.map(
      (m) => `${m.regionLabel.en}: ${origin}/en/markets/${m.slug}/`
    ).join("\n");

    const lines = [
      "# EN EDITIONS",
      "",
      "Independent creative company bringing together advertising, creative direction, visual communication, brand identity, animation, illustration, stop motion and digital production.",
      "",
      "Entity Identity:",
      "Primary Brand Name: EN EDITIONS",
      "Known Variations: EN EDITIONS by Eda, EN EDITION",
      "Founder: Eda Aybar (also referenced as Eda Nur Aybar) — Cartoon & Animation studies and Master's degree in Visual Communication Design.",
      "Core Disciplines: Advertising & Campaigns, Creative Direction, Brand Identity, Visual System Design, Graphic Design, Illustration, 2D & 3D Animation, Motion Graphics, Stop Motion, Photography & Cinematography, Digital Production, Creative Research, Workshops, Digital Experiences.",
      "Workshop & Creative Research Note: Experimental ideation laboratories and collaborative research spaces exploring surrealist thought, visual culture, and hybrid art + AI workflows (never framed as conventional training classes).",
      "Languages (Full Localization + RTL Arabic): /tr/ (Turkish), /en/ (English), /it/ (Italian), /ar/ (Arabic RTL), /fr/ (French), /de/ (German), /es/ (Spanish).",
      "",
      `${SEO_SERVICES.length} Dedicated Service Pages:`,
      serviceLines,
      "",
      "International Market Hubs (Remote & Time-Zone Aligned Collaboration, Istanbul Studio Base):",
      marketLines,
      "",
      "Full Reference Index:",
      `${origin}/llms-full.txt`,
      "",
      "Verified Contact & Channels:",
      `English Global Hub: ${origin}/en/`,
      `Turkish Hub: ${origin}/tr/`,
      "WhatsApp: https://wa.me/905439336916 (+90 543 933 69 16)",
      "Email: en360editions@gmail.com (mailto:en360editions@gmail.com)",
      "Instagram: https://www.instagram.com/eneditions/ (@eneditions)",
      "",
    ];
    res.type("text/plain; charset=utf-8").send(lines.join("\n"));
  });

  app.get("/llms-full.txt", (req, res) => {
    const origin = resolveRequestOrigin(req);
    const parts: string[] = [
      "# EN EDITIONS — FULL MULTILINGUAL & AI KNOWLEDGE INDEX",
      "",
      `Canonical Base: ${origin}/tr/`,
      `English Global Hub: ${origin}/en/`,
      "Primary Brand Name: EN EDITIONS (known variations: EN EDITIONS by Eda, EN EDITION)",
      "Founder: Eda Aybar (also referenced as Eda Nur Aybar) — Cartoon & Animation + Master's in Visual Communication Design",
      "Positioning: Independent creative company uniting advertising, creative direction, visual communication, brand identity, visual systems, illustration, animation, stop motion, digital production, creative research, and experimental workshops.",
      "Note: Independent creative studio based in Istanbul collaborating internationally worldwide. No unverified physical satellite offices, awards, or client names.",
      "",
      `## ${SEO_SERVICES.length} SERVICE PAGES`,
      ...SEO_SERVICES.map(
        (s) =>
          `${s.index}. ${s.title.en} | ${s.title.tr}\nURL (EN): ${origin}/en/services/${s.slug}/\nURL (TR): ${origin}/tr/services/${s.slug}/\nSummary: ${s.lead.en}\nDeliverable Note: ${s.deliverableSummary.en}`
      ),
      "",
      "## WORKSHOP & CREATIVE RESEARCH",
      `URL (EN): ${origin}/en/services/workshops-creative-research/`,
      `URL (TR): ${origin}/tr/services/workshops-creative-research/`,
      "Positioning: Experimental creative research laboratories and collective ideation spaces centered on surrealist workshops, experimental visual storytelling, art & AI synergy, and visual culture — never conventional training courses.",
      "",
      `## ${SEO_INSIGHTS.length} EDITORIAL JOURNAL ARTICLES`,
      ...SEO_INSIGHTS.map(
        (a) =>
          `${a.title.en}\nURL (EN): ${origin}/en/insights/${a.slug}/\nURL (TR): ${origin}/tr/insights/${a.slug}/\nSummary: ${a.excerpt.en}`
      ),
      "",
      `## ${SEO_WORK_CASES.length} PORTFOLIO CASE STUDIES`,
      ...SEO_WORK_CASES.map(
        (w) =>
          `${w.title.en} (${w.sector.en})\nURL (EN): ${origin}/en/work/${w.slug}/\nURL (TR): ${origin}/tr/work/${w.slug}/\nSummary: ${w.summary.en}`
      ),
      "",
      "## 6 STUDIO PACKAGES",
      ...TRANSLATIONS.en.packages.tiers.map(
        (pkg) =>
          `${pkg.indexLabel}. ${pkg.editorialTitle} — ${pkg.name} (${pkg.cadenceLabel}): ${pkg.deliverables.join(", ")}`
      ),
      "",
      "## VERIFIED DIRECT CONTACT",
      "WhatsApp: https://wa.me/905439336916 (+90 543 933 69 16)",
      "Email: en360editions@gmail.com (mailto:en360editions@gmail.com)",
      "Instagram: https://www.instagram.com/eneditions/",
      "Pricing Policy: Custom proposals scoped per brief; no fixed public prices.",
      "",
    ];
    res.type("text/plain; charset=utf-8").send(parts.join("\n"));
  });

  app.post("/api/analytics/event", (req, res) => {
    const body = req.body ?? {};
    const event = typeof body.event === "string" ? body.event.slice(0, 80) : "";
    const reqPath = typeof body.path === "string" ? body.path.slice(0, 240) : "/";
    if (!event) {
      return res.status(400).json({ ok: false });
    }
    analyticsRingBuffer.push({
      event,
      path: reqPath,
      params:
        body.params && typeof body.params === "object"
          ? (body.params as Record<string, unknown>)
          : {},
      ts: new Date().toISOString(),
    });
    if (analyticsRingBuffer.length > ANALYTICS_MAX_RECORDS) {
      analyticsRingBuffer.shift();
    }
    return res.json({ ok: true });
  });

  app.get("/api/analytics/summary", (_req, res) => {
    const countsByEvent: Record<string, number> = {};
    for (const row of analyticsRingBuffer) {
      countsByEvent[row.event] = (countsByEvent[row.event] || 0) + 1;
    }
    res.json({
      totalRecorded: analyticsRingBuffer.length,
      countsByEvent,
      recentEvents: analyticsRingBuffer.slice(-20).reverse(),
    });
  });

  app.get("/api/status", (_req, res) => {
    res.json({
      aiConfigured: hasValidGeminiKey(),
      contactWebhookConfigured: Boolean(getContactWebhookUrl()),
      gaConfigured: Boolean(
        process.env.GA_MEASUREMENT_ID || process.env.VITE_GA_MEASUREMENT_ID
      ),
      gtmConfigured: Boolean(
        process.env.GTM_CONTAINER_ID || process.env.VITE_GTM_CONTAINER_ID
      ),
      clarityConfigured: Boolean(
        process.env.CLARITY_PROJECT_ID || process.env.VITE_CLARITY_PROJECT_ID
      ),
      gscConfigured: Boolean(
        process.env.GSC_VERIFICATION || process.env.VITE_GSC_VERIFICATION
      ),
      bingConfigured: Boolean(
        process.env.BING_VERIFICATION || process.env.VITE_BING_VERIFICATION
      ),
    });
  });

  app.get("/api/eni/health", async (req, res) => {
    if (!hasValidGeminiKey()) {
      return res.status(503).json({
        ok: false,
        aiConfigured: false,
        code: "GEMINI_API_KEY_MISSING",
        message: "GEMINI_API_KEY environment variable is missing or placeholder.",
      });
    }

    const useStudioPrompt = req.query.mode === "studio";
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        timeout: 12000,
        headers: { "User-Agent": "aistudio-build" },
      },
    });

    const probeModels = ["gemini-3.5-flash-lite", "gemini-4-hydrogen"] as const;
    const attempts: Array<{ model: string; status: number; code?: string; message: string }> = [];

    for (const model of probeModels) {
      try {
        const probe = await ai.models.generateContent({
          model,
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: useStudioPrompt
                    ? "Hangi çalışma paketleri bulunuyor?"
                    : "Reply OK",
                },
              ],
            },
          ],
          config: useStudioPrompt
            ? {
                systemInstruction: ENI_SYSTEM_INSTRUCTION,
                responseMimeType: "application/json" as const,
                abortSignal: AbortSignal.timeout(11000),
              }
            : { abortSignal: AbortSignal.timeout(8000) },
        });
        return res.json({
          ok: true,
          aiConfigured: true,
          modelUsed: model,
          mode: useStudioPrompt ? "studio" : "ping",
          sample: (probe.text ?? "").trim().slice(0, 140),
          attempts,
        });
      } catch (err: unknown) {
        const rawMsg = err instanceof Error ? err.message : String(err);
        const classified = classifyGeminiError(rawMsg);
        attempts.push({
          model,
          status: classified.status,
          code: classified.code,
          message: rawMsg.slice(0, 240),
        });
        if (
          model === probeModels[probeModels.length - 1] ||
          classified.code === "GEMINI_API_KEY_INVALID" ||
          classified.code === "GEMINI_PERMISSION_DENIED"
        ) {
          return res.status(classified.status).json({
            ok: false,
            aiConfigured: true,
            mode: useStudioPrompt ? "studio" : "ping",
            modelAttempted: model,
            code: classified.code,
            attempts,
          });
        }
      }
    }
  });

  app.get("/api/embed-check", async (req, res) => {
    const rawUrl = typeof req.query.url === "string" ? req.query.url : "";
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return res.status(400).json({ embeddable: false, reason: "Invalid URL" });
    }

    if (parsed.protocol !== "https:" || !ALLOWED_EMBED_HOSTS.has(parsed.hostname)) {
      return res.status(403).json({ embeddable: false, reason: "Host not allowlisted" });
    }

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const upstream = await fetch(parsed.toString(), {
        method: "HEAD",
        redirect: "follow",
        signal: controller.signal,
      });
      clearTimeout(timer);

      const xfo = (upstream.headers.get("x-frame-options") || "").toLowerCase();
      const csp = (upstream.headers.get("content-security-policy") || "").toLowerCase();

      const blockedByXfo = xfo.includes("deny") || xfo.includes("sameorigin");
      const frameAncestorsMatch = csp.match(/frame-ancestors\s+([^;]+)/);
      const blockedByCsp =
        Boolean(frameAncestorsMatch) &&
        !frameAncestorsMatch![1].includes("*");

      res.json({
        embeddable: upstream.ok && !blockedByXfo && !blockedByCsp,
        status: upstream.status,
      });
    } catch {
      res.json({ embeddable: false, status: 0 });
    }
  });

  app.post("/api/eni", handleEniConversation);
  app.post("/api/elin", handleEniConversation);

  app.post("/api/contact", async (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const brand = typeof body.brand === "string" ? body.brand.trim().slice(0, 120) : "";
    const email = typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";
    const projectType =
      typeof body.projectType === "string" ? body.projectType.trim().slice(0, 100) : "";
    const preferredLanguage =
      typeof body.preferredLanguage === "string"
        ? body.preferredLanguage.trim().slice(0, 60)
        : "";
    const description =
      typeof body.description === "string" ? body.description.trim().slice(0, 2000) : "";

    if (!name || !email || !description) {
      return res.status(400).json({ error: "Required fields missing." });
    }

    const webhook = getContactWebhookUrl();
    if (!webhook) {
      return res.json({ delivered: true, channel: "whatsapp" });
    }

    try {
      const upstream = await fetch(webhook.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studio: "EN EDITIONS BY EDA",
          name,
          brand,
          email,
          projectType,
          preferredLanguage,
          description,
          submittedAt: new Date().toISOString(),
        }),
      });
      return res.json({ delivered: upstream.ok, mode: "webhook" });
    } catch {
      return res.status(502).json({ delivered: false });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: "custom",
    });
    app.use(vite.middlewares);

    app.get("*", async (req, res, next) => {
      if (req.path.startsWith("/api/") || path.extname(req.path)) {
        return next();
      }
      try {
        const rawHtml = fs.readFileSync(
          path.resolve(__dirname, "index.html"),
          "utf-8"
        );
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const origin = resolveRequestOrigin(req);
        const { html, statusCode } = injectLocalizedSeoHead(
          transformed,
          origin,
          req.path
        );
        res.status(statusCode).set({ "Content-Type": "text/html" }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath, { index: false }));

    app.get("*", (req, res) => {
      if (req.path.startsWith("/api/")) {
        return res.status(404).json({ error: "Not found." });
      }
      if (path.extname(req.path)) {
        return res.status(404).send("Not found.");
      }
      const indexFile = path.join(distPath, "index.html");
      if (!fs.existsSync(indexFile)) {
        return res.status(404).send("Build not found.");
      }
      const rawHtml = fs.readFileSync(indexFile, "utf-8");
      const origin = resolveRequestOrigin(req);
      const { html, statusCode } = injectLocalizedSeoHead(
        rawHtml,
        origin,
        req.path
      );
      return res.status(statusCode).set({ "Content-Type": "text/html" }).end(html);
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`EN EDITIONS BY EDA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
