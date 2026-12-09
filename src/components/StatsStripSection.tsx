import { useEffect, useRef, useState } from "react";
import type { StatMetricItem, StudioTranslations } from "../i18n";

function AnimatedStatNumber({
  item,
  shouldStart,
}: {
  item: StatMetricItem;
  shouldStart: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(item.value);
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic deceleration for calm architectural count-up
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(item.value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [item.value, shouldStart]);

  const formattedNum = item.useThousandsSeparator
    ? displayValue.toLocaleString("tr-TR")
    : String(displayValue);

  return (
    <span className="font-editorial text-4xl sm:text-5xl lg:text-[54px] leading-none font-normal tracking-tight text-[#FAF6EE]">
      {item.prefix}
      {formattedNum}
      {item.suffix}
    </span>
  );
}

export function StatsStripSection({ t }: { t: StudioTranslations }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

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
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      aria-label={t.statsStrip.kicker}
      className="bg-[#220E30] text-[#FAF6EE] border-t border-white/10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#D89BB8] font-semibold mb-10">
          {t.statsStrip.kicker}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6">
          {t.statsStrip.items.map((item) => (
            <div
              key={item.id}
              className="border-t border-white/15 pt-5 space-y-2.5"
            >
              <AnimatedStatNumber item={item} shouldStart={hasEntered} />
              <p className="text-xs sm:text-[13px] text-[#E3D8E6]/80 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
