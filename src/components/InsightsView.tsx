import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "../i18n";
import { SEO_INSIGHTS, findInsightBySlug } from "../seo/data/insightsData";
import { findServiceBySlug } from "../seo/data/servicesData";
import { findWorkBySlug } from "../seo/data/workAndMarketsData";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { SafeImage } from "./SafeImage";

interface InsightsViewProps {
  locale: Locale;
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (summary: string) => void;
}

export function InsightsView({
  locale,
  slug,
  onNavigate,
  onOpenInquiry,
}: InsightsViewProps) {
  const ui = SEO_UI_COPY[locale];
  const article = slug ? findInsightBySlug(slug) : undefined;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const homeHref = buildLocalizedRoute(locale);
  const insightsHubHref = buildLocalizedRoute(locale, "insights/");

  if (!article) {
    return (
      <main className="flex-1 bg-[#CEC8BC] text-[#15161B]">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#15161B]/60 mb-8"
          >
            <a
              href={homeHref}
              onClick={(e) => handleLink(e, homeHref)}
              className="hover:text-[#15161B] transition-colors"
            >
              {ui.homeBreadcrumb}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#15161B] font-semibold">{ui.insightsLabel}</span>
          </nav>

          <div className="border-b-2 border-[#15161B] pb-8 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B81D2B] font-semibold">
                {ui.insightsLabel}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.0]">
                {ui.insightsHubTitle}
              </h1>
            </div>
            <p className="text-sm text-[#15161B]/75 max-w-md leading-relaxed">
              {ui.insightsHubSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[#15161B]/20">
            {SEO_INSIGHTS.map((item) => {
              const href = buildLocalizedRoute(locale, `insights/${item.slug}/`);
              return (
                <article
                  key={item.slug}
                  className="border-e border-b border-[#15161B]/20 p-6 sm:p-8 flex flex-col justify-between bg-[#CEC8BC] hover:bg-[#C6C0B4] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/3] overflow-hidden bg-[#BDB7AA] border border-[#15161B]/15">
                      <SafeImage
                        src={item.coverImage}
                        alt={item.title[locale]}
                        className={`w-full h-full ${
                          item.coverImage.includes("DF4CCF4A") ||
                          item.coverImage.includes("62CD9E23")
                            ? "object-contain bg-[#C4C2BD]"
                            : "object-cover"
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#15161B]/65">
                      <span className="text-[#B81D2B] font-semibold">
                        {item.category[locale]}
                      </span>
                      <span>
                        {item.readingMinutes} {ui.readingTimeSuffix}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl leading-tight text-[#15161B]">
                      {item.title[locale]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#15161B]/75 leading-relaxed">
                      {item.excerpt[locale]}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#15161B]/15">
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#15161B] font-medium hover:text-[#B81D2B] transition-colors"
                    >
                      <span>{ui.readArticle}</span>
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

  const relatedServices = article.relatedServiceSlugs
    .map((s) => findServiceBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedWork = article.relatedWorkSlugs
    .map((s) => findWorkBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <main className="flex-1 bg-[#161621] text-[#FAF6EE]">
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-18">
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
            href={insightsHubHref}
            onClick={(e) => handleLink(e, insightsHubHref)}
            className="hover:text-white transition-colors"
          >
            {ui.insightsLabel}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#FAF6EE] line-clamp-1">{article.category[locale]}</span>
        </nav>

        <header className="space-y-5 pb-10 border-b border-white/15">
          <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.22em] uppercase">
            <span className="text-[#B81D2B] font-semibold">
              {article.category[locale]}
            </span>
            <span className="text-[#D4CFC6]/50">{article.publishDate}</span>
            <span className="text-[#C4B3D6]">
              {article.readingMinutes} {ui.readingTimeSuffix}
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">
            {article.title[locale]}
          </h1>

          <p className="text-base sm:text-lg text-[#D4CFC6]/85 leading-relaxed">
            {article.excerpt[locale]}
          </p>
        </header>

        <div className="my-10 aspect-[16/9] overflow-hidden bg-[#10101A] border border-white/12">
          <SafeImage
            src={article.coverImage}
            alt={article.title[locale]}
            className={`w-full h-full ${
              article.coverImage.includes("DF4CCF4A") ||
              article.coverImage.includes("62CD9E23")
                ? "object-contain bg-[#1C1B26]"
                : "object-cover"
            }`}
          />
        </div>

        {/* Key Editorial Takeaways — crisp numbered rows, zero dot bullets */}
        <section className="my-10 p-6 sm:p-8 bg-[#1D1C2A] border border-white/12 space-y-5">
          <h2 className="text-[11px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
            {ui.keyTakeawaysTitle}
          </h2>
          <div className="divide-y divide-white/10">
            {article.keyTakeaways[locale].map((point, idx) => (
              <div key={point} className="py-3.5 flex items-baseline gap-4">
                <span className="font-mono-code text-xs text-[#B81D2B] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm sm:text-base text-[#FAF6EE]/90 leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Essay Sections */}
        <div className="space-y-10 py-6">
          {article.sections.map((section) => (
            <section key={section.heading[locale]} className="space-y-4">
              <h2 className="font-editorial text-3xl text-[#FAF6EE]">
                {section.heading[locale]}
              </h2>
              <p className="text-base text-[#D4CFC6]/85 leading-relaxed">
                {section.body[locale]}
              </p>
            </section>
          ))}
        </div>

        {/* Related Services & Case Studies + CTA */}
        <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6]">
              {ui.relatedServicesHeading}
            </h3>
            <div className="flex flex-col gap-3">
              {relatedServices.map((svc) => {
                const href = buildLocalizedRoute(locale, `services/${svc.slug}/`);
                return (
                  <a
                    key={svc.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="flex items-center justify-between py-2 border-b border-white/10 text-sm text-[#FAF6EE]/90 hover:text-white hover:border-[#B81D2B]"
                  >
                    <span>{svc.title[locale]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C4B3D6] rtl:-scale-x-100" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6]">
              {ui.relatedWorkHeading}
            </h3>
            <div className="flex flex-col gap-3">
              {relatedWork.map((work) => {
                const href = buildLocalizedRoute(locale, `work/${work.slug}/`);
                return (
                  <a
                    key={work.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="flex items-center justify-between py-2 border-b border-white/10 text-sm text-[#FAF6EE]/90 hover:text-white hover:border-[#B81D2B]"
                  >
                    <span>{work.title[locale]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C4B3D6] rtl:-scale-x-100" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 sm:p-8 bg-[#10101A] border border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-editorial text-2xl text-[#FAF6EE]">EN EDITIONS by Eda</p>
            <p className="text-xs text-[#D4CFC6]/75">{ui.requestQuoteCta}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenInquiry(article.title[locale])}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B81D2B] text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#991521] transition-colors cursor-pointer shrink-0"
          >
            <span>{ui.requestQuoteCta}</span>
            <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
          </button>
        </div>

        <div className="pt-10">
          <a
            href={insightsHubHref}
            onClick={(e) => handleLink(e, insightsHubHref)}
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#D4CFC6]/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:-scale-x-100" />
            <span>{ui.viewAllInsights}</span>
          </a>
        </div>
      </article>
    </main>
  );
}
