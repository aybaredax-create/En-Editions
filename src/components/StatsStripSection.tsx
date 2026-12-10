import { useEffect, useRef, useState } from "react";
import type { Locale, StatMetricItem, StudioTranslations } from "../i18n";

function formatMetricNumber(val: number, locale: Locale): string {
  if (val < 1000) return String(val);
  const numLocale =
    locale === "tr" || locale === "de" || locale === "it" || locale === "es" || locale === "fr"
      ? "tr-TR"
      : "en-US";
  return val.toLocaleString(numLocale);
}

function AnimatedStatValue({
  item,
  shouldStart,
  locale,
}: {
  item: StatMetricItem;
  shouldStart: boolean;
  locale: Locale;
}) {
  const targetValue = Math.max(0, Math.floor(item.value));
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

    // Strictly monotonic positive upward animation from 0 -> targetValue (never negative)
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = Math.max(0, Math.min(targetValue, Math.round(targetValue * eased)));
      setDisplayValue(nextVal);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(targetValue);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetValue, shouldStart]);

  const formattedNum = formatMetricNumber(displayValue, locale);

  return (
    <span
      dir="ltr"
      className="inline-block font-editorial text-[19px] sm:text-3xl md:text-[34px] lg:text-[40px] xl:text-[44px] leading-none font-normal tracking-tight text-[#FAF6EE] tabular-nums whitespace-nowrap"
    >
      {item.prefix}
      {formattedNum}
      {item.suffix}
    </span>
  );
}

export function StatsStripSection({
  t,
  locale,
}: {
  t: StudioTranslations;
  locale: Locale;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEntered) return;

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        setHasEntered(true);
        return true;
      }
      return false;
    };

    if (checkInView()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      aria-label={t.statsStrip.kicker}
      className="bg-[#10101A] text-[#FAF6EE] border-t border-white/10 py-14 sm:py-18"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10">
        <div className="mb-8 sm:mb-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4B3D6] font-semibold">
            {t.statsStrip.kicker}
          </p>
        </div>

        {/* Single Horizontal Row Across Mobile, Tablet, and Desktop (5 counters strictly side by side, zero wrapping) */}
        <div className="grid grid-cols-5 items-start gap-2 sm:gap-5 lg:gap-8">
          {t.statsStrip.items.map((item) => (
            <div
              key={item.id}
              className="min-w-0 border-t border-white/15 pt-3.5 sm:pt-4 space-y-1.5 sm:space-y-2"
            >
              <AnimatedStatValue
                item={item}
                shouldStart={hasEntered}
                locale={locale}
              />
              <p className="text-[10px] sm:text-xs text-[#E3DFEC]/82 leading-tight sm:leading-snug break-words">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
