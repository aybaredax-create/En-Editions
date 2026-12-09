import { useEffect, useRef, useState } from "react";
import { LIVE_WEBSITES, type LiveWebsitePreview } from "../data/studioData";
import type { StudioTranslations } from "../i18n";

/**
 * Scaled opening-fold visual preview ONLY:
 * - Displays both preserved websites (poimio-website.vercel.app & yoga-mat-turkiye-byeda.vercel.app)
 *   plus the newly added 3rd site (yapay-zek-n-n-i-ini-elinden-almak.ai.studio) side-by-side
 * - Zero project labels/clutter overlapping frames
 * - Live iframe scaled responsively to container width via ResizeObserver
 */
function VisualOpeningFrame({
  site,
  frameIndex,
}: {
  site: LiveWebsitePreview;
  frameIndex: number;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.32);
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

  const fallbackGradient =
    site.backdropPalette === "calm-teal"
      ? "linear-gradient(135deg, #1E282B 0%, #162024 55%, #0F171A 100%)"
      : site.backdropPalette === "warm-sage"
      ? "linear-gradient(135deg, #242620 0%, #1B1E18 60%, #141612 100%)"
      : "linear-gradient(135deg, #2E153F 0%, #210E30 58%, #160821 100%)";

  return (
    <div
      ref={frameRef}
      aria-label={`Web Sitesi 0${frameIndex + 1}`}
      className="relative aspect-[16/10] w-full overflow-hidden border pointer-events-none select-none shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
      style={{
        borderColor: site.themeBorder,
        backgroundColor: site.themeBg,
      }}
    >
      {/* Subtle architectural opening composition while live opening-fold iframe renders */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6"
        style={{ background: fallbackGradient }}
      >
        <div className="flex items-center justify-between">
          <span
            className="w-9 h-px"
            style={{ backgroundColor: site.themeAccent }}
          />
          <span className="font-mono-code text-[10px] tracking-[0.22em] text-white/35">
            0{frameIndex + 1}
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-4 items-center">
          <div className="col-span-6 space-y-2.5">
            <div className="h-2.5 w-3/4 bg-white/15" />
            <div className="h-2.5 w-1/2 bg-white/10" />
            <div
              className="h-px w-10 mt-3"
              style={{ backgroundColor: site.themeAccent }}
            />
          </div>
          <div className="col-span-6 aspect-[4/3] border border-white/10 bg-white/[0.04]" />
        </div>

        <div className="h-px w-full bg-white/10" />
      </div>

      {/* True Live Opening-Fold Visual Capture — frozen, non-interactive */}
      <iframe
        src={site.embedSource}
        title={`Web Sitesi 0${frameIndex + 1}`}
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
      className="bg-[#180923] text-[#FAF6EE] py-16 lg:py-24 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/12">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#D89BB8] uppercase font-semibold mb-2">
              {t.liveWebsites.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight">
              {t.liveWebsites.title}
            </h2>
          </div>
          <p className="text-xs text-[#E3D8E6]/65">{t.liveWebsites.dragHint}</p>
        </div>

        {/* All 3 live website opening screens rendered cleanly side by side */}
        <div
          style={{ touchAction: "pan-y" }}
          className="pt-10 flex lg:grid lg:grid-cols-3 gap-7 lg:gap-8 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LIVE_WEBSITES.map((site, idx) => (
            <div
              key={site.id}
              className="min-w-[85vw] sm:min-w-[440px] lg:min-w-0 snap-start"
            >
              <VisualOpeningFrame site={site} frameIndex={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
