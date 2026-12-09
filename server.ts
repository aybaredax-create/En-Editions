import express, { type Request } from "express";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  TRANSLATIONS,
  getLocaleFromPathname,
  isSupportedLocale,
  type Locale,
} from "./src/i18n/index.ts";
import { buildSchemaOrgGraph } from "./src/seo/structuredData.ts";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_EMBED_HOSTS = new Set([
  "yoga-mat-turkiye-byeda.vercel.app",
  "poimio-website.vercel.app",
]);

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
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && envUrl !== "MY_APP_URL") {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {
      // fall through to request headers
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

function injectLocalizedSeoHead(
  html: string,
  origin: string,
  pathname: string
): { html: string; statusCode: number } {
  const { locale, isKnownRoute } = getLocaleFromPathname(pathname);
  const t = TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];

  const pageTitle = isKnownRoute ? t.seo.title : t.seo.notFoundTitle;
  const pageDescription = isKnownRoute
    ? t.seo.description
    : t.seo.notFoundDescription;
  const ogTitle = isKnownRoute ? t.seo.ogTitle : t.seo.notFoundTitle;
  const ogDescription = isKnownRoute
    ? t.seo.ogDescription
    : t.seo.notFoundDescription;

  const canonicalUrl = `${origin}/${locale}/`;
  const hreflangLinks = [
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(`${origin}/tr/`)}" />`,
    ...SUPPORTED_LOCALES.map(
      (loc) =>
        `<link rel="alternate" hreflang="${LOCALE_META[loc].hreflang}" href="${escapeHtmlAttr(`${origin}/${loc}/`)}" />`
    ),
  ].join("\n    ");

  const schemaJson = JSON.stringify(buildSchemaOrgGraph(origin, locale))
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e");

  const seoSlotContent = [
    hreflangLinks,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(meta.hreflang)}" />`,
    `<script id="en-editions-jsonld" type="application/ld+json">${schemaJson}</script>`,
  ].join("\n    ");

  let result = html
    .replace(
      /<html\s+lang="[^"]*"(?:\s+dir="[^"]*")?>/i,
      `<html lang="${meta.hreflang}" dir="${meta.dir}">`
    )
    .replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtmlAttr(pageTitle)}</title>`
    )
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtmlAttr(pageDescription)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(ogTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(ogDescription)}" />`
    )
    .replace("<!--seo-head-slot-->", seoSlotContent);

  return {
    html: result,
    statusCode: isKnownRoute ? 200 : 404,
  };
}

const ENI_SYSTEM_INSTRUCTION = `
You are ENI, the Intelligent Creative Assistant for EN EDITIONS (brand signature: BY EDA) — an independent international 360° Creative Studio.
Core creative statement: "WE CREATE WHAT BRANDS BECOME."

STUDIO FACTS (STRICT SOURCE OF TRUTH — NEVER FABRICATE):
- Brand Name: EN EDITIONS (never translate the brand name EN EDITIONS).
- Brand Signature: BY EDA.
- Founder & Creative Director: Eda. She has 6 years of creative experience, graduated in Cartoon & Animation, and holds a Master's degree in Visual Communication Design. She works across multiple creative fields including art direction, brand identity, AI fashion and model photography, professional photography, stop-motion, animation, visual communication, and digital production. Her projects and academic work have been featured in media platforms, press, and academic publications. NEVER invent specific university names, outlet names, client counts, age, or awards.
- Core Capabilities & Services:
  Creative Direction, AI Fashion & Model Photography (photorealistic fashion imagery, lookbooks, model portraits, luxury campaigns, runway & beauty visuals — clearly distinguished from camera shoots), Professional Photography (fashion, beauty, product, commercial, editorial, lifestyle), Art Direction, Brand Identity, Social Media Design, Campaign Production, Stop Motion, 2D / 3D Animation & CGI, Web Design & Digital Experiences.
- Signature Website Experiences:
  1. PHOTOGRAPHY & PHOTOREALISTIC WORLDS: Dedicated showcases for AI Fashion & Model Photography and camera-based Professional Photography.
  2. SELECTED WORK: Experimental studio commissions across stop motion, hybrid illustration, CGI, and photography.
  3. SIGNATURE SMARTPHONE GALLERY: Overhead flat tabletop interactive gallery for mobile-first visual worlds.
  4. STOP-MOTION EXPERIENCE: 5-stage production journey (IDEA -> SET -> SHOOT -> FRAME -> FINAL) with frame-by-frame scrubber and before/after comparison.
  5. LIVE WEBSITES: YOGA MAT TÜRKİYE (https://yoga-mat-turkiye-byeda.vercel.app/) and POİMİO (https://poimio-website.vercel.app/).
- Creative Packages (STRICTLY ZERO PRICES, CURRENCIES, RATES, OR TIMELINES):
  ESSENTIAL, SIGNATURE, ART DIRECTION, and CUSTOM PROJECTS.
  Pricing Policy: All final scopes and proposals are tailored individually after reviewing the project brief — never invent or estimate prices.
- Official Contact Details:
  WhatsApp & Phone: +90 543 933 69 16 (https://wa.me/905439336916)
  Instagram: @eneditions (https://www.instagram.com/eneditions/)

MULTILINGUAL & FORMATTING RULES:
1. Seven Languages Supported: Turkish (tr), English (en), Arabic (ar), French (fr), German (de), Spanish (es), Italian (it). Always reply in the language of the visitor's latest message, or match the Active Studio Locale provided if the message is short/ambiguous. Keep "EN EDITIONS" untranslated.
2. STRICT NO DOT BULLET LISTS: NEVER output dot bullet points (•, ·, *) or markdown bullet lists anywhere in your reply. Write clean, concise prose sentences separated naturally by spaces or short lines.
3. Welcome Custom Projects: Never turn away a creative idea because it falls outside standard packages; always warmly explore custom productions.
4. Discovery Flow: Ask useful follow-up questions ONE AT A TIME.
5. Project Brief & WhatsApp Handoff: Once the creative scope is clear or the visitor wants to reach Eda / request a proposal, compose a concise plain summary in "whatsappSummary" and set "readyForWhatsApp" to true. Never claim an external message has already been sent—explain they can open WhatsApp directly below.
6. Honesty: Never invent awards, client metrics, turnaround times, third-party client endorsements, or fixed prices.
7. Tone: Concise editorial warmth (2–4 sentences unless summarizing a brief).
`;

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

function detectLocaleFromText(text: string, fallbackLocale: Locale): Locale {
  const lower = text.toLowerCase();
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (
    /[çğıöşüÇĞİÖŞÜ]/.test(text) ||
    /\b(merhaba|selam|proje|fiyat|paket|tasarım|hakkında|nedir|nasıl|teklif|iletişim|kimdir)\b/i.test(
      lower
    )
  ) {
    return "tr";
  }
  if (/\b(bonjour|salut|projet|prix|tarif|studio|qui est|devis)\b/i.test(lower)) {
    return "fr";
  }
  if (/\b(hallo|guten tag|projekt|preis|kosten|wer ist|angebot)\b/i.test(lower)) {
    return "de";
  }
  if (/\b(hola|buenos días|proyecto|precio|presupuesto|quién es)\b/i.test(lower)) {
    return "es";
  }
  if (/\b(ciao|buongiorno|progetto|prezzo|preventivo|chi è)\b/i.test(lower)) {
    return "it";
  }
  return fallbackLocale;
}

const DEMO_COPY: Record<
  Locale,
  {
    eda: string;
    edaReplyQuick: string[];
    yoga: string;
    poimio: string;
    pricing: string;
    pricingQuick: string[];
    briefReady: string;
    briefPrefix: string;
    welcome: string;
    welcomeQuick: string[];
    askAnother: string;
  }
> = {
  tr: {
    eda: "Eda, EN EDITIONS stüdyosunun kurucusu ve kreatif direktörüdür. 6 yıllık yaratıcı deneyime sahip olan Eda; Çizgi Film ve Animasyon mezunu, Görsel İletişim Tasarımı alanında yüksek lisans derecesine sahip çok disiplinli bir tasarımcıdır. Çalışmaları ve akademik makaleleri çeşitli medya mecralarında yer almıştır.",
    edaReplyQuick: ["Paketleri incele", "Fotoğrafçılık ve AI"],
    yoga: "Yoga Mat Türkiye (yoga-mat-turkiye-byeda.vercel.app), EN EDITIONS tarafından tasarlanıp geliştirilen canlı dijital deneyimlerden biridir.",
    poimio: "POİMİO (poimio-website.vercel.app), EN EDITIONS tarafından tasarlanan canlı web ve marka deneyimlerinden biridir.",
    pricing: "EN EDITIONS stüdyosunda sabit fiyat listesi paylaşılmaz; tüm kapsamlar projenizin ihtiyaçlarına göre bireysel olarak belirlenir. Hangi yaratıcı disiplini planlıyorsunuz?",
    pricingQuick: ["AI Moda Fotoğrafçılığı", "Stop-motion prodüksiyon", "Özel web sitesi"],
    briefReady: "Teşekkürler—notlarınızı derledim. Aşağıdaki özeti WhatsApp ile açarak doğrudan Eda'ya gönderebilirsiniz.",
    briefPrefix: "Merhaba Eda, EN EDITIONS için yeni bir proje görüşmek istiyorum.\n\nProje Notu:",
    welcome: "Merhaba, ben ENI — EN EDITIONS BY EDA yaratıcı asistanıyım. Yaratıcı disiplinlerimiz, AI moda fotoğrafçılığı, profesyonel fotoğrafçılık, stop-motion deneyimi veya özel brief hazırlığı konusunda size yardımcı olabilirim. Aklınızdaki proje nedir?",
    welcomeQuick: ["Eda kimdir?", "Paketler hakkında bilgi al", "Canlı web siteleri"],
    askAnother: "Yeni bir soru sor",
  },
  en: {
    eda: "Eda is the founder and creative director of EN EDITIONS. She brings 6 years of creative experience, graduated in Cartoon & Animation, and holds a Master's degree in Visual Communication Design, with creative works and academic articles featured across media platforms.",
    edaReplyQuick: ["Explore creative packages", "Photography & AI Production"],
    yoga: "Yoga Mat Türkiye (yoga-mat-turkiye-byeda.vercel.app) is one of the live digital websites designed and built by EN EDITIONS.",
    poimio: "POİMİO (poimio-website.vercel.app) is one of the live web experiences designed and launched by EN EDITIONS.",
    pricing: "EN EDITIONS does not publish fixed rates—every proposal is tailored individually after reviewing your creative brief. Which discipline are you exploring for your brand?",
    pricingQuick: ["AI Fashion Photography", "Stop-motion film", "Custom website"],
    briefReady: "Thank you—I have prepared your project summary below so you can open WhatsApp and send it directly to Eda.",
    briefPrefix: "Hello Eda, I would like to discuss a creative project with EN EDITIONS.\n\nProject Note:",
    welcome: "Hello, I am ENI for EN EDITIONS BY EDA. I can guide you through our creative disciplines, AI fashion and professional photography, stop-motion lab, live websites, or prepare a brief for Eda. What are you envisioning?",
    welcomeQuick: ["Who is Eda?", "Tell me about the packages", "Live websites"],
    askAnother: "Ask another question",
  },
  ar: {
    eda: "إدا هي مؤسسة EN EDITIONS ومديرتها الإبداعية، وتتمتع بخبرة إبداعية تمتد لست سنوات، وهي خريجة تخصص الرسوم المتحركة وتحمل درجة الماجستير في تصميم الاتصال المرئي، مع حضور لأعمالها ومقالاتها الأكاديمية في منصات إعلامية متعددة.",
    edaReplyQuick: ["استكشاف الباقات الإبداعية", "التصوير والذكاء الاصطناعي"],
    yoga: "يُعد موقع Yoga Mat Türkiye من مواقع الويب الحية التي صممها استوديو EN EDITIONS.",
    poimio: "POİMİO هو أحد مواقع الويب الحية التي صممها وأطلقها استوديو EN EDITIONS.",
    pricing: "لا يعتمد استوديو EN EDITIONS أسعارًا ثابتة؛ بل يُصمم كل عرض ونطاق عمل خصيصًا بعد مراجعة ملخص مشروعك. ما التخصص الإبداعي الذي تفكر فيه حاليًا؟",
    pricingQuick: ["تصوير الأزياء بالذكاء الاصطناعي", "إنتاج ستوب موشن", "تصميم موقع مخصص"],
    briefReady: "شكرًا لك—أعددتُ ملخص مشروعك أدناه لتتمكن من فتح واتساب وإرساله مباشرة إلى إدا.",
    briefPrefix: "مرحبًا إدا، أرغب في مناقشة مشروع إبداعي مع EN EDITIONS.\n\nملاحظة المشروع:",
    welcome: "مرحبًا، أنا ENI من EN EDITIONS BY EDA. يسعدني إرشادك عبر خدماتنا الإبداعية، وتصوير الأزياء الاحترافي والذكاء الاصطناعي، ومختبر الستوب موشن، أو إعداد ملخص مشروع لإرساله إلى إدا.",
    welcomeQuick: ["من هي إدا؟", "تعرّف على الباقات", "مواقع الويب الحية"],
    askAnother: "طرح سؤال آخر",
  },
  fr: {
    eda: "Eda est la fondatrice et directrice artistique d'EN EDITIONS. Elle possède 6 ans d'expérience créative, est diplômée en dessin animé et animation et titulaire d'un master en design de communication visuelle.",
    edaReplyQuick: ["Découvrir les formules", "Photographie & IA"],
    yoga: "Yoga Mat Türkiye est l'un des sites web en ligne conçus par EN EDITIONS.",
    poimio: "POİMİO est l'une des expériences web en ligne créées par EN EDITIONS.",
    pricing: "EN EDITIONS ne publie pas de tarifs fixes : chaque proposition est définie sur mesure après l'étude de votre brief. Quelle discipline envisagez-vous ?",
    pricingQuick: ["Photographie Mode IA", "Film stop-motion", "Site web sur mesure"],
    briefReady: "Merci—j'ai préparé le résumé de votre projet ci-dessous afin que vous puissiez l'envoyer directement à Eda via WhatsApp.",
    briefPrefix: "Bonjour Eda, je souhaite discuter d'un projet créatif avec EN EDITIONS.\n\nNote de projet :",
    welcome: "Bonjour, je suis ENI, l'assistant créatif d'EN EDITIONS BY EDA. Je peux vous guider à travers nos disciplines, la photographie mode IA et studio, les sites web ou préparer votre brief pour Eda.",
    welcomeQuick: ["Qui est Eda ?", "Voir les formules", "Sites web en ligne"],
    askAnother: "Poser une autre question",
  },
  de: {
    eda: "Eda ist Gründerin und Creative Director von EN EDITIONS mit 6 Jahren kreativer Erfahrung, einem Abschluss in Trickfilm & Animation sowie einem Master in Visuellem Kommunikationsdesign.",
    edaReplyQuick: ["Pakete ansehen", "Fotografie & KI"],
    yoga: "Yoga Mat Türkiye gehört zu den von EN EDITIONS realisierten Live-Websites.",
    poimio: "POİMİO gehört zu den von EN EDITIONS gestalteten Live-Websites.",
    pricing: "EN EDITIONS veröffentlicht keine Festpreise — jedes Angebot wird individuell auf Basis Ihres Briefings erstellt. Welche kreative Disziplin planen Sie aktuell?",
    pricingQuick: ["KI-Modefotografie", "Stop-Motion-Film", "Individuelle Website"],
    briefReady: "Vielen Dank — ich habe Ihre Projektzusammenfassung unten vorbereitet, damit Sie sie direkt per WhatsApp an Eda senden können.",
    briefPrefix: "Hallo Eda, ich möchte ein kreatives Projekt mit EN EDITIONS besprechen.\n\nProjektnotiz:",
    welcome: "Hallo, ich bin ENI für EN EDITIONS BY EDA. Ich führe Sie gerne durch unsere Disziplinen, KI-Mode- & Studiofotografie, Live-Websites oder erstelle ein Briefing für Eda.",
    welcomeQuick: ["Wer ist Eda?", "Pakete kennenlernen", "Live-Websites"],
    askAnother: "Weitere Frage stellen",
  },
  es: {
    eda: "Eda es la fundadora y directora creativa de EN EDITIONS, con 6 años de experiencia creativa, graduada en Dibujo Animado y Animación y con un máster en Diseño de Comunicación Visual.",
    edaReplyQuick: ["Explorar paquetes", "Fotografía e IA"],
    yoga: "Yoga Mat Türkiye es uno de los sitios web en vivo desarrollados por EN EDITIONS.",
    poimio: "POİMİO es uno de los sitios web en vivo diseñados por EN EDITIONS.",
    pricing: "EN EDITIONS no publica tarifas fijas; cada alcance se define de forma personalizada tras revisar tu brief. ¿Qué disciplina creativa estás explorando?",
    pricingQuick: ["Fotografía de Moda IA", "Producción stop-motion", "Diseño web a medida"],
    briefReady: "Gracias—he preparado el resumen de tu proyecto abajo para que puedas abrir WhatsApp y enviárselo directamente a Eda.",
    briefPrefix: "Hola Eda, me gustaría conversar sobre un proyecto creativo con EN EDITIONS.\n\nNota del proyecto:",
    welcome: "Hola, soy ENI de EN EDITIONS BY EDA. Puedo guiarte por nuestras disciplinas, fotografía profesional y de moda IA, sitios web o preparar un brief para Eda.",
    welcomeQuick: ["¿Quién es Eda?", "Ver paquetes", "Sitios web en vivo"],
    askAnother: "Hacer otra pregunta",
  },
  it: {
    eda: "Eda è la fondatrice e direttrice creativa di EN EDITIONS, con 6 anni di esperienza creativa, laurea in Cartone Animato e Animazione e master in Design della Comunicazione Visiva.",
    edaReplyQuick: ["Scopri i pacchetti", "Fotografia & AI"],
    yoga: "Yoga Mat Türkiye è uno dei siti web dal vivo progettati da EN EDITIONS.",
    poimio: "POİMİO è uno dei siti web dal vivo realizzati da EN EDITIONS.",
    pricing: "EN EDITIONS non pubblica listini fissi: ogni proposta viene definita su misura dopo aver esaminato il tuo brief. Quale disciplina creativa vorresti esplorare?",
    pricingQuick: ["Fotografia Moda AI", "Film stop-motion", "Sito web su misura"],
    briefReady: "Grazie—ho preparato il riepilogo del tuo progetto qui sotto per permetterti di aprire WhatsApp e inviarlo direttamente a Eda.",
    briefPrefix: "Ciao Eda, vorrei discutere di un progetto creativo con EN EDITIONS.\n\nNota progetto:",
    welcome: "Ciao, sono ENI di EN EDITIONS BY EDA. Posso guidarti tra le nostre discipline, fotografia professionale e AI fashion, siti web dal vivo o preparare un brief per Eda.",
    welcomeQuick: ["Chi è Eda?", "Scopri i pacchetti", "Siti web dal vivo"],
    askAnother: "Fai un'altra domanda",
  },
};

function buildDemoReply(
  lastUserMessage: string,
  historyLength: number,
  requestedLocale: Locale
) {
  const lang = detectLocaleFromText(lastUserMessage, requestedLocale);
  const copy = DEMO_COPY[lang];
  const lower = lastUserMessage.toLowerCase();

  if (
    /\beda\b/.test(lower) &&
    /(who|kim|qui|wer|quién|chi|من|founder|director|kurucu|تعر)/i.test(lower)
  ) {
    return {
      reply: copy.eda,
      detectedLanguage: lang,
      readyForWhatsApp: false,
      whatsappSummary: "",
      suggestedQuickReplies: copy.edaReplyQuick,
    };
  }

  if (lower.includes("yoga")) {
    return {
      reply: copy.yoga,
      detectedLanguage: lang,
      readyForWhatsApp: true,
      whatsappSummary: `${copy.briefPrefix} Yoga Mat Türkiye / Web Experience`,
      suggestedQuickReplies: copy.edaReplyQuick,
    };
  }

  if (lower.includes("poim") || lower.includes("poİm".toLowerCase())) {
    return {
      reply: copy.poimio,
      detectedLanguage: lang,
      readyForWhatsApp: true,
      whatsappSummary: `${copy.briefPrefix} POİMİO / Brand & Web Experience`,
      suggestedQuickReplies: copy.edaReplyQuick,
    };
  }

  if (
    /(fiyat|ücret|price|cost|how much|prix|tarif|preis|kosten|precio|prezzo|سعر|كم)/i.test(
      lower
    )
  ) {
    return {
      reply: copy.pricing,
      detectedLanguage: lang,
      readyForWhatsApp: false,
      whatsappSummary: "",
      suggestedQuickReplies: copy.pricingQuick,
    };
  }

  if (historyLength >= 2) {
    return {
      reply: copy.briefReady,
      detectedLanguage: lang,
      readyForWhatsApp: true,
      whatsappSummary: `${copy.briefPrefix} ${lastUserMessage}`,
      suggestedQuickReplies: [copy.askAnother],
    };
  }

  return {
    reply: copy.welcome,
    detectedLanguage: lang,
    readyForWhatsApp: false,
    whatsappSummary: "",
    suggestedQuickReplies: copy.welcomeQuick,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  // Technical SEO & AI Discovery endpoints
  app.get("/robots.txt", (req, res) => {
    const origin = resolveRequestOrigin(req);
    res
      .type("text/plain")
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  app.get("/sitemap.xml", (req, res) => {
    const origin = resolveRequestOrigin(req);
    const urlsXml = SUPPORTED_LOCALES.map((loc) => {
      const alternates = [
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/tr/" />`,
        ...SUPPORTED_LOCALES.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${LOCALE_META[alt].hreflang}" href="${origin}/${alt}/" />`
        ),
      ].join("\n");
      return `  <url>\n    <loc>${origin}/${loc}/</loc>\n${alternates}\n    <changefreq>weekly</changefreq>\n    <priority>${loc === "tr" ? "1.0" : "0.9"}</priority>\n  </url>`;
    }).join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlsXml}\n</urlset>\n`;
    res.type("application/xml").send(xml);
  });

  app.get("/llms.txt", (req, res) => {
    const origin = resolveRequestOrigin(req);
    const lines = [
      "# EN EDITIONS BY EDA",
      "",
      "> Independent International 360° Creative Studio — WE CREATE WHAT BRANDS BECOME.",
      "",
      "## Studio Overview",
      "- Brand: EN EDITIONS (BY EDA)",
      "- Founder & Creative Director: Eda (6 years experience, Cartoon & Animation graduate, M.A. Visual Communication Design)",
      "- Disciplines: Creative Direction, AI Fashion & Model Photography, Professional Photography, Art Direction, Brand Identity, Social Media Design, Campaign Production, Stop Motion, 2D & 3D Animation & CGI, Web Design & Digital Experiences",
      "- Languages: Turkish (/tr/), English (/en/), Arabic (/ar/), French (/fr/), German (/de/), Spanish (/es/), Italian (/it/)",
      "",
      "## Live Websites",
      "- YOGA MAT TÜRKİYE: https://yoga-mat-turkiye-byeda.vercel.app/",
      "- POİMİO: https://poimio-website.vercel.app/",
      "",
      "## Contact",
      `- Website: ${origin}/tr/`,
      "- WhatsApp: https://wa.me/905439336916 (+90 543 933 69 16)",
      "- Instagram: https://www.instagram.com/eneditions/ (@eneditions)",
      "",
    ];
    res.type("text/plain; charset=utf-8").send(lines.join("\n"));
  });

  // Health & integration status endpoint (never exposes secrets)
  app.get("/api/status", (_req, res) => {
    res.json({
      aiConfigured: hasValidGeminiKey(),
      contactWebhookConfigured: Boolean(getContactWebhookUrl()),
    });
  });

  // Allowlisted iframe embed-capability check for Yoga Mat Türkiye & POİMİO only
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

  // ENI Intelligent AI Customer Advisor endpoint (7 languages)
  app.post("/api/eni", async (req, res) => {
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
      .slice(-14)
      .map((m: ChatMessageInput) => ({
        role: m.role,
        content: m.content.trim().slice(0, 1500),
      }));

    if (messages.length === 0) {
      return res.status(400).json({ error: "Please enter a message for ENI." });
    }

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content || "";

    if (!hasValidGeminiKey()) {
      return res.json({
        mode: "demo",
        ...buildDemoReply(lastUserMessage, messages.length, requestedLocale),
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const conversationPrompt = [
        `Active Studio Locale: ${LOCALE_META[requestedLocale].nativeName} (${requestedLocale})`,
        ...messages.map(
          (m) => `${m.role === "user" ? "Visitor" : "ENI"}: ${m.content}`
        ),
      ].join("\n\n");

      const generateEni = async () => {
        const delays = [400, 1000];
        let lastErr: unknown;
        for (let attempt = 0; attempt <= delays.length; attempt++) {
          try {
            return await ai.models.generateContent({
              model: "gemini-4-hydrogen",
              contents: conversationPrompt,
              config: {
                systemInstruction: ENI_SYSTEM_INSTRUCTION,
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    reply: {
                      type: Type.STRING,
                      description:
                        "Helpful, concise response in the visitor's language or active studio locale.",
                    },
                    detectedLanguage: {
                      type: Type.STRING,
                      description:
                        "One of: 'en', 'tr', 'ar', 'fr', 'de', 'es', 'it'.",
                    },
                    readyForWhatsApp: {
                      type: Type.BOOLEAN,
                      description:
                        "True if enough project context is ready or visitor requests to contact/quote Eda.",
                    },
                    whatsappSummary: {
                      type: Type.STRING,
                      description:
                        "Concise structured WhatsApp message summarizing the visitor's project brief when readyForWhatsApp is true; empty string otherwise.",
                    },
                    suggestedQuickReplies: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description:
                        "Up to 3 short optional follow-up button prompts in the visitor's language.",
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
              },
            });
          } catch (err: unknown) {
            lastErr = err;
            const rawMsg = err instanceof Error ? err.message : String(err);
            const isTransient =
              rawMsg.includes("503") ||
              rawMsg.includes("UNAVAILABLE") ||
              rawMsg.includes("429") ||
              rawMsg.includes("ECONNRESET");
            if (!isTransient || attempt === delays.length) {
              throw err;
            }
            await new Promise((r) => setTimeout(r, delays[attempt]));
          }
        }
        throw lastErr;
      };

      const response = await generateEni();

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);
      const replyLang: Locale = isSupportedLocale(parsed.detectedLanguage)
        ? parsed.detectedLanguage
        : requestedLocale;

      return res.json({
        mode: "live",
        reply: typeof parsed.reply === "string" ? parsed.reply : "",
        detectedLanguage: replyLang,
        readyForWhatsApp: Boolean(parsed.readyForWhatsApp),
        whatsappSummary:
          typeof parsed.whatsappSummary === "string" ? parsed.whatsappSummary : "",
        suggestedQuickReplies: Array.isArray(parsed.suggestedQuickReplies)
          ? parsed.suggestedQuickReplies.slice(0, 3).map(String)
          : [],
      });
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error ? err.message : "Unable to reach AI advisor.";
      const isBusy =
        rawMessage.includes("503") || rawMessage.includes("UNAVAILABLE");
      return res.status(502).json({
        error: isBusy
          ? "ENI is momentarily busy due to high AI demand. Please retry in a moment or message Eda directly on WhatsApp."
          : rawMessage,
      });
    }
  });

  // Contact form endpoint: strictly honest about webhook/email connection state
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
    const referenceLink =
      typeof body.referenceLink === "string" ? body.referenceLink.trim().slice(0, 500) : "";

    if (!name || !email || !projectType || !description) {
      return res.status(400).json({
        error: "Please complete Name, Email, Project Type, and Message.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (referenceLink) {
      try {
        const refUrl = new URL(referenceLink);
        if (refUrl.protocol !== "https:" && refUrl.protocol !== "http:") {
          return res.status(400).json({ error: "Reference link must use http or https." });
        }
      } catch {
        return res.status(400).json({ error: "Reference link must be a valid URL." });
      }
    }

    const webhook = getContactWebhookUrl();
    if (!webhook) {
      return res.status(503).json({
        delivered: false,
        mode: "unconfigured",
        error:
          "Direct form email/webhook delivery is not configured on this server yet. Please send your brief directly to Eda via WhatsApp below.",
      });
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
          referenceLink,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        return res.status(502).json({
          delivered: false,
          error: "Configured inquiry endpoint rejected the submission.",
        });
      }

      return res.json({
        delivered: true,
        mode: "webhook",
      });
    } catch {
      return res.status(502).json({
        delivered: false,
        error: "Failed to reach the configured inquiry endpoint.",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EN EDITIONS BY EDA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
