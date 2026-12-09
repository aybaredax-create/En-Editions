import { useEffect, useRef, useState } from "react";
import { MessageSquare, X, Send, ArrowUpRight, RotateCcw } from "lucide-react";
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
  return text.replace(/^[•·●▪◦\-*]\s*/gm, "").replace(/\s[•·]\s/g, " — ");
}

export function ElinAssistant({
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
      content: t.elin.welcome,
      quickReplies: t.elin.starters,
    },
  ]);
  const [input, setInput] = useState("");
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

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
        if (data?.code === "GEMINI_API_KEY_MISSING") {
          setErrorMsg(t.elin.errorMissingKey);
        } else {
          setErrorMsg(data?.error || t.elin.errorFallback);
        }
        setLastFailedText(trimmed);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: stripBulletArtifacts(data.reply || t.elin.welcome),
          whatsappSummary: data.whatsappSummary || undefined,
          readyForWhatsApp: Boolean(data.readyForWhatsApp),
          quickReplies: Array.isArray(data.suggestedQuickReplies)
            ? data.suggestedQuickReplies
            : [],
        },
      ]);
    } catch {
      setErrorMsg(t.elin.errorFallback);
      setLastFailedText(trimmed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-50 flex flex-col items-end">
      {open && (
        <section
          aria-label={`${t.elin.name} — ${t.elin.subtitle}`}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[70dvh] bg-[#24272B] text-[#FAF6EE] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3.5 border-b border-white/12 flex items-center justify-between bg-[#171B27]">
            <div>
              <span className="font-editorial text-xl tracking-wide text-[#FAF6EE]">
                {t.elin.name}
              </span>
              <p className="text-[11px] text-[#D4CFC6]/70">{t.elin.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Kapat"
              className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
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
                      : "bg-[#303030] text-[#FAF6EE] border border-white/12"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>

                {msg.readyForWhatsApp && msg.whatsappSummary && (
                  <div className="mt-2 max-w-[88%] p-3 bg-[#171B27] border border-white/12 space-y-2.5">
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
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#FAF6EE] text-[#171B27] text-[11px] tracking-[0.12em] font-semibold hover:bg-[#B81D2B] hover:text-white transition-colors"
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
                          className="px-2.5 py-1 text-[11px] bg-white/[0.04] border border-white/15 text-[#D4CFC6] hover:bg-white/12 hover:text-white transition-colors cursor-pointer text-start"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div className="text-xs text-white/55 italic">{t.elin.thinking}</div>
            )}

            {errorMsg && (
              <div className="p-3 bg-[#241619] border border-[#B81D2B]/45 text-xs text-[#F2EFE9] space-y-2.5">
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
            className="p-3 border-t border-white/12 bg-[#171B27] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.elin.placeholder}
              aria-label={t.elin.placeholder}
              className="flex-1 bg-[#292929] border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#B81D2B]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="p-2.5 bg-[#B81D2B] text-white hover:bg-[#991521] disabled:opacity-40 transition-colors cursor-pointer"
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
        aria-label={`${t.elin.name} — ${t.elin.subtitle}`}
        className="inline-flex items-center gap-3 px-4 py-3 bg-[#171B27] text-[#FAF6EE] border border-white/20 shadow-2xl hover:border-[#B81D2B] transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 shrink-0 text-[#B81D2B]" />
        <span className="text-start leading-tight">
          <span className="block text-xs tracking-[0.18em] font-semibold">
            {t.elin.name}
          </span>
          <span className="hidden sm:block text-[10px] text-[#D4CFC6]/70">
            {t.elin.subtitle}
          </span>
        </span>
      </button>
    </div>
  );
}
