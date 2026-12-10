import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";

interface AboutPackagesSectionProps {
  t: StudioTranslations;
  onSelectForContact: (summary: string) => void;
}

/**
 * Separates a deliverable string like "08 Sosyal Medya Görseli" into
 * a prominent leading numeral ("08") and its concise descriptor ("Sosyal Medya Görseli").
 * For project-based items without numbers ("Marka Kampanyaları"), renders cleanly on one line.
 */
function renderDeliverableLine(line: string) {
  const match = line.match(/^(\d{2,})\s+(.+)$/);
  if (!match) {
    return (
      <span className="text-xs sm:text-[13px] font-medium text-[#FAF6EE]/92 leading-snug">
        {line}
      </span>
    );
  }
  const [, qty, label] = match;
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-editorial text-2xl sm:text-[26px] leading-none font-normal text-[#FAF6EE] tabular-nums shrink-0 w-9">
        {qty}
      </span>
      <span className="text-xs sm:text-[13px] text-[#E3DFEC]/86 leading-snug">
        {label}
      </span>
    </div>
  );
}

export function AboutPackagesSection({
  t,
  onSelectForContact,
}: AboutPackagesSectionProps) {
  return (
    <section
      id="packages"
      className="bg-[#FAF6EE] text-[#161621] py-20 lg:py-28 border-t border-[#161621]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Clean Editorial Heading on Preserved Cream Canvas */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#161621]/15">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.packages.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#161621]">
              {t.packages.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#161621]/72 max-w-md leading-relaxed">
            {t.packages.note}
          </p>
        </div>

        {/* 6 Clean, Open, Unhidden Editorial Package Cards in #161621 Family */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.packages.tiers.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between text-[#FAF6EE] border transition-colors duration-300 shadow-[0_22px_48px_rgba(16,16,28,0.14)] ${
                  isFeatured
                    ? "bg-[#1F1A2C] border-[#A98BC9]/45"
                    : "bg-[#161621] border-[#161621]"
                }`}
              >
                <div className="p-7 sm:p-8 flex-1 flex flex-col space-y-6">
                  {/* Top Large Package Number + Turkish Title + Quiet Brand Signature */}
                  <div className="space-y-3 pb-5 border-b border-white/14">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-editorial text-4xl sm:text-[44px] leading-none font-normal text-[#C4B3D6] tabular-nums">
                        {pkg.indexLabel}
                      </span>
                      <span className="text-[10px] tracking-[0.18em] uppercase text-[#E3DFEC]/60">
                        {pkg.cadenceLabel}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-[15px] tracking-[0.12em] uppercase font-semibold text-[#FAF6EE] leading-snug">
                        {pkg.name}
                      </h3>
                      <p className="font-mono-code text-[10px] tracking-[0.18em] text-[#C4B3D6]/75 uppercase">
                        {pkg.editorialTitle}
                      </p>
                    </div>
                  </div>

                  {/* Direct, Always-Visible Deliverable List with Prominent Numerals (zero dots, zero toggles) */}
                  <div className="flex-1 divide-y divide-white/10">
                    {pkg.deliverables.map((line, i) => (
                      <div key={i} className="py-2.5 first:pt-0 last:pb-0">
                        {renderDeliverableLine(line)}
                      </div>
                    ))}
                  </div>

                  {pkg.exclusionNote && (
                    <p className="pt-3 border-t border-white/10 text-[11px] text-[#C4B3D6]/85 leading-relaxed">
                      {pkg.exclusionNote}
                    </p>
                  )}
                </div>

                {/* Working Quote CTA Pre-Filling Exact Package Name into WhatsApp */}
                <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-white/12 flex items-center justify-between gap-4">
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
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-[#FAF6EE] border-b border-[#B81D2B] pb-0.5 hover:text-[#C4B3D6] transition-colors focus-visible:outline-2 focus-visible:outline-[#B81D2B]"
                  >
                    <span>{t.packages.requestQuote}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("project_cta_click", {
                        source: "package_card_form",
                        package: pkg.id,
                      });
                      onSelectForContact(
                        `${pkg.indexLabel}. ${pkg.name} (${pkg.editorialTitle})`
                      );
                    }}
                    className="text-[10px] tracking-[0.18em] uppercase text-[#E3DFEC]/55 hover:text-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    {t.nav.contact}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Scope Disclaimer (No Fabricated Pricing) */}
        <p className="mt-10 pt-6 border-t border-[#161621]/12 text-xs text-[#161621]/68 leading-relaxed max-w-2xl">
          {t.packages.scopeDisclaimer}
        </p>
      </div>
    </section>
  );
}
