import { ArrowLeft, ArrowRight, Globe } from "lucide-react";
import type { Locale } from "../i18n";
import { findServiceBySlug } from "../seo/data/servicesData";
import { SEO_MARKETS, findMarketBySlug } from "../seo/data/workAndMarketsData";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";

interface MarketPageViewProps {
  locale: Locale;
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (summary: string) => void;
}

export function MarketPageView({
  locale,
  slug,
  onNavigate,
  onOpenInquiry,
}: MarketPageViewProps) {
  const ui = SEO_UI_COPY[locale];
  const market = slug ? findMarketBySlug(slug) : undefined;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const homeHref = buildLocalizedRoute(locale);
  const marketsHubHref = buildLocalizedRoute(locale, "markets/");

  if (!market) {
    return (
      <main className="flex-1 bg-[#161621] text-[#FAF6EE]">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#D4CFC6]/60 mb-8"
          >
            <a
              href={homeHref}
              onClick={(e) => handleLink(e, homeHref)}
              className="hover:text-white transition-colors"
            >
              {ui.homeBreadcrumb}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#FAF6EE]">{ui.marketsLabel}</span>
          </nav>

          <div className="border-b border-white/15 pb-8 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B81D2B] font-semibold">
                {ui.marketsLabel}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
                {ui.marketsHubTitle}
              </h1>
            </div>
            <p className="text-sm text-[#D4CFC6]/80 max-w-md leading-relaxed">
              {ui.marketsHubSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-white/12">
            {SEO_MARKETS.map((item) => {
              const href = buildLocalizedRoute(locale, `markets/${item.slug}/`);
              return (
                <article
                  key={item.slug}
                  className="border-e border-b border-white/12 p-6 sm:p-8 flex flex-col justify-between bg-[#1D1C2A]/60 hover:bg-[#1D1C2A] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                      <span className="font-mono-code text-[#B81D2B] font-semibold">
                        {item.countryCode}
                      </span>
                      <span className="text-[#C4B3D6]">
                        {item.regionLabel[locale]}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl text-[#FAF6EE]">
                      {item.h1[locale]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#D4CFC6]/75 leading-relaxed">
                      {item.heroSummary[locale]}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10">
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#FAF6EE] hover:text-[#B81D2B] transition-colors"
                    >
                      <span>{ui.exploreMarket}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  const priorityServices = market.priorityServiceSlugs
    .map((s) => findServiceBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <main className="flex-1 bg-[#161621] text-[#FAF6EE]">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-18">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#D4CFC6]/60 mb-8"
        >
          <a
            href={homeHref}
            onClick={(e) => handleLink(e, homeHref)}
            className="hover:text-white transition-colors"
          >
            {ui.homeBreadcrumb}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={marketsHubHref}
            onClick={(e) => handleLink(e, marketsHubHref)}
            className="hover:text-white transition-colors"
          >
            {ui.marketsLabel}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#FAF6EE]">{market.regionLabel[locale]}</span>
        </nav>

        <header className="space-y-5 pb-12 border-b border-white/15">
          <div className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6]">
            <Globe className="w-3.5 h-3.5 text-[#B81D2B]" />
            <span>{market.regionLabel[locale]}</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03] max-w-4xl">
            {market.h1[locale]}
          </h1>

          <p className="text-base sm:text-lg text-[#D4CFC6]/85 leading-relaxed max-w-3xl">
            {market.heroSummary[locale]}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 border-b border-white/15">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-editorial text-3xl text-[#FAF6EE]">
              {market.marketContextHeading[locale]}
            </h2>
            <p className="text-sm sm:text-base text-[#D4CFC6]/80 leading-relaxed">
              {market.marketContextBody[locale]}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4 border-t lg:border-t-0 lg:border-s border-white/12 pt-8 lg:pt-0 lg:ps-10">
            <h2 className="text-[11px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
              {market.clientDemandsHeading[locale]}
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {market.clientDemands[locale].map((demand, idx) => (
                <div key={demand} className="py-3.5 flex items-baseline gap-4">
                  <span className="font-mono-code text-xs text-[#B81D2B] shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm text-[#FAF6EE]/90 leading-relaxed">
                    {demand}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Honest Transparent Collaboration Notice — Zero Fake Local Office Claims */}
        <div className="my-12 p-6 sm:p-8 bg-[#1D1C2A] border border-white/12 space-y-3">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
            {ui.collaborationNoteTitle}
          </p>
          <p className="text-sm sm:text-base text-[#FAF6EE]/90 leading-relaxed max-w-3xl">
            {market.remoteCollabNote[locale]}
          </p>
        </div>

        {/* Priority Services for This Market */}
        <div className="space-y-6 pb-12 border-b border-white/15">
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#FAF6EE]">
            {ui.priorityServicesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {priorityServices.map((svc) => {
              const href = buildLocalizedRoute(locale, `services/${svc.slug}/`);
              return (
                <a
                  key={svc.slug}
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className="p-6 bg-[#10101A] border border-white/12 hover:border-[#B81D2B] transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="font-mono-code text-xs text-[#B81D2B]">
                      {svc.index}
                    </span>
                    <h3 className="font-editorial text-2xl text-[#FAF6EE]">
                      {svc.title[locale]}
                    </h3>
                    <p className="text-xs text-[#D4CFC6]/75 leading-relaxed">
                      {svc.lead[locale]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#C4B3D6]">
                    <span>{ui.exploreService}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="pt-10 flex flex-wrap items-center justify-between gap-6">
          <button
            type="button"
            onClick={() =>
              onOpenInquiry(`${market.regionLabel[locale]} — EN EDITIONS`)
            }
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B81D2B] text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#991521] transition-colors cursor-pointer"
          >
            <span>{ui.requestQuoteCta}</span>
            <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
          </button>

          <a
            href={marketsHubHref}
            onClick={(e) => handleLink(e, marketsHubHref)}
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#D4CFC6]/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:-scale-x-100" />
            <span>{ui.viewAllMarkets}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
