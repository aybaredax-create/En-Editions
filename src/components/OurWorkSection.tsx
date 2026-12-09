import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { LIVE_WEBSITES, type LiveWebsiteExample } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";

function LiveWebsiteDesktopFrame({
  site,
  openLabel,
}: {
  site: LiveWebsiteExample;
  openLabel: string;
}) {
  const [embedAllowed, setEmbedAllowed] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/embed-check?url=${encodeURIComponent(site.url)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setEmbedAllowed(Boolean(data?.embeddable));
      })
      .catch(() => {
        if (!active) return;
        setEmbedAllowed(false);
      });
    return () => {
      active = false;
    };
  }, [site.url]);

  return (
    <article className="group flex flex-col">
      {/* Clean Minimal Site Title Header above Browser Frame */}
      <div className="flex items-baseline justify-between gap-4 pb-3.5">
        <h3 className="font-editorial text-2xl sm:text-3xl font-normal tracking-tight text-[#111115]">
          {site.title}
        </h3>
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${site.title} — ${openLabel}`}
          onClick={() =>
            trackEvent("project_cta_click", {
              project: site.id,
              action: "visit_live",
            })
          }
          className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#6E6A63] hover:text-[#111115] transition-colors shrink-0"
        >
          <span>{openLabel}</span>
          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
        </a>
      </div>

      {/* Desktop Browser Frame — Interactive Scaled Viewport + Visual Fallback */}
      <a
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("project_cta_click", {
            project: site.id,
            action: "open_browser_frame",
          })
        }
        aria-label={`${site.title} (${site.url})`}
        className="block w-full overflow-hidden border transition-shadow duration-300 hover:shadow-2xl"
        style={{
          backgroundColor: site.themeSurface,
          borderColor: site.themeBorder,
        }}
      >
        {/* Crisp Desktop Browser Address Bar */}
        <div
          dir="ltr"
          className="px-4 py-2.5 border-b flex items-center justify-between gap-3"
          style={{
            backgroundColor: site.themeBg,
            borderColor: site.themeBorder,
          }}
        >
          <span
            className="font-mono-code text-[11px] truncate"
            style={{ color: site.themeText }}
          >
            {site.url.replace("https://", "")}
          </span>
          <ArrowUpRight
            className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 transition-opacity"
            style={{ color: site.themeText }}
          />
        </div>

        {/* 16:10 Desktop Preview Canvas */}
        <div
          className="relative aspect-[16/10] w-full overflow-hidden"
          style={{ backgroundColor: site.themeBg }}
        >
          {/* Authentic Brand-Themed Fallback Composition (always rendered underneath so never blank) */}
          {site.id === "yoga-mat-turkiye" ? (
            <div className="absolute inset-0 flex flex-col">
              {site.previewImageUrl ? (
                <img
                  src={site.previewImageUrl}
                  alt={site.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center p-10"
                  style={{ backgroundColor: site.themeBg, color: site.themeText }}
                >
                  <span className="font-editorial text-4xl">{site.title}</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent"
              />
              <span className="absolute bottom-4 start-5 font-editorial text-2xl text-white tracking-wide">
                {site.title}
              </span>
            </div>
          ) : (
            <div
              className="absolute inset-0 flex flex-col justify-between p-8 sm:p-10"
              style={{
                background:
                  "linear-gradient(135deg, #F4FAFB 0%, #E2F4F6 62%, #04B3BF22 100%)",
                color: site.themeText,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-sm tracking-[0.22em] font-semibold"
                  style={{ color: site.themeAccent }}
                >
                  {site.title}
                </span>
                <span className="w-8 h-px" style={{ backgroundColor: site.themeAccent }} />
              </div>

              {/* Clean Geometric Architectural Brand Sculpture */}
              <div className="my-auto flex items-center justify-center">
                <svg
                  viewBox="0 0 280 120"
                  className="w-full max-w-[260px] h-auto"
                  aria-hidden="true"
                >
                  <rect x="20" y="34" width="66" height="66" fill="#04B3BF" fillOpacity="0.18" stroke="#04B3BF" strokeWidth="1.5" />
                  <polygon points="104,98 144,24 184,98" fill="#2E383B" fillOpacity="0.08" stroke="#2E383B" strokeWidth="1.5" />
                  <circle cx="222" cy="64" r="32" fill="#04B3BF" fillOpacity="0.24" stroke="#04B3BF" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="flex items-end justify-between border-t border-[#2E383B]/15 pt-4">
                <span className="font-editorial text-3xl tracking-tight text-[#2E383B]">
                  POİMİO
                </span>
                <span className="font-mono-code text-[11px] text-[#04B3BF]">
                  poimio-website.vercel.app
                </span>
              </div>
            </div>
          )}

          {/* Live Scaled Desktop Website Iframe Overlay when upstream permits framing */}
          {embedAllowed && (
            <iframe
              src={site.url}
              title={site.title}
              loading="lazy"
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
          )}
        </div>
      </a>
    </article>
  );
}

export function OurWorkSection({ t }: { t: StudioTranslations }) {
  return (
    <section
      id="live-projects"
      className="bg-[#F6F5F1] text-[#111115] py-20 lg:py-28 border-t border-[#111115]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#111115]/15">
          <div>
            <p className="text-xs tracking-[0.24em] text-[#6E6A63] uppercase mb-3">
              {t.liveWebsites.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight">
              {t.liveWebsites.title}
            </h2>
          </div>
          <p className="text-xs text-[#6E6A63]">{t.liveWebsites.dragHint}</p>
        </div>

        {/* Clean Side-by-Side Desktop Browser Presentation — Clickable External Websites Only */}
        <div className="pt-12 flex lg:grid lg:grid-cols-2 gap-8 lg:gap-10 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LIVE_WEBSITES.map((site) => (
            <div key={site.id} className="min-w-[86vw] sm:min-w-[540px] lg:min-w-0 snap-start">
              <LiveWebsiteDesktopFrame
                site={site}
                openLabel={t.liveWebsites.openExternal}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
