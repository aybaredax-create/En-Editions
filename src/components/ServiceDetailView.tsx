import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import type { Locale, StudioTranslations } from "../i18n";
import { buildWhatsAppUrl } from "../data/studioData";
import { SEO_SERVICES, findServiceBySlug } from "../seo/data/servicesData";
import { findInsightBySlug } from "../seo/data/insightsData";
import { findWorkBySlug } from "../seo/data/workAndMarketsData";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface ServiceDetailViewProps {
  locale: Locale;
  t: StudioTranslations;
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (summary: string) => void;
}

export function ServiceDetailView({
  locale,
  t,
  slug,
  onNavigate,
  onOpenInquiry,
}: ServiceDetailViewProps) {
  const ui = SEO_UI_COPY[locale];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const service = slug ? findServiceBySlug(slug) : undefined;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!service) {
    return (
      <main className="flex-1 bg-[#161621] text-[#FAF6EE]">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#D4CFC6]/60 mb-8"
          >
            <a
              href={buildLocalizedRoute(locale)}
              onClick={(e) => handleLink(e, buildLocalizedRoute(locale))}
              className="hover:text-white transition-colors"
            >
              {ui.homeBreadcrumb}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#FAF6EE]">{ui.servicesLabel}</span>
          </nav>

          <div className="border-b border-white/15 pb-8 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#B81D2B] font-semibold">
                {t.creativeWorld.kicker}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
                {ui.servicesHubTitle}
              </h1>
            </div>
            <p className="text-sm text-[#D4CFC6]/80 max-w-md leading-relaxed">
              {ui.servicesHubSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-white/12">
            {SEO_SERVICES.map((item) => {
              const href = buildLocalizedRoute(locale, `services/${item.slug}/`);
              return (
                <article
                  key={item.slug}
                  className="border-e border-b border-white/12 p-6 sm:p-8 flex flex-col justify-between bg-[#1D1C2A]/60 hover:bg-[#1D1C2A] transition-colors"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/3] overflow-hidden bg-[#10101A] border border-white/10">
                      <SafeImage
                        src={item.previewImage}
                        alt={item.title[locale]}
                        className={`w-full h-full ${
                          item.previewImage.includes("DF4CCF4A") ||
                          item.previewImage.includes("62CD9E23") ||
                          item.previewImage.includes("51C36CF1")
                            ? "object-contain bg-[#181722]"
                            : "object-cover"
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase">
                      <span className="font-mono-code text-[#B81D2B] font-semibold">
                        {item.index}
                      </span>
                      <span className="text-[#C4B3D6]/75">
                        {item.primaryKeyword[locale]}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl text-[#FAF6EE]">
                      {item.title[locale]}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#D4CFC6]/75 leading-relaxed">
                      {item.lead[locale]}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10">
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, href)}
                      className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#FAF6EE] hover:text-[#B81D2B] transition-colors"
                    >
                      <span>{ui.exploreService}</span>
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

  const relatedServices = service.relatedServiceSlugs
    .map((s) => findServiceBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedWork = service.relatedWorkSlugs
    .map((s) => findWorkBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedInsights = service.relatedInsightSlugs
    .map((s) => findInsightBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const servicesHubHref = buildLocalizedRoute(locale, "services/");
  const homeHref = buildLocalizedRoute(locale);

  return (
    <main className="flex-1 bg-[#161621] text-[#FAF6EE]">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-18">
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
            href={servicesHubHref}
            onClick={(e) => handleLink(e, servicesHubHref)}
            className="hover:text-white transition-colors"
          >
            {ui.servicesLabel}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#FAF6EE]">{service.title[locale]}</span>
        </nav>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-mono-code text-xs text-[#B81D2B] font-semibold">
                {service.index}
              </span>
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6]">
                {service.title[locale]}
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-normal">
              {service.h1[locale]}
            </h1>

            <p className="text-base sm:text-lg text-[#D4CFC6]/85 leading-relaxed max-w-2xl">
              {service.lead[locale]}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  trackEvent("project_cta_click", {
                    source: "service_detail",
                    slug: service.slug,
                    locale,
                  });
                  onOpenInquiry(
                    `${service.title[locale]} (${buildLocalizedRoute(locale, `services/${service.slug}/`)})`
                  );
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#B81D2B] text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#991521] transition-colors cursor-pointer"
              >
                <span>{service.ctaText[locale]}</span>
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Merhaba EN EDITIONS by Eda, "${service.title[locale]}" hizmeti hakkında görüşmek istiyorum.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source: "service_detail",
                    slug: service.slug,
                    locale,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 text-xs tracking-[0.18em] uppercase text-[#FAF6EE] hover:border-[#C4B3D6] hover:text-white transition-colors"
              >
                <span>{ui.openLiveInquiry}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`${
                service.previewImage.includes("DF4CCF4A") ||
                service.previewImage.includes("62CD9E23") ||
                service.previewImage.includes("46F7A683")
                  ? "aspect-square"
                  : service.previewImage.includes("51C36CF1")
                  ? "aspect-[1265/860]"
                  : "aspect-[4/5]"
              } bg-[#10101A] border border-white/12 overflow-hidden`}
            >
              <SafeImage
                src={service.previewImage}
                alt={service.h1[locale]}
                className={`w-full h-full ${
                  service.previewImage.includes("DF4CCF4A") ||
                  service.previewImage.includes("62CD9E23")
                    ? "object-contain bg-[#1A1925]"
                    : "object-cover object-center"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Strategic Need + Deliverable Scope */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-14 border-b border-white/15">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B81D2B] font-semibold">
              {ui.needSolvedFallback}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#FAF6EE]">
              {service.needSolvedTitle[locale]}
            </h2>
            <p className="text-sm sm:text-base text-[#D4CFC6]/80 leading-relaxed">
              {service.needSolvedBody[locale]}
            </p>
            <p className="pt-4 border-t border-white/10 text-xs text-[#C4B3D6]/90 leading-relaxed">
              {service.deliverableSummary[locale]}
            </p>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-s border-white/12 pt-8 lg:pt-0 lg:ps-10 space-y-5">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6] font-semibold">
              {service.scopeTitle[locale]}
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {service.scopeItems[locale].map((item, idx) => (
                <div key={item} className="py-4 flex items-baseline gap-4">
                  <span className="font-mono-code text-xs text-[#B81D2B] shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm sm:text-base text-[#FAF6EE]/90 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Step Editorial Process */}
        <div className="py-14 border-b border-white/15 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6] font-semibold mb-2">
                {ui.processHeading}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl">
                {service.processTitle[locale]}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-white/12">
            {service.processSteps[locale].map((step) => (
              <div
                key={step}
                className="p-6 border-e border-b border-white/12 bg-[#1D1C2A]/50"
              >
                <p className="text-sm text-[#FAF6EE]/90 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service FAQs (clean accordion, zero dot bullets) */}
        {service.faqs.length > 0 && (
          <div className="py-14 border-b border-white/15 space-y-6">
            <h2 className="font-editorial text-3xl sm:text-4xl">{ui.faqHeading}</h2>
            <div className="divide-y divide-white/12 border-y border-white/12">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question[locale]} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-start cursor-pointer"
                    >
                      <span className="font-editorial text-xl sm:text-2xl text-[#FAF6EE]">
                        {faq.question[locale]}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#C4B3D6] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#C4B3D6] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-[#D4CFC6]/80 leading-relaxed max-w-3xl">
                        {faq.answer[locale]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Internal Linking Matrix */}
        <div className="pt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h3 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6]">
              {ui.relatedServicesHeading}
            </h3>
            <div className="flex flex-col gap-3">
              {relatedServices.map((rel) => {
                const href = buildLocalizedRoute(locale, `services/${rel.slug}/`);
                return (
                  <a
                    key={rel.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="group flex items-center justify-between py-2 border-b border-white/10 text-sm text-[#FAF6EE]/85 hover:text-white hover:border-[#B81D2B] transition-colors"
                  >
                    <span>{rel.title[locale]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C4B3D6] group-hover:text-[#B81D2B] rtl:-scale-x-100" />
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
                    className="group flex items-center justify-between py-2 border-b border-white/10 text-sm text-[#FAF6EE]/85 hover:text-white hover:border-[#B81D2B] transition-colors"
                  >
                    <span>{work.title[locale]}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C4B3D6] group-hover:text-[#B81D2B] rtl:-scale-x-100" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6]">
              {ui.relatedInsightsHeading}
            </h3>
            <div className="flex flex-col gap-3">
              {relatedInsights.map((art) => {
                const href = buildLocalizedRoute(locale, `insights/${art.slug}/`);
                return (
                  <a
                    key={art.slug}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="group flex items-center justify-between gap-3 py-2 border-b border-white/10 text-sm text-[#FAF6EE]/85 hover:text-white hover:border-[#B81D2B] transition-colors"
                  >
                    <span className="line-clamp-1">{art.title[locale]}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#C4B3D6] group-hover:text-[#B81D2B] rtl:-scale-x-100" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-12">
          <a
            href={homeHref}
            onClick={(e) => handleLink(e, homeHref)}
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#D4CFC6]/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:-scale-x-100" />
            <span>{ui.backToStudioHome}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
