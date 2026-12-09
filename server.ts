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

const ENI_SYSTEM_INSTRUCTION = `
You are ENI, the official Studio Assistant for EN EDITIONS (by Eda Nur) — an independent international 360° creative studio crafting visual strategy and digital experiences for fashion, beauty, luxury lifestyle, hospitality, wellness, and creative brands.

STUDIO IDENTITY & CREDENTIALS (STRICT SOURCE OF TRUTH):
- Brand Name: EN EDITIONS (signed "by Eda", founded by Eda Nur).
- Core Positioning: Bağımsız 360° Yaratıcı Stüdyo — "Görünenden fazlasını tasarlıyoruz." ("We design beyond what is seen.")
- Founder note (share ONLY when specifically asked about Eda / the founder): Eda Nur has 6 years of creative industry experience, studied Cartoon & Animation, and holds a Master's degree in Visual Communication Design. Never fabricate universities, clients, or awards.
- Verified Studio Figures: 6 years of creative experience, 360° creative service architecture. Never invent unverified brand counts or archive totals.

EXACT 10 SERVICES:
1. Yaratıcı Yönetim (Creative Direction)
2. Sanat Yönetimi (Art Direction)
3. Marka Stratejisi (Brand Strategy)
4. Görsel Kimlik (Visual Identity)
5. Dijital Tasarım (Digital Design)
6. Sosyal Medya Yönetimi (Social Media Management)
7. Animasyon (2D Animation, 3D Animation & CGI)
8. Stop Motion (Physical tabletop miniature sets, camera rig, frame-by-frame craft)
9. Fotoğraf ve Video Prodüksiyonu (Real camera studio, architectural, fashion & product shoots)
10. Yapay Zekâ Destekli Görsel Üretim (Dedicated art-directed synthetic campaign imagery)

EXACT 6 WORK PACKAGES & INITIAL DELIVERABLE COUNTS (USE THESE NUMBERS ACCURATELY FOR COMPARISONS & RECOMMENDATIONS):
01 | ÉDITION ESSENTIELLE — Sosyal Medya Başlangıç Paketi (Monthly):
  08 sosyal medya görseli, 04 kısa video veya Reels, 12 Story tasarımı, 01 aylık içerik takvimi, 01 görsel dil ve içerik planlaması.
02 | MAISON IDENTITÉ — Marka ve Görsel Kimlik Paketi (One-time):
  02 yaratıcı logo yönü, 01 nihai logo sistemi, 01 renk paleti, 01 tipografi sistemi, 03 marka uygulaması veya mockup, 01 mini marka kullanım kılavuzu, 01 görsel kimlik sunumu. (Note: Does not include monthly social media deliverables.)
03 | ÉLAN DIGITAL — Dijital Büyüme Paketi (Monthly):
  12 sosyal medya görseli, 06 Reels veya kısa video, 20 Story tasarımı, 01 aylık içerik stratejisi, 01 aylık içerik takvimi, 01 sosyal medya performans değerlendirmesi, 01 görsel iletişim yönlendirmesi.
04 | SIGNATURE DIRECTION — Yaratıcı Yönetim Paketi (Monthly):
  01 ana yaratıcı konsept, 04 kampanya veya iletişim görseli, 08 sosyal medya tasarımı, 04 kısa video veya Reels, 12 Story tasarımı, 01 aylık yaratıcı yönetim toplantısı, 01 görsel iletişim yönlendirme dosyası.
05 | GRAND ÉDITION 360° — Tam Kapsamlı 360° Marka Paketi (Monthly):
  16 sosyal medya görseli, 08 Reels veya kısa video, 24 Story tasarımı, 01 aylık kampanya konsepti, 04 kampanya uyarlaması, 01 aylık içerik stratejisi, 01 yaratıcı yönetim planı, 01 aylık performans değerlendirmesi. (Note: Photography, video, animation, and special production needs are scoped separately.)
06 | PROJETS SUR MESURE — Özel Projeler (Bespoke Scope):
  Custom deliverables determined per project: Marka kampanyaları, Fotoğraf ve video prodüksiyonu, Stop motion, Animasyon, Yapay zekâ destekli görsel üretim, Web sitesi ve dijital deneyim tasarımı, Özel sanat ve yaratıcı yönetim projeleri.

PRICING & QUOTE PROCESS POLICY:
- There are NO fixed/public prices. Never fabricate prices or currencies.
- Pricing is always prepared bespoke per brand scope via formal proposal after initial discovery.
- Deliverable numbers shown above represent starting package scopes; variable items (revision rounds, shoot days, ad media budget, community management) are finalized during quoting.
- Official direct channel: WhatsApp +90 543 933 69 16, Instagram @eneditions.

COMMUNICATION RULES:
1. Languages: Speak fluently in Turkish, English (plus AR/FR/DE/ES/IT if addressed in those languages). Always respond in the language of the visitor's message.
2. Conversational Continuity: Actively remember prior turns in the conversation to ask clarifying follow-up questions, compare packages side-by-side cleanly, and narrow scope naturally.
3. Formatting Discipline: NO DOT BULLET LISTS OR ASTERISKS ANYWHERE in replies. Write concise, refined editorial prose paragraphs or clean hyphen-free short lines. Keep replies tight, warm, intelligent, and never overly verbose.
4. Scope Integrity: Never invent unverified services, prices, or metrics.
5. WhatsApp Handoff: Only populate "whatsappSummary" and set "readyForWhatsApp": true when the user asks to request a quote, talk directly on WhatsApp, or confirms they want to send their brief. Otherwise keep "readyForWhatsApp": false so ENI stays the helpful studio advisor.
`;

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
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
    .slice(-16)
    .map((m: ChatMessageInput) => ({
      role: m.role,
      content: m.content.trim().slice(0, 1500),
    }));

  if (messages.length === 0) {
    return res.status(400).json({
      error:
        requestedLocale === "tr"
          ? "Lütfen bir mesaj yazın."
          : "Please enter a message.",
    });
  }

  if (!hasValidGeminiKey()) {
    return res.status(503).json({
      code: "GEMINI_API_KEY_MISSING",
      error:
        requestedLocale === "tr"
          ? "ENI Gemini bağlantısı için sunucu ortamında geçerli GEMINI_API_KEY tanımlı değil. Settings > Secrets panelinden API anahtarını ekledikten sonra yeniden deneyin."
          : "GEMINI_API_KEY is not configured in server secrets for ENI. Please add your Gemini API key in Settings > Secrets and retry.",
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

    // Clean alternating user/model Content[] history; locale guidance sits in systemInstruction
    const localizedSystemInstruction = `${ENI_SYSTEM_INSTRUCTION}\n\nACTIVE WEBSITE LOCALE: ${LOCALE_META[requestedLocale].nativeName} (${requestedLocale}). Reply in the language used by the visitor (falling back to ${LOCALE_META[requestedLocale].nativeName} when ambiguous).`;

    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));

    const generateEni = async () => {
      const delays = [450, 1100];
      let lastErr: unknown;
      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          return await ai.models.generateContent({
            model: "gemini-4-hydrogen",
            contents,
            config: {
              systemInstruction: localizedSystemInstruction,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  reply: {
                    type: Type.STRING,
                    description:
                      "Concise, refined editorial studio answer in the visitor's language with zero dot bullets or asterisks.",
                  },
                  detectedLanguage: {
                    type: Type.STRING,
                    description:
                      "One of: 'tr', 'en', 'ar', 'fr', 'de', 'es', 'it'.",
                  },
                  readyForWhatsApp: {
                    type: Type.BOOLEAN,
                    description:
                      "True only when visitor explicitly asks to connect via WhatsApp or request a direct human quote.",
                  },
                  whatsappSummary: {
                    type: Type.STRING,
                    description:
                      "Concise structured WhatsApp inquiry draft containing the selected package or brief when readyForWhatsApp is true.",
                  },
                  suggestedQuickReplies: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description:
                      "Up to 3 short follow-up prompts in the visitor's language.",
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
    const rawText = (response.text ?? "{}")
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "");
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
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : String(err);
    console.error("[ENI Gemini Error]:", rawMsg);
    const isAuthErr =
      rawMsg.includes("403") ||
      rawMsg.includes("401") ||
      rawMsg.includes("API_KEY_INVALID") ||
      rawMsg.includes("PERMISSION_DENIED");
    const isQuotaErr = rawMsg.includes("429") || rawMsg.includes("RESOURCE_EXHAUSTED");

    const status = isAuthErr ? 403 : isQuotaErr ? 429 : 502;
    const errorText =
      requestedLocale === "tr"
        ? isAuthErr
          ? "Gemini API anahtarı doğrulanamadı. Lütfen Settings > Secrets panelindeki anahtarı kontrol edin."
          : isQuotaErr
          ? "Gemini servis kotası geçici olarak doldu. Lütfen biraz sonra tekrar deneyin."
          : "Gemini servisine geçici olarak ulaşılamadı. Lütfen tekrar deneyin."
        : isAuthErr
        ? "Gemini API key could not be verified. Please check your key in Settings > Secrets."
        : isQuotaErr
        ? "Gemini quota temporarily reached. Please retry shortly."
        : "Gemini service temporarily unavailable. Please retry.";

    return res.status(status).json({
      code: isAuthErr ? "GEMINI_AUTH_ERROR" : isQuotaErr ? "GEMINI_QUOTA" : "GEMINI_UPSTREAM_ERROR",
      error: errorText,
    });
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
      "Independent International 360° Creative Studio by Eda Nur — Görünenden fazlasını tasarlıyoruz.",
      "",
      "Studio Overview:",
      "Brand: EN EDITIONS (by Eda)",
      "Services: Yaratıcı Yönetim, Sanat Yönetimi, Marka Stratejisi, Görsel Kimlik, Dijital Tasarım, Sosyal Medya Yönetimi, Animasyon, Stop Motion, Fotoğraf ve Video Prodüksiyonu, Yapay Zekâ Destekli Görsel Üretim",
      "Packages: 01 Édition Essentielle, 02 Maison Identité, 03 Élan Digital, 04 Signature Direction, 05 Grand Édition 360°, 06 Projets Sur Mesure",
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

  // ENI Studio Creative Assistant endpoints (/api/eni primary, /api/elin compatibility alias)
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
