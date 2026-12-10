import { useEffect, useRef, useState } from "react";
import { X, Send, ArrowUpRight, RotateCcw } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { Locale, StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";

interface EniMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  whatsappSummary?: string;
  readyForWhatsApp?: boolean;
  quickReplies?: string[];
}

const ENI_SESSION_KEY = "en_editions_eni_chat_v1";

function stripBulletArtifacts(text: string): string {
  return text
    .replace(/\*\*/g, "")
    .replace(/^[•·●▪◦\-*]\s*/gm, "")
    .replace(/\s+[•·●]\s+/g, " — ")
    .trim();
}

function EniPixelAvatar({ sizeClass }: { sizeClass: string }) {
  return (
    <div
      className={`${sizeClass} overflow-hidden bg-[#10101A] border border-[#C4B3D6]/35 shrink-0`}
    >
      <img
        src={STUDIO_ASSETS.eniAvatar}
        alt="ENI — EN EDITIONS Studio Assistant"
        draggable={false}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}

export function ElinAssistant({
  t,
  locale,
}: {
  t: StudioTranslations;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<EniMessage[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = sessionStorage.getItem(ENI_SESSION_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 1) {
            return parsed;
          }
        }
      } catch {
        // ignore storage restrictions
      }
    }
    return [
      {
        id: "welcome",
        role: "assistant",
        content: t.elin.welcome,
        quickReplies: t.elin.starters,
      },
    ];
  });
  const [input, setInput] = useState("");
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [
          {
            id: "welcome",
            role: "assistant",
            content: t.elin.welcome,
            quickReplies: t.elin.starters,
          },
        ];
      }
      return prev;
    });
  }, [locale, t.elin.welcome, t.elin.starters]);

  useEffect(() => {
    try {
      if (messages.length > 1) {
        sessionStorage.setItem(ENI_SESSION_KEY, JSON.stringify(messages.slice(-24)));
      } else {
        sessionStorage.removeItem(ENI_SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
  }, [input]);

  const resetChat = () => {
    if (loading) return;
    setErrorMsg(null);
    setLastFailedText(null);
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: t.elin.welcome,
        quickReplies: t.elin.starters,
      },
    ]);
  };

  const sendMessage = async (textToSend: string, isRetry = false) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    setLastFailedText(null);
    trackEvent("eni_interaction", { locale });

    const updatedMessages = isRetry
      ? messages
      : [
          ...messages,
          {
            id: `u-${Date.now()}`,
            role: "user" as const,
            content: trimmed,
          },
        ];

    if (!isRetry) {
      setMessages(updatedMessages);
      setInput("");
    }
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 28000);

    try {
      const res = await fetch("/api/eni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          locale,
          messages: updatedMessages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const rawBody = await res.text();
      let data: Record<string, unknown> = {};
      try {
        data = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        data = {};
      }

      if (!res.ok) {
        if (data?.code === "GEMINI_API_KEY_MISSING") {
          setErrorMsg(t.elin.errorMissingKey);
        } else if (typeof data?.error === "string" && data.error.trim()) {
          setErrorMsg(data.error);
        } else {
          setErrorMsg(t.elin.errorFallback);
        }
        setLastFailedText(trimmed);
        return;
      }

      const replyText =
        typeof data.reply === "string" && data.reply.trim()
          ? stripBulletArtifacts(data.reply)
          : t.elin.errorFallback;

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: replyText,
          whatsappSummary:
            typeof data.whatsappSummary === "string" ? data.whatsappSummary : undefined,
          readyForWhatsApp: Boolean(data.readyForWhatsApp),
          quickReplies: Array.isArray(data.suggestedQuickReplies)
            ? data.suggestedQuickReplies.map(String)
            : [],
        },
      ]);
    } catch {
      setErrorMsg(t.elin.errorFallback);
      setLastFailedText(trimmed);
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-50 flex flex-col items-end">
      {open && (
        <section
          aria-label={`${t.elin.name} — ${t.elin.subtitle}`}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[410px] max-h-[75dvh] bg-[#161621] text-[#FAF6EE] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Chat Header with Pixel-Art ENI Profile Avatar */}
          <div className="px-4 py-3.5 border-b border-white/12 flex items-center justify-between bg-[#10101A]">
            <div className="flex items-center gap-3 min-w-0">
              <EniPixelAvatar sizeClass="w-10 h-10 rounded-sm" />
              <div className="flex items-baseline gap-2 min-w-0 truncate">
                <span className="font-editorial text-xl tracking-wide text-[#FAF6EE] leading-none shrink-0">
                  {t.elin.name}
                </span>
                <span aria-hidden="true" className="text-white/30 text-sm font-light">
                  |
                </span>
                <p className="text-xs text-[#C4B3D6]/90 truncate">
                  {t.elin.subtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetChat}
                  disabled={loading}
                  aria-label="Sohbeti sıfırla"
                  title="Sohbeti sıfırla"
                  className="p-1.5 text-white/55 hover:text-white disabled:opacity-35 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Kapat"
                className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 text-xs sm:text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#B81D2B] text-white"
                      : "bg-[#1D1C2A] text-[#FAF6EE] border border-white/12"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>

                {msg.readyForWhatsApp && msg.whatsappSummary && (
                  <div className="mt-2 max-w-[88%] p-3 bg-[#10101A] border border-white/12 space-y-2.5">
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[#C4B3D6]">
                      {t.elin.briefTitle}
                    </p>
                    <p className="text-xs text-[#E3D8E6] whitespace-pre-line">
                      {msg.whatsappSummary}
                    </p>
                    <a
                      href={buildWhatsAppUrl(msg.whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", { source: "eni_brief" })
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#FAF6EE] text-[#10101A] text-[11px] tracking-[0.12em] font-semibold hover:bg-[#B81D2B] hover:text-white transition-colors"
                    >
                      <span>{t.elin.openWhatsApp}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                    </a>
                  </div>
                )}

                {msg.role === "assistant" &&
                  msg.quickReplies &&
                  msg.quickReplies.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr}
                          type="button"
                          onClick={() => sendMessage(qr)}
                          className="px-2.5 py-1 text-[11px] bg-white/[0.04] border border-white/15 text-[#E3DFEC] hover:bg-white/12 hover:text-white transition-colors cursor-pointer text-start"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#C4B3D6]/85 italic">
                <span className="inline-block w-1.5 h-1.5 bg-[#C4B3D6] animate-pulse" />
                <span>{t.elin.thinking}</span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3 bg-[#24141C] border border-[#B81D2B]/45 text-xs text-[#F2EFE9] space-y-2.5">
                <p>{errorMsg}</p>
                <div className="flex flex-wrap items-center gap-3">
                  {lastFailedText && (
                    <button
                      type="button"
                      onClick={() => sendMessage(lastFailedText, true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{t.elin.retry}</span>
                    </button>
                  )}
                  <a
                    href={buildWhatsAppUrl(
                      "Merhaba EN EDITIONS by Eda, bir proje hakkında görüşmek istiyorum."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white underline"
                  >
                    <span>{t.elin.whatsappDirect}</span>
                    <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-white/12 bg-[#10101A] flex items-end gap-2"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder={t.elin.placeholder}
              aria-label={t.elin.placeholder}
              className="flex-1 resize-none bg-[#1D1C2A] border border-white/15 px-3 py-2 text-xs leading-relaxed text-white placeholder:text-white/40 focus:outline-none focus:border-[#B81D2B]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="p-2.5 bg-[#B81D2B] text-white hover:bg-[#991521] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`${t.elin.name} | ${t.elin.subtitle}`}
        className="inline-flex items-center gap-3 pe-4 ps-2.5 py-2 bg-[#10101A] text-[#FAF6EE] border border-white/20 shadow-2xl hover:border-[#B81D2B] transition-colors cursor-pointer"
      >
        <EniPixelAvatar sizeClass="w-8 h-8 rounded-sm" />
        <span className="inline-flex items-baseline gap-2 text-start leading-none">
          <span className="text-xs tracking-[0.18em] font-semibold">
            {t.elin.name}
          </span>
          <span className="hidden sm:inline text-white/35 text-xs font-light" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline text-[11px] text-[#C4B3D6]/85 font-normal">
            {t.elin.subtitle}
          </span>
        </span>
      </button>
    </div>
  );
}
