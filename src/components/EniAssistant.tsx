import { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  X,
  Send,
  ArrowUpRight,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import { buildWhatsAppUrl } from "../data/studioData";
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

function stripBulletArtifacts(text: string): string {
  return text
    .replace(/^[•·●▪◦\-*]\s*/gm, "")
    .replace(/\s[•·]\s/g, " — ");
}

export function EniAssistant({
  t,
  locale,
}: {
  t: StudioTranslations;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<EniMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: t.eni.welcome,
      quickReplies: t.eni.starters,
    },
  ]);
  const [input, setInput] = useState("");
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"unknown" | "live" | "demo">("unknown");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "welcome") {
        return [
          {
            id: "welcome",
            role: "assistant",
            content: t.eni.welcome,
            quickReplies: t.eni.starters,
          },
        ];
      }
      return prev;
    });
  }, [locale, t.eni.welcome, t.eni.starters]);

  useEffect(() => {
    fetch("/api/status")
      .then((res) => res.json())
      .then((data) => {
        setMode(data?.aiConfigured ? "live" : "demo");
      })
      .catch(() => setMode("demo"));
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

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

    try {
      const res = await fetch("/api/eni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: updatedMessages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || t.eni.errorFallback);
        setLastFailedText(trimmed);
        return;
      }

      if (data.mode === "demo" || data.mode === "live") {
        setMode(data.mode);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: stripBulletArtifacts(data.reply || t.eni.welcome),
          whatsappSummary: data.whatsappSummary || undefined,
          readyForWhatsApp: Boolean(data.readyForWhatsApp),
          quickReplies: Array.isArray(data.suggestedQuickReplies)
            ? data.suggestedQuickReplies
            : [],
        },
      ]);
    } catch {
      setErrorMsg(t.eni.errorFallback);
      setLastFailedText(trimmed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-50 flex flex-col items-end">
      {open && (
        <section
          aria-label={`${t.eni.name} — ${t.eni.subtitle}`}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] bg-[#111115] text-[#F6F5F1] border border-white/20 shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between bg-[#0B0B0D]">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-editorial text-xl tracking-wide">
                  {t.eni.name}
                </span>
                {mode === "demo" && (
                  <span className="text-[10px] tracking-[0.12em] uppercase px-1.5 py-0.5 border border-amber-400/50 text-amber-300">
                    {t.eni.demoBadge}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-white/60">{t.eni.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close ENI"
              className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {mode === "demo" && (
            <div className="px-4 py-2 bg-amber-950/40 border-b border-amber-400/20 text-[11px] text-amber-200/90 flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{t.eni.demoNotice}</span>
            </div>
          )}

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
                      ? "bg-[#1E245E] text-white"
                      : "bg-[#1B1B22] text-[#EAE6DC] border border-white/10"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>

                {msg.readyForWhatsApp && msg.whatsappSummary && (
                  <div className="mt-2 max-w-[88%] p-3 bg-[#0B0B0D] border border-white/15 space-y-2.5">
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[#B5BCE8]">
                      {t.eni.briefTitle}
                    </p>
                    <p className="text-xs text-white/80 whitespace-pre-line">
                      {msg.whatsappSummary}
                    </p>
                    <a
                      href={buildWhatsAppUrl(msg.whatsappSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", { source: "eni_brief" })
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#F6F5F1] text-[#111115] text-[11px] tracking-[0.12em] font-semibold hover:bg-[#1E245E] hover:text-white transition-colors"
                    >
                      <span>{t.eni.openWhatsApp}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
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
                          className="px-2.5 py-1 text-[11px] bg-white/5 border border-white/15 text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer text-start"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div className="text-xs text-white/60 italic">{t.eni.thinking}</div>
            )}

            {errorMsg && (
              <div className="p-3 bg-red-950/50 border border-red-400/30 text-xs text-red-200 space-y-2.5">
                <p>{errorMsg}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {lastFailedText && (
                    <button
                      type="button"
                      onClick={() => sendMessage(lastFailedText, true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{t.eni.retry}</span>
                    </button>
                  )}
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Eda, I would like to discuss a creative project."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white underline"
                  >
                    <span>{t.eni.whatsappDirect}</span>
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
            className="p-3 border-t border-white/10 bg-[#0B0B0D] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.eni.placeholder}
              aria-label={t.eni.placeholder}
              className="flex-1 bg-[#18181F] border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#B5BCE8]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="p-2.5 bg-[#F6F5F1] text-[#111115] hover:bg-[#1E245E] hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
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
        aria-label={`${t.eni.name} — ${t.eni.subtitle}`}
        className="inline-flex items-center gap-3 px-4 py-3 bg-[#111115] text-[#F6F5F1] border border-white/25 shadow-2xl hover:bg-[#1E245E] transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-start leading-tight">
          <span className="block text-xs tracking-[0.16em] font-semibold">
            {t.eni.name}
          </span>
          <span className="hidden sm:block text-[10px] text-white/70">
            {t.eni.subtitle}
          </span>
        </span>
      </button>
    </div>
  );
}
