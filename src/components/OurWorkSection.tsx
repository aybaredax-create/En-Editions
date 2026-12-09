import { useEffect, useRef, useState } from "react";
import { LIVE_WEBSITES, type LiveWebsitePreview } from "../data/studioData";
import type { StudioTranslations } from "../i18n";

/**
 * Scaled opening-fold visual preview ONLY:
 * - Zero project/brand titles printed ("Yoga Mat Türkiye" & "POİMİO" omitted from visible UI)
 * - Strictly non-clickable (`pointer-events-none`), zero external navigation, zero new tabs
 * - Live iframe scaled responsively to container width via ResizeObserver so both sites
 *   render cleanly side-by-side across mobile, tablet, and desktop.
 */
function VisualOpeningFrame({
  site,
  frameIndex,
}: {
  site: LiveWebsitePreview;
  frameIndex: number;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.45);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / 1440);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      aria-label={`Web preview 0${frameIndex + 1}`}
      className="relative aspect-[16/10] w-full overflow-hidden border pointer-events-none select-none bg-[#1B1D23]"
      style={{
        borderColor: site.themeBorder,
        backgroundColor: site.themeBg,
      }}
    >
      {/* Subtle architectural opening composition while live opening-fold iframe renders */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8"
        style={{
          background:
            site.backdropPalette === "calm-teal"
              ? "linear-gradient(135deg, #1E282B 0%, #162024 55%, #0F171A 100%)"
              : "linear-gradient(135deg, #242620 0%, #1B1E18 60%, #141612 100%)",
        }}
      >
        <div className="flex items-center justify-between">
          <span
            className="w-10 h-px"
            style={{ backgroundColor: site.themeAccent }}
          />
          <span className="font-mono-code text-[10px] tracking-[0.22em] text-white/30">
            0{frameIndex + 1}
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-4 items-center">
          <div className="col-span-6 space-y-2.5">
            <div className="h-3 w-3/4 bg-white/15" />
            <div className="h-3 w-1/2 bg-white/10" />
            <div
              className="h-px w-12 mt-3"
              style={{ backgroundColor: site.themeAccent }}
            />
          </div>
          <div className="col-span-6 aspect-[4/3] border border-white/10 bg-white/[0.03]" />
        </div>

        <div className="h-px w-full bg-white/10" />
      </div>

      {/* True Live Opening-Fold Visual Capture — frozen, non-interactive */}
      <iframe
        src={site.embedSource}
        title={`Web design showcase 0${frameIndex + 1}`}
        loading="eager"
        tabIndex={-1}
        aria-hidden="true"
        onLoad={() => setLoaded(true)}
        sandbox="allow-scripts allow-same-origin"
        className={`absolute top-0 left-0 border-0 pointer-events-none transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: "1440px",
          height: "900px",
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
    </div>
  );
}

export function OurWorkSection({ t }: { t: StudioTranslations }) {
  return (
    <section
      id="websites"
      className="bg-[#141519] text-[#F2EFE9] py-16 lg:py-24 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/12">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.liveWebsites.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight">
              {t.liveWebsites.title}
            </h2>
          </div>
          <p className="text-xs text-[#D4CFC6]/60">{t.liveWebsites.dragHint}</p>
        </div>

        {/* Side-by-side non-navigable opening screens ONLY — ZERO visible site names */}
        <div
          style={{ touchAction: "pan-y" }}
          className="pt-10 flex lg:grid lg:grid-cols-2 gap-8 lg:gap-10 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LIVE_WEBSITES.map((site, idx) => (
            <div
              key={site.id}
              className="min-w-[85vw] sm:min-w-[480px] lg:min-w-0 snap-start"
            >
              <VisualOpeningFrame site={site} frameIndex={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
