import { useState } from "react";
import { LIVE_WEBSITES, type LiveWebsitePreview } from "../data/studioData";
import type { StudioTranslations } from "../i18n";

function NonNavigableEntryScreen({
  site,
  previewLabel,
}: {
  site: LiveWebsitePreview;
  previewLabel: string;
}) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <article className="flex flex-col select-none">
      {/* Modest, Clean Minimal Heading — NO platform names or external links */}
      <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-black/10 mb-4">
        <h3 className="font-editorial text-xl sm:text-2xl font-normal tracking-tight text-[#111115]">
          {site.title}
        </h3>
        <span className="text-[10px] tracking-[0.18em] uppercase text-[#111115]/45">
          {previewLabel}
        </span>
      </div>

      {/* Frozen Opening-Fold Visual Showcase Only — pointer-events-none, non-navigable */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden border pointer-events-none"
        style={{
          backgroundColor: site.themeBg,
          borderColor: site.themeBorder,
        }}
      >
        {site.id === "yoga-mat-turkiye" ? (
          /* Single authentic entry-screen hero view for Yoga Mat Türkiye (no duplicate bottom card) */
          <div className="absolute inset-0">
            <img
              src={site.entryPreviewImage}
              alt={`${site.title} entry visual`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 p-5 bg-gradient-to-b from-black/55 to-transparent flex items-center justify-between">
              <span className="font-editorial text-lg text-white tracking-wide">
                Yoga Mat Türkiye
              </span>
              <span className="text-[9px] tracking-[0.22em] uppercase text-white/80">
                By Eda
              </span>
            </div>
          </div>
        ) : (
          /* Clean visual entry-screen view for POİMİO — zero platform branding or URLs */
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 flex flex-col justify-between p-7 sm:p-9"
              style={{
                background:
                  "linear-gradient(135deg, #F4FAFB 0%, #E3F3F5 65%, #04B3BF1F 100%)",
                color: site.themeText,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-xs tracking-[0.24em] font-semibold"
                  style={{ color: site.themeAccent }}
                >
                  POİMİO
                </span>
                <span className="w-10 h-px" style={{ backgroundColor: site.themeAccent }} />
              </div>

              <div className="my-auto max-w-sm space-y-2">
                <p className="font-editorial text-3xl sm:text-4xl leading-tight text-[#2E383B]">
                  POİMİO
                </p>
                <div className="w-14 h-px bg-[#04B3BF]" />
              </div>

              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#2E383B]/60">
                <span>Digital Brand World</span>
                <span style={{ color: site.themeAccent }}>Web Experience</span>
              </div>
            </div>

            {/* Locked top-fold opening screen overlay if permitted */}
            <iframe
              src={site.embedSource}
              title={site.title}
              loading="lazy"
              tabIndex={-1}
              aria-hidden="true"
              onLoad={() => setIframeLoaded(true)}
              sandbox="allow-scripts allow-same-origin"
              className={`absolute top-0 left-0 border-0 pointer-events-none transition-opacity duration-500 ${
                iframeLoaded ? "opacity-100" : "opacity-0"
              }`}
              style={{
                width: "1280px",
                height: "800px",
                transform: "scale(0.49)",
                transformOrigin: "top left",
              }}
            />
          </div>
        )}
      </div>
    </article>
  );
}

export function OurWorkSection({ t }: { t: StudioTranslations }) {
  return (
    <section
      id="websites"
      className="bg-[#F6F5F1] text-[#111115] py-16 lg:py-22 border-t border-black/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-black/15">
          <div>
            <p className="text-[10px] tracking-[0.28em] text-[#1E245E] uppercase font-semibold mb-2">
              {t.liveWebsites.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight">
              {t.liveWebsites.title}
            </h2>
          </div>
          <p className="text-xs text-[#111115]/60">{t.liveWebsites.dragHint}</p>
        </div>

        {/* Horizontal swipeable / Side-by-side Opening-Screen Visual Showcase ONLY */}
        <div
          style={{ touchAction: "pan-y" }}
          className="pt-10 flex lg:grid lg:grid-cols-2 gap-8 lg:gap-10 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {LIVE_WEBSITES.map((site) => (
            <div key={site.id} className="min-w-[85vw] sm:min-w-[480px] lg:min-w-0 snap-start">
              <NonNavigableEntryScreen
                site={site}
                previewLabel={t.liveWebsites.previewLabel}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
