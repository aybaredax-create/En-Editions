import { useEffect, useRef, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { StatMetricItem, StudioTranslations } from "../i18n";

const METRICS_STORAGE_KEY = "en_editions_studio_metrics_v2";

function loadCustomMetrics(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(METRICS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "number" && Number.isFinite(v) && v >= 0) {
        clean[k] = Math.floor(v);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function AnimatedStatNumber({
  item,
  targetValue,
  shouldStart,
}: {
  item: StatMetricItem;
  targetValue: number;
  shouldStart: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(targetValue);
      return;
    }

    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    // Strictly monotonic upward animation from 0 -> targetValue
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.max(0, Math.round(targetValue * eased)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetValue, shouldStart]);

  const formattedNum =
    targetValue >= 1000
      ? displayValue.toLocaleString("tr-TR")
      : String(displayValue);

  return (
    <span className="font-editorial text-2xl sm:text-4xl lg:text-[48px] leading-none font-normal tracking-tight text-[#FAF6EE] tabular-nums whitespace-nowrap">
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
  const [savedOverrides, setSavedOverrides] = useState<Record<string, number>>(
    () => loadCustomMetrics()
  );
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  const getResolvedTarget = (item: StatMetricItem): number => {
    if (Object.prototype.hasOwnProperty.call(savedOverrides, item.id)) {
      return savedOverrides[item.id];
    }
    return typeof item.value === "number" && item.value >= 0 ? item.value : 0;
  };

  const openEditor = () => {
    const nextDrafts: Record<string, string> = {};
    for (const item of t.statsStrip.items) {
      if (item.editable) {
        nextDrafts[item.id] = String(getResolvedTarget(item));
      }
    }
    setDraftInputs(nextDrafts);
    setEditing(true);
  };

  const saveEditor = () => {
    const next: Record<string, number> = { ...savedOverrides };
    for (const item of t.statsStrip.items) {
      if (!item.editable) continue;
      const raw = (draftInputs[item.id] || "").trim();
      const parsed = Number(raw);
      if (raw !== "" && Number.isFinite(parsed) && parsed >= 0) {
        next[item.id] = Math.floor(parsed);
      }
    }
    setSavedOverrides(next);
    try {
      localStorage.setItem(METRICS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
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
      className="bg-[#10101A] text-[#FAF6EE] border-t border-white/10 py-14 sm:py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4B3D6] font-semibold">
            {t.statsStrip.kicker}
          </p>

          <button
            type="button"
            onClick={() => (editing ? setEditing(false) : openEditor())}
            className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/55 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{t.statsStrip.editButtonLabel}</span>
          </button>
        </div>

        {/* Single Horizontal Strip Across Mobile, Tablet, and Desktop (Zero Second-Row Wrapping) */}
        <div
          style={{ touchAction: "pan-y" }}
          className="flex flex-nowrap lg:grid lg:grid-cols-5 items-start gap-6 sm:gap-8 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {t.statsStrip.items.map((item) => {
            const targetValue = getResolvedTarget(item);
            return (
              <div
                key={item.id}
                className="shrink-0 min-w-[116px] sm:min-w-[140px] lg:min-w-0 border-t border-white/15 pt-4 space-y-2"
              >
                <AnimatedStatNumber
                  item={item}
                  targetValue={targetValue}
                  shouldStart={hasEntered}
                />
                <p className="text-[11px] sm:text-xs text-[#E3DFEC]/82 leading-snug">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        {editing && (
          <div className="mt-8 p-6 bg-[#161621] border border-white/15 space-y-5">
            <p className="text-xs text-[#E3DFEC]/75 leading-relaxed max-w-2xl">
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
                      className="w-full px-3 py-2 bg-[#10101A] border border-white/18 text-sm text-[#FAF6EE] focus:outline-none focus:border-[#B81D2B]"
                    />
                  </div>
                ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={resetMetrics}
                className="text-[11px] tracking-[0.16em] uppercase text-[#E3DFEC]/60 hover:text-white transition-colors cursor-pointer"
              >
                {t.statsStrip.resetButtonLabel}
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 text-xs text-[#E3DFEC]/80 border border-white/15 hover:text-white transition-colors cursor-pointer"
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
