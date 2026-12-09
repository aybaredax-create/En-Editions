import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";

interface AboutPackagesSectionProps {
  t: StudioTranslations;
  onSelectForContact: (summary: string) => void;
}

export function AboutPackagesSection({
  t,
  onSelectForContact,
}: AboutPackagesSectionProps) {
  return (
    <section
      id="packages"
      className="bg-[#FAF6EE] text-[#1D0B29] py-20 lg:py-28 border-t border-[#1D0B29]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading on Light Warm Cream Surface */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#1D0B29]/15">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.packages.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#1D0B29]">
              {t.packages.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#1D0B29]/70 max-w-md leading-relaxed">
            {t.packages.note}
          </p>
        </div>

        {/* 6 Separate, Clickable Deep-Plum Package Cards directing straight to WhatsApp with Package Pre-Filled */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.packages.tiers.map((pkg, idx) => (
            <div
              key={pkg.id}
              className="group flex flex-col justify-between bg-[#2A1138] hover:bg-[#3A194D] text-[#FAF6EE] transition-all duration-300 border border-[#3E1C52] shadow-[0_20px_42px_rgba(38,14,54,0.14)]"
            >
              <a
                href={buildWhatsAppUrl(pkg.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source: "package_card",
                    package: pkg.id,
                  })
                }
                className="flex-1 p-7 sm:p-8 flex flex-col justify-between space-y-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B81D2B]"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-white/15">
                    <span className="font-mono-code text-[11px] tracking-[0.22em] text-[#D89BB8]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#D89BB8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all rtl:-scale-x-100" />
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl leading-[1.15] font-normal text-[#FAF6EE] group-hover:text-white">
                    {pkg.name}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#E3D8E6]/80">
                    {pkg.subtitle}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/12">
                  <p className="text-[11px] leading-relaxed text-[#E3D8E6]/75">
                    {pkg.scopeLine}
                  </p>

                  <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-[#FAF6EE] border-b border-[#B81D2B] pb-0.5">
                    <span>{t.packages.requestQuote}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </div>
                </div>
              </a>

              <div className="px-7 sm:px-8 pb-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("project_cta_click", {
                      source: "package_card_form",
                      package: pkg.id,
                    });
                    onSelectForContact(`${pkg.name} — ${pkg.scopeLine}`);
                  }}
                  className="text-[10px] tracking-[0.18em] uppercase text-[#E3D8E6]/50 hover:text-[#FAF6EE] transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
