import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Locale } from "../i18n";
import { buildWhatsAppUrl } from "../data/studioData";
import { findServiceBySlug } from "../seo/data/servicesData";
import { SEO_WORK_CASES, findWorkBySlug } from "../seo/data/workAndMarketsData";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { SafeImage } from "./SafeImage";

interface WorkCaseViewProps {
  locale: Locale;
  slug?: string;
  onNavigate: (path: string) => void;
  onOpenInquiry: (summary: string) => void;
}

export function WorkCaseView({
  locale,
  slug,
  onNavigate,
  onOpenInquiry,
}: WorkCaseViewProps) {
  const ui = SEO_UI_COPY[locale];
  const work = slug ? findWorkBySlug(slug) : undefined;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const homeHref = buildLocalizedRoute(locale);
  const workHubHref = buildLocalizedRoute(locale, "work/");

  if (!work) {
    return (
      <main className="flex-1 bg-[#1D1C2A] text-[#FAF6EE]">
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
            <span className="text-[#FAF6EE]">{ui.workLabel}</span>
          </nav>

          <div className="border-b border-white/15 pb-8 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#C4B3D6] font-semibold">
                {ui.workLabel}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
                {ui.workHubTitle}
              </h1>
            </div>
            <p className="text-sm text-[#D4CFC6]/80 max-w-md leading-relaxed">
              {ui.workHubSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SEO_WORK_CASES.map((item) => {
              const href = buildLocalizedRoute(locale, `work/${item.slug}/`);
              return (
                <article
                  key={item.slug}
                  className="bg-[#161621] border border-white/12 p-6 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/5] bg-[#10101A] border border-white/10 overflow-hidden flex items-center justify-center">
                      <SafeImage
                        src={item.images[0]}
                        alt={item.title[locale]}
                        className={`w-full h-full ${
                          item.slug === "stop-motion-production"
                            ? "object-cover"
                            : "object-contain"
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#C4B3D6]">
                      <span>{item.category[locale]}</span>
                      <span>{item.sector[locale]}</span>
                    </div>
                    <h2 className="font-editorial text-3xl text-[#FAF6EE]">
                      {item.title[locale]}
                    </h2>
                    <p className="text-sm text-[#D4CFC6]/80 leading-relaxed">
                      {item.summary[locale]}
                    </p>
                  </div>

                  <a
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#FAF6EE] hover:text-[#B81D2B] transition-colors pt-4 border-t border-white/10"
                  >
                    <span>{ui.exploreCase}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  const relatedServices = work.relatedServiceSlugs
    .map((s) => findServiceBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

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
            href={workHubHref}
            onClick={(e) => handleLink(e, workHubHref)}
            className="hover:text-white transition-colors"
          >
            {ui.workLabel}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#FAF6EE]">{work.title[locale]}</span>
        </nav>

        <div className="border-b border-white/15 pb-10 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6] font-semibold">
              {work.category[locale]} — {work.sector[locale]}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03]">
              {work.title[locale]}
            </h1>
            <p className="text-base sm:text-lg text-[#D4CFC6]/85 leading-relaxed max-w-2xl">
              {work.summary[locale]}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={buildWhatsAppUrl(
                `Merhaba EN EDITIONS by Eda, "${work.title[locale]}" vaka çalışması benzeri bir proje görüşmek istiyorum.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B81D2B] text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#991521] transition-colors"
            >
              <span>{ui.openLiveInquiry}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2 border-b border-white/10 pb-6">
              <h2 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
                {ui.objectiveLabel}
              </h2>
              <p className="text-sm sm:text-base text-[#FAF6EE]/90 leading-relaxed">
                {work.objective[locale]}
              </p>
            </div>

            <div className="space-y-2 border-b border-white/10 pb-6">
              <h2 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
                {ui.creativeApproachLabel}
              </h2>
              <p className="text-sm sm:text-base text-[#D4CFC6]/85 leading-relaxed">
                {work.creativeApproach[locale]}
              </p>
            </div>

            <div className="space-y-2 border-b border-white/10 pb-6">
              <h2 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
                {ui.productionProcessLabel}
              </h2>
              <p className="text-sm sm:text-base text-[#D4CFC6]/85 leading-relaxed">
                {work.productionProcess[locale]}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-[10px] tracking-[0.24em] uppercase text-[#C4B3D6] font-semibold">
                {ui.disciplinesLabel}
              </h2>
              <p className="text-sm font-medium text-[#FAF6EE]">
                {work.disciplines[locale].join(" / ")}
              </p>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenInquiry(work.title[locale])}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FAF6EE] text-[#10101A] text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#B81D2B] hover:text-white transition-colors cursor-pointer"
              >
                <span>{ui.requestQuoteCta}</span>
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {work.images.map((src, idx) => (
              <div
                key={src}
                className="bg-[#10101A] border border-white/12 p-4 sm:p-6 overflow-hidden"
              >
                <SafeImage
                  src={src}
                  alt={`${work.title[locale]} ${idx + 1}`}
                  className="w-full h-auto max-h-[68vh] object-contain mx-auto"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="pt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            {relatedServices.map((svc) => {
              const href = buildLocalizedRoute(locale, `services/${svc.slug}/`);
              return (
                <a
                  key={svc.slug}
                  href={href}
                  onClick={(e) => handleLink(e, href)}
                  className="px-4 py-2 border border-white/15 text-xs tracking-[0.16em] uppercase text-[#FAF6EE]/85 hover:border-[#B81D2B] hover:text-white transition-colors"
                >
                  {svc.title[locale]}
                </a>
              );
            })}
          </div>

          <a
            href={workHubHref}
            onClick={(e) => handleLink(e, workHubHref)}
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#D4CFC6]/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:-scale-x-100" />
            <span>{ui.viewAllWork}</span>
          </a>
        </div>
      </section>
    </main>
  );
}
