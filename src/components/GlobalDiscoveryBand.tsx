import { ArrowRight } from "lucide-react";
import type { Locale } from "../i18n";
import { SEO_SERVICES } from "../seo/data/servicesData";
import { SEO_INSIGHTS } from "../seo/data/insightsData";
import { SEO_MARKETS, SEO_WORK_CASES } from "../seo/data/workAndMarketsData";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";

interface GlobalDiscoveryBandProps {
  locale: Locale;
  onNavigate: (path: string) => void;
}

export function GlobalDiscoveryBand({
  locale,
  onNavigate,
}: GlobalDiscoveryBandProps) {
  const ui = SEO_UI_COPY[locale];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="global-directory"
      className="bg-[#161621] text-[#FAF6EE] py-16 lg:py-22 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-white/15">
          <div className="space-y-2 max-w-3xl">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4B3D6] font-semibold">
              {ui.directoryKicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
              {ui.directoryTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#D4CFC6]/75 max-w-md leading-relaxed">
            {ui.directorySubtitle}
          </p>
        </div>

        {/* Clean 4-column index with zero dot bullets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: 14 Dedicated SEO Service Pages */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#FAF6EE] font-semibold">
                {ui.servicesLabel}
              </h3>
              <a
                href={buildLocalizedRoute(locale, "services/")}
                onClick={(e) =>
                  handleLink(e, buildLocalizedRoute(locale, "services/"))
                }
                className="text-[10px] tracking-[0.16em] uppercase text-[#C4B3D6] hover:text-white"
              >
                {ui.viewAllServices}
              </a>
            </div>
            <div className="flex flex-col gap-2">
              {SEO_SERVICES.map((svc) => {
                const href = buildLocalizedRoute(locale, `services/${svc.slug}/`);
                return (
                  <a
                    key={svc.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="group flex items-baseline justify-between gap-2 py-1 text-xs text-[#D4CFC6]/80 hover:text-white transition-colors"
                  >
                    <span className="truncate">{svc.title[locale]}</span>
                    <span className="font-mono-code text-[10px] text-[#B81D2B]/80 group-hover:text-[#B81D2B] shrink-0">
                      {svc.index}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Featured Editorial Journal Insights */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#FAF6EE] font-semibold">
                {ui.insightsLabel}
              </h3>
              <a
                href={buildLocalizedRoute(locale, "insights/")}
                onClick={(e) =>
                  handleLink(e, buildLocalizedRoute(locale, "insights/"))
                }
                className="text-[10px] tracking-[0.16em] uppercase text-[#C4B3D6] hover:text-white"
              >
                {ui.viewAllInsights}
              </a>
            </div>
            <div className="flex flex-col gap-3">
              {SEO_INSIGHTS.slice(0, 8).map((art) => {
                const href = buildLocalizedRoute(locale, `insights/${art.slug}/`);
                return (
                  <a
                    key={art.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="group flex items-start justify-between gap-2 py-1 text-xs text-[#D4CFC6]/80 hover:text-white transition-colors"
                  >
                    <span className="line-clamp-2 leading-snug">
                      {art.title[locale]}
                    </span>
                    <ArrowRight className="w-3 h-3 mt-0.5 shrink-0 text-[#C4B3D6]/70 group-hover:text-[#B81D2B] rtl:-scale-x-100" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 3: Portfolio Case Studies */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#FAF6EE] font-semibold">
                {ui.workLabel}
              </h3>
              <a
                href={buildLocalizedRoute(locale, "work/")}
                onClick={(e) =>
                  handleLink(e, buildLocalizedRoute(locale, "work/"))
                }
                className="text-[10px] tracking-[0.16em] uppercase text-[#C4B3D6] hover:text-white"
              >
                {ui.viewAllWork}
              </a>
            </div>
            <div className="flex flex-col gap-3.5">
              {SEO_WORK_CASES.map((work) => {
                const href = buildLocalizedRoute(locale, `work/${work.slug}/`);
                return (
                  <a
                    key={work.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="group block py-1.5 border-b border-white/8 hover:border-[#B81D2B] transition-colors"
                  >
                    <span className="block text-[10px] tracking-[0.18em] uppercase text-[#C4B3D6]/70">
                      {work.sector[locale]}
                    </span>
                    <span className="mt-0.5 block font-editorial text-lg text-[#FAF6EE] group-hover:text-white">
                      {work.title[locale]}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 4: International Markets */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#FAF6EE] font-semibold">
                {ui.marketsLabel}
              </h3>
              <a
                href={buildLocalizedRoute(locale, "markets/")}
                onClick={(e) =>
                  handleLink(e, buildLocalizedRoute(locale, "markets/"))
                }
                className="text-[10px] tracking-[0.16em] uppercase text-[#C4B3D6] hover:text-white"
              >
                {ui.viewAllMarkets}
              </a>
            </div>
            <div className="flex flex-col gap-2.5">
              {SEO_MARKETS.map((mkt) => {
                const href = buildLocalizedRoute(locale, `markets/${mkt.slug}/`);
                return (
                  <a
                    key={mkt.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="group flex items-center justify-between gap-2 py-1.5 text-xs text-[#D4CFC6]/80 hover:text-white transition-colors border-b border-white/8"
                  >
                    <span>{mkt.regionLabel[locale]}</span>
                    <span className="font-mono-code text-[10px] text-[#C4B3D6]/75 group-hover:text-[#B81D2B]">
                      {mkt.countryCode}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
