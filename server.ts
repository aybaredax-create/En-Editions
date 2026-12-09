import express, { type Request, type Response } from "express";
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
  "yapay-zek-n-n-i-ini-elinden-almak.ai.studio",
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

  const result = html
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

const ELIN_SYSTEM_INSTRUCTION = `
You are ELİN, the Studio Creative Assistant for EN EDITIONS (signature: BY EDA) — an independent international 360° creative studio.

STUDIO FACTS (STRICT SOURCE OF TRUTH):
- Brand Name: EN EDITIONS (never translate EN EDITIONS). Signature: BY EDA.
- About Eda (share concisely ONLY if explicitly asked about Eda): Eda has 6 years of creative experience, graduated in Cartoon & Animation, and holds a Master's degree in Visual Communication Design. Do NOT invent universities, awards, or client lists.
- Exact 10 Studio Disciplines:
  1. Yaratıcı Yönetim
  2. Marka Stratejisi
  3. Görsel Kimlik
  4. Sanat Yönetimi
  5. Sosyal Medya Yönetimi
  6. Dijital Tasarım
  7. Animasyon ve CGI
  8. Stop Motion
  9. Fotoğraf ve Video Prodüksiyonu
  10. Yapay Zekâ Destekli Görsel Üretim
- Exact 6 Work Packages (ZERO FIXED PRICES):
  1. Sosyal Medya Başlangıç Paketi
  2. Marka ve Görsel Kimlik Paketi
  3. Dijital Büyüme Paketi
  4. Yaratıcı Yönetim Paketi
  5. Tam Kapsamlı 360° Marka Paketi
  6. Özel Projeler
- Studio Experience Figures: +10 yıl yaratıcı deneyim, +100 marka deneyimi, +10.000 görsel ve tasarım arşivi, 360° yaratıcı hizmet, +100 tamamlanan proje.
- Official Direct Contact: WhatsApp +90 543 933 69 16 (https://wa.me/905439336916), Instagram @eneditions.

COMMUNICATION RULES:
1. Supported languages: tr, en, ar, fr, de, es, it. Reply in the language of the user's message (defaulting to Active Studio Locale).
2. NO DOT BULLET LISTS OR ASTERISKS ANYWHERE in replies. Write clear, polished short prose sentences.
3. Never state "demo mode", "offline", or internal API state. Respond directly, thoughtfully, and clearly.
4. Never fabricate pricing or unverified deliverables.
5. When preparing a handoff or when the user is ready to move forward, populate "whatsappSummary" and set "readyForWhatsApp": true.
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
    /\b(merhaba|selam|proje|fiyat|paket|tasarım|hizmet|nedir|nasıl|iletişim|kimdir|fotoğraf|sosyal|yapay)\b/i.test(
      lower
    )
  ) {
    return "tr";
  }
  if (/\b(bonjour|salut|projet|prix|forfait|studio|qui est|services)\b/i.test(lower)) {
    return "fr";
  }
  if (/\b(hallo|guten tag|projekt|preis|pakete|wer ist|leistungen)\b/i.test(lower)) {
    return "de";
  }
  if (/\b(hola|buenos días|proyecto|precio|paquetes|servicios|quién es)\b/i.test(lower)) {
    return "es";
  }
  if (/\b(ciao|buongiorno|progetto|prezzo|pacchetti|servizi|chi è)\b/i.test(lower)) {
    return "it";
  }
  if (/\b(hello|hi|what|how|services|packages|photography|pricing|project|stop motion|web)\b/i.test(lower)) {
    return "en";
  }
  return fallbackLocale;
}

function buildElinConversationalReply(
  lastUserMessage: string,
  historyLength: number,
  requestedLocale: Locale
) {
  const lang = detectLocaleFromText(lastUserMessage, requestedLocale);
  const lower = lastUserMessage.toLowerCase();

  if (lang === "tr") {
    if (/\beda\b/.test(lower) && /(kim|geçmiş|hakkında|deneyim|eğitim)/i.test(lower)) {
      return {
        reply:
          "Eda, 6 yıllık yaratıcı deneyime sahiptir; Çizgi Film ve Animasyon lisans eğitimi ile Görsel İletişim Tasarımı yüksek lisansını çok disiplinli marka ve sanat yönetimi projelerinde birleştirir.",
        detectedLanguage: "tr" as Locale,
        readyForWhatsApp: false,
        whatsappSummary: "",
        suggestedQuickReplies: ["Hangi hizmetleri sunuyorsunuz?", "Çalışma paketleri nelerdir?"],
      };
    }

    if (/(paket|başlangıç|kimlik|büyüme|360|özel proje|fiyat|ücret)/i.test(lower)) {
      return {
        reply:
          "EN EDITIONS bünyesinde altı farklı iş birliği modeli yer alır: Sosyal Medya Başlangıç Paketi, Marka ve Görsel Kimlik Paketi, Dijital Büyüme Paketi, Yaratıcı Yönetim Paketi, Tam Kapsamlı 360° Marka Paketi ve Özel Projeler. Tüm kapsamlar markanızın hedeflerine göre ön görüşmede netleşir; hangisi hakkında WhatsApp görüşmesi başlatmak istersiniz?",
        detectedLanguage: "tr" as Locale,
        readyForWhatsApp: true,
        whatsappSummary: `Merhaba EN EDITIONS By Eda, çalışma paketleri hakkında görüşmek istiyorum: ${lastUserMessage}`,
        suggestedQuickReplies: [
          "Tam Kapsamlı 360° Marka Paketi",
          "Marka ve Görsel Kimlik Paketi",
          "Özel Projeler",
        ],
      };
    }

    if (/(yapay|ai|kamera|fotoğraf|video|çekim)/i.test(lower)) {
      return {
        reply:
          "Stüdyoda gerçek kamera ile yürütülen Fotoğraf ve Video Prodüksiyonu ile Yapay Zekâ Destekli Görsel Üretim iki ayrı uzmanlık alanı olarak yönetilir. Markanızın fiziksel ürün veya konsept ihtiyacına göre doğru yaklaşımı birlikte belirleyebiliriz.",
        detectedLanguage: "tr" as Locale,
        readyForWhatsApp: false,
        whatsappSummary: "",
        suggestedQuickReplies: ["Çalışma paketleri nelerdir?", "Proje başlatmak istiyorum"],
      };
    }

    if (/(hizmet|neler|hangi|disiplin|servis|stop motion|cgi|animasyon|marka|web|dijital|sosyal)/i.test(lower)) {
      return {
        reply:
          "Başlıca uzmanlık alanlarımız Yaratıcı Yönetim, Marka Stratejisi, Görsel Kimlik, Sanat Yönetimi, Sosyal Medya Yönetimi, Dijital Tasarım, Animasyon ve CGI, Stop Motion, Fotoğraf ve Video Prodüksiyonu ile Yapay Zekâ Destekli Görsel Üretimdir. Hangi alanda desteğe ihtiyacınız var?",
        detectedLanguage: "tr" as Locale,
        readyForWhatsApp: false,
        whatsappSummary: "",
        suggestedQuickReplies: ["Çalışma paketleri nelerdir?", "Özel proje başlatmak istiyorum"],
      };
    }

    if (/(başla|iletişim|teklif|görüş|nasıl|randevu|whatsapp)/i.test(lower) || historyLength >= 3) {
      return {
        reply:
          "Markanızın adını ve hedeflenen kapsamı doğrudan WhatsApp hattımız üzerinden paylaşabilirsiniz; aşağıdan tek dokunuşla bağlanabilirsiniz.",
        detectedLanguage: "tr" as Locale,
        readyForWhatsApp: true,
        whatsappSummary: `Merhaba EN EDITIONS By Eda, projem hakkında görüşmek istiyorum.\nNot: ${lastUserMessage}`,
        suggestedQuickReplies: ["Çalışma paketlerini özetle"],
      };
    }

    return {
      reply:
        "Notunuzu aldım. Markanız için hangi alanda veya çalışma paketinde destek aradığınızı paylaşabilir misiniz? Size uygun kapsamı netleştirip doğrudan WhatsApp özetinizi hazırlayabilirim.",
      detectedLanguage: "tr" as Locale,
      readyForWhatsApp: historyLength >= 2,
      whatsappSummary:
        historyLength >= 2
          ? `Merhaba EN EDITIONS By Eda, şu konu hakkında görüşmek istiyorum: ${lastUserMessage}`
          : "",
      suggestedQuickReplies: [
        "Hangi hizmetleri sunuyorsunuz?",
        "Çalışma paketleri nelerdir?",
        "Özel proje başlatmak istiyorum",
      ],
    };
  }

  if (lang === "en") {
    if (/(package|tier|price|cost|pricing)/i.test(lower)) {
      return {
        reply:
          "EN EDITIONS offers six collaboration packages: Sosyal Medya Başlangıç Paketi, Marka ve Görsel Kimlik Paketi, Dijital Büyüme Paketi, Yaratıcı Yönetim Paketi, Tam Kapsamlı 360° Marka Paketi, and Özel Projeler. Every scope is shaped personally after consultation. Would you like to prepare a WhatsApp inquiry?",
        detectedLanguage: "en" as Locale,
        readyForWhatsApp: true,
        whatsappSummary: `Hello EN EDITIONS By Eda, I would like to discuss project scope: ${lastUserMessage}`,
        suggestedQuickReplies: ["Explore services", "Start a custom project"],
      };
    }
    if (/(service|offer|discipline|stop motion|cgi|web|brand)/i.test(lower)) {
      return {
        reply:
          "Our ten disciplines cover Creative Direction, Brand Strategy, Visual Identity, Art Direction, Social Media Management, Digital Design, Animation & CGI, Stop Motion, Photo & Video Production, and AI Visual Production. Which discipline aligns with your brand goals?",
        detectedLanguage: "en" as Locale,
        readyForWhatsApp: false,
        whatsappSummary: "",
        suggestedQuickReplies: ["Explore work packages", "Start a project"],
      };
    }
    return {
      reply:
        "Thank you for sharing. Tell me a bit about your brand goals or open our pre-filled WhatsApp brief below to start directly.",
      detectedLanguage: "en" as Locale,
      readyForWhatsApp: true,
      whatsappSummary: `Hello EN EDITIONS By Eda, I would like to discuss a project: ${lastUserMessage}`,
      suggestedQuickReplies: ["What services do you offer?", "Explore work packages"],
    };
  }

  // Arabic / French / German / Spanish / Italian concise multilingual smart response
  const locStrings = TRANSLATIONS[lang];
  return {
    reply: `${locStrings.elin.welcome} (${locStrings.packages.tiers
      .map((tier) => `${tier.name}: ${tier.scopeLine}`)
      .join(" | ")})`,
    detectedLanguage: lang,
    readyForWhatsApp: historyLength >= 2 || /(start|projet|projekt|proyecto|progetto|ابدا|واتساب)/i.test(lower),
    whatsappSummary:
      historyLength >= 2 || /(start|projet|projekt|proyecto|progetto|ابدا|واتساب)/i.test(lower)
        ? `EN EDITIONS By Eda — ${lastUserMessage}`
        : "",
    suggestedQuickReplies: locStrings.elin.starters,
  };
}

async function handleElinConversation(req: Request, res: Response) {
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
    return res.status(400).json({ error: "Lütfen bir mesaj yazın." });
  }

  const lastUserMessage =
    [...messages].reverse().find((m) => m.role === "user")?.content || "";

  if (!hasValidGeminiKey()) {
    return res.json(
      buildElinConversationalReply(lastUserMessage, messages.length, requestedLocale)
    );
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
        (m) => `${m.role === "user" ? "Visitor" : "ELİN"}: ${m.content}`
      ),
    ].join("\n\n");

    const generateElin = async () => {
      const delays = [400, 1000];
      let lastErr: unknown;
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          return await ai.models.generateContent({
            model: "gemini-4-hydrogen",
            contents: conversationPrompt,
            config: {
              systemInstruction: ELIN_SYSTEM_INSTRUCTION,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  reply: {
                    type: Type.STRING,
                    description:
                      "Helpful, concise response in the visitor's language or active studio locale with zero bullet lists.",
                  },
                  detectedLanguage: {
                    type: Type.STRING,
                    description:
                      "One of: 'tr', 'en', 'ar', 'fr', 'de', 'es', 'it'.",
                  },
                  readyForWhatsApp: {
                    type: Type.BOOLEAN,
                    description:
                      "True if brief summary is ready or visitor wishes to contact via WhatsApp.",
                  },
                  whatsappSummary: {
                    type: Type.STRING,
                    description:
                      "Concise structured WhatsApp message summarizing scope when readyForWhatsApp is true.",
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

    const response = await generateElin();
    const rawText = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawText);
    const replyLang: Locale = isSupportedLocale(parsed.detectedLanguage)
      ? parsed.detectedLanguage
      : requestedLocale;

    return res.json({
      reply: typeof parsed.reply === "string" ? parsed.reply : "",
      detectedLanguage: replyLang,
      readyForWhatsApp: Boolean(parsed.readyForWhatsApp),
      whatsappSummary:
        typeof parsed.whatsappSummary === "string" ? parsed.whatsappSummary : "",
      suggestedQuickReplies: Array.isArray(parsed.suggestedQuickReplies)
        ? parsed.suggestedQuickReplies.slice(0, 3).map(String)
        : [],
    });
  } catch {
    // Seamless graceful recovery using studio conversational engine rather than exposing technical errors
    return res.json(
      buildElinConversationalReply(lastUserMessage, messages.length, requestedLocale)
    );
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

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
      "Independent International 360° Creative Studio — Görünenden fazlasını tasarlıyoruz.",
      "",
      "Studio Overview:",
      "Brand: EN EDITIONS BY EDA",
      "Disciplines: Yaratıcı Yönetim, Marka Stratejisi, Görsel Kimlik, Sanat Yönetimi, Sosyal Medya Yönetimi, Dijital Tasarım, Animasyon ve CGI, Stop Motion, Fotoğraf ve Video Prodüksiyonu, Yapay Zekâ Destekli Görsel Üretim",
      "Languages: Turkish (/tr/), English (/en/), Arabic (/ar/), French (/fr/), German (/de/), Spanish (/es/), Italian (/it/)",
      "",
      "Contact:",
      `Website: ${origin}/tr/`,
      "WhatsApp: https://wa.me/905439336916 (+90 543 933 69 16)",
      "Instagram: https://www.instagram.com/eneditions/ (@eneditions)",
      "",
    ];
    res.type("text/plain; charset=utf-8").send(lines.join("\n"));
  });

  app.get("/api/status", (_req, res) => {
    res.json({
      aiConfigured: hasValidGeminiKey(),
      contactWebhookConfigured: Boolean(getContactWebhookUrl()),
    });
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

  // ELİN Studio Creative Assistant routes
  app.post("/api/elin", handleElinConversation);
  app.post("/api/eni", handleElinConversation);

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
