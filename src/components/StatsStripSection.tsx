import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { StatMetricItem, StudioTranslations } from "../i18n";

const METRICS_STORAGE_KEY = "en_editions_verified_metrics_v1";

function loadCustomMetrics(): Record<string, number | null> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(METRICS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function AnimatedStatNumber({
  item,
  resolvedValue,
  shouldStart,
}: {
  item: StatMetricItem;
  resolvedValue: number | null;
  shouldStart: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldStart || resolvedValue === null) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(resolvedValue);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(resolvedValue * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [resolvedValue, shouldStart]);

  if (resolvedValue === null) {
    return (
      <span className="font-editorial text-4xl sm:text-5xl lg:text-[52px] leading-none font-normal tracking-tight text-[#FAF6EE]/45">
        —
      </span>
    );
  }

  const formattedNum =
    resolvedValue >= 1000
      ? displayValue.toLocaleString("tr-TR")
      : String(displayValue);

  return (
    <span className="font-editorial text-4xl sm:text-5xl lg:text-[52px] leading-none font-normal tracking-tight text-[#FAF6EE]">
      {item.prefix}
      {formattedNum}
      {item.suffix}
    </span>
  );
}

export function StatsStripSection({ t }: { t: StudioTranslations }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [editing, setEditing] = useState(false);
  const [savedOverrides, setSavedOverrides] = useState<
    Record<string, number | null>
  >(() => loadCustomMetrics());
  const [draftInputs, setDraftInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  const getResolvedValue = (item: StatMetricItem): number | null => {
    if (Object.prototype.hasOwnProperty.call(savedOverrides, item.id)) {
      return savedOverrides[item.id];
    }
    return item.value;
  };

  const openEditor = () => {
    const nextDrafts: Record<string, string> = {};
    for (const item of t.statsStrip.items) {
      if (item.editable) {
        const current = getResolvedValue(item);
        nextDrafts[item.id] = current !== null ? String(current) : "";
      }
    }
    setDraftInputs(nextDrafts);
    setEditing(true);
  };

  const saveEditor = () => {
    const next: Record<string, number | null> = { ...savedOverrides };
    for (const item of t.statsStrip.items) {
      if (!item.editable) continue;
      const raw = (draftInputs[item.id] || "").trim();
      if (!raw) {
        next[item.id] = null;
      } else {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed >= 0) {
          next[item.id] = Math.floor(parsed);
        }
      }
    }
    setSavedOverrides(next);
    try {
      localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
    setEditing(false);
  };

  const resetMetrics = () => {
    setSavedOverrides({});
    try {
      localStorage.removeItem(METRICS_STORAGE_KEY);
    } catch {
      // ignore
    }
    setEditing(false);
  };

  return (
    <section
      ref={sectionRef}
      aria-label={t.statsStrip.kicker}
      className="bg-[#171B27] text-[#FAF6EE] border-t border-white/10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4B3D6] font-semibold">
            {t.statsStrip.kicker}
          </p>

          <button
            type="button"
            onClick={() => (editing ? setEditing(false) : openEditor())}
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/60 hover:text-white transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t.statsStrip.editButtonLabel}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {t.statsStrip.items.map((item) => {
            const resolvedValue = getResolvedValue(item);
            return (
              <div
                key={item.id}
                className="border-t border-white/15 pt-5 space-y-2.5"
              >
                <AnimatedStatNumber
                  item={item}
                  resolvedValue={resolvedValue}
                  shouldStart={hasEntered}
                />
                <p className="text-xs sm:text-[13px] text-[#E3D8E6]/82 leading-snug">
                  {item.label}
                </p>
                {resolvedValue === null && (
                  <p className="text-[10px] tracking-[0.12em] uppercase text-[#D4CFC6]/45">
                    {t.statsStrip.unverifiedLabel}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {editing && (
          <div className="mt-10 p-6 sm:p-7 bg-[#24272B] border border-white/15 space-y-5">
            <p className="text-xs text-[#D4CFC6]/80 leading-relaxed max-w-2xl">
              {t.statsStrip.editorHint}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.statsStrip.items
                .filter((item) => item.editable)
                .map((item) => (
                  <div key={item.id} className="space-y-1.5">
                    <label
                      htmlFor={`metric-${item.id}`}
                      className="block text-[10px] tracking-[0.16em] uppercase text-[#C4B3D6]"
                    >
                      {item.label}
                    </label>
                    <input
                      id={`metric-${item.id}`}
                      type="number"
                      min={0}
                      value={draftInputs[item.id] ?? ""}
                      onChange={(e) =>
                        setDraftInputs((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder="—"
                      className="w-full px-3 py-2 bg-[#171B27] border border-white/18 text-sm text-[#FAF6EE] focus:outline-none focus:border-[#B81D2B]"
                    />
                  </div>
                ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={resetMetrics}
                className="text-[11px] tracking-[0.16em] uppercase text-[#D4CFC6]/60 hover:text-white transition-colors cursor-pointer"
              >
                {t.statsStrip.resetButtonLabel}
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 text-xs text-[#D4CFC6]/80 border border-white/15 hover:text-white transition-colors cursor-pointer"
                >
                  {t.statsStrip.cancelButtonLabel}
                </button>
                <button
                  type="button"
                  onClick={saveEditor}
                  className="px-5 py-2 text-xs font-medium bg-[#B81D2B] text-white hover:bg-[#991521] transition-colors cursor-pointer"
                >
                  {t.statsStrip.saveButtonLabel}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
