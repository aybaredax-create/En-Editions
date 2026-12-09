import { useState } from "react";
import { ArrowUpRight, ChevronDown, Columns3 } from "lucide-react";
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
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="packages"
      className="bg-[#FAF6EE] text-[#292929] py-20 lg:py-28 border-t border-[#292929]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading on Preserved Cream Canvas */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#292929]/15">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.packages.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#292929]">
              {t.packages.title}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:gap-6">
            <p className="text-xs sm:text-sm text-[#292929]/72 max-w-md leading-relaxed">
              {t.packages.note}
            </p>

            <button
              type="button"
              onClick={() => setCompareOpen((prev) => !prev)}
              aria-expanded={compareOpen}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase font-semibold border transition-colors cursor-pointer ${
                compareOpen
                  ? "bg-[#292929] text-[#FAF6EE] border-[#292929]"
                  : "bg-transparent text-[#292929] border-[#292929]/30 hover:border-[#B81D2B] hover:text-[#B81D2B]"
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span>
                {compareOpen
                  ? t.packages.compareToggleClose
                  : t.packages.compareToggleOpen}
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Side-by-Side Comparison Matrix */}
        {compareOpen && (
          <div className="mt-8 bg-[#24272B] text-[#FAF6EE] border border-[#292929]/20 p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-white/12">
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6] font-semibold">
                  {t.packages.kicker}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#FAF6EE] mt-1">
                  {t.packages.compareTitle}
                </h3>
              </div>
              <p className="text-xs text-[#E3D8E6]/70 max-w-md">
                {t.packages.compareSubtitle}
              </p>
            </div>

            <div className="overflow-x-auto pt-4" style={{ touchAction: "pan-y" }}>
              <table className="w-full min-w-[820px] border-collapse text-start">
                <thead>
                  <tr className="border-b border-white/15">
                    {t.packages.tiers.map((tier) => (
                      <th
                        key={tier.id}
                        className={`align-top text-start p-4 font-normal ${
                          tier.featured ? "bg-[#241C2B]" : ""
                        }`}
                      >
                        <span className="block font-mono-code text-[10px] tracking-[0.18em] text-[#C4B3D6]">
                          {tier.editorialTitle}
                        </span>
                        <span className="block font-editorial text-xl text-[#FAF6EE] mt-1">
                          {tier.name}
                        </span>
                        <span className="block text-[10px] tracking-[0.16em] uppercase text-[#E3D8E6]/55 mt-1">
                          {tier.cadenceLabel}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/10">
                    {t.packages.tiers.map((tier) => (
                      <td
                        key={`${tier.id}-hi`}
                        className={`align-top p-4 space-y-2 ${
                          tier.featured ? "bg-[#241C2B]/70" : ""
                        }`}
                      >
                        {tier.highlights.map((hi, i) => (
                          <div key={i} className="flex items-baseline gap-2">
                            <span className="font-editorial text-2xl leading-none text-[#FAF6EE]">
                              {hi.num}
                            </span>
                            <span className="text-[11px] text-[#E3D8E6]/75 leading-tight">
                              {hi.label}
                            </span>
                          </div>
                        ))}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-white/10">
                    {t.packages.tiers.map((tier) => (
                      <td
                        key={`${tier.id}-del`}
                        className={`align-top p-4 text-[11px] text-[#E3D8E6]/80 leading-relaxed space-y-1.5 ${
                          tier.featured ? "bg-[#241C2B]/55" : ""
                        }`}
                      >
                        {tier.deliverables.map((line, i) => (
                          <p
                            key={i}
                            className="pb-1.5 border-b border-white/8 last:border-b-0 last:pb-0"
                          >
                            {line}
                          </p>
                        ))}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    {t.packages.tiers.map((tier) => (
                      <td
                        key={`${tier.id}-cta`}
                        className={`align-top p-4 ${
                          tier.featured ? "bg-[#241C2B]/70" : ""
                        }`}
                      >
                        <a
                          href={buildWhatsAppUrl(tier.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent("whatsapp_click", {
                              source: "package_compare_table",
                              package: tier.id,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-[#FAF6EE] border-b border-[#B81D2B] pb-0.5 hover:text-[#C4B3D6] transition-colors"
                        >
                          <span>{t.packages.requestQuote}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6 Smoked Charcoal / Anthracite / Deep Plum Editorial Package Cards */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.packages.tiers.map((pkg, idx) => {
            const isExpanded = Boolean(expandedIds[pkg.id]);
            const cardTone = pkg.featured
              ? "bg-[#241C2B] hover:bg-[#2A2033] border-[#A98BC9]/35"
              : idx % 2 === 1
              ? "bg-[#24272B] hover:bg-[#2A2E33] border-[#24272B]"
              : "bg-[#292929] hover:bg-[#303030] border-[#292929]";

            return (
              <article
                key={pkg.id}
                className={`group flex flex-col justify-between text-[#FAF6EE] transition-all duration-300 border shadow-[0_22px_48px_rgba(23,27,39,0.14)] ${cardTone}`}
              >
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  {/* Top Editorial Signature + Title */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/14">
                      <span className="font-mono-code text-[10px] tracking-[0.2em] text-[#C4B3D6]">
                        {pkg.editorialTitle}
                      </span>
                      <span className="text-[10px] tracking-[0.16em] uppercase text-[#D4CFC6]/60">
                        {pkg.cadenceLabel}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-[30px] leading-[1.12] font-normal text-[#FAF6EE]">
                      {pkg.name}
                    </h3>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#E3D8E6]/78">
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Giant Prominent Deliverable Counters Above the Fold */}
                  <div className="grid grid-cols-3 gap-3 py-5 border-y border-white/12">
                    {pkg.highlights.map((hi, hiIdx) => (
                      <div key={hiIdx} className="space-y-1">
                        <span className="block font-editorial text-3xl sm:text-[38px] leading-none font-normal text-[#FAF6EE] tracking-tight">
                          {hi.num}
                        </span>
                        <span className="block text-[10px] leading-snug tracking-[0.06em] text-[#C4B3D6]/85">
                          {hi.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Expandable Detailed Deliverables Scope (zero dot bullets!) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleExpand(pkg.id)}
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between gap-2 text-[10px] tracking-[0.2em] uppercase font-medium text-[#D4CFC6]/80 hover:text-white transition-colors cursor-pointer py-1"
                    >
                      <span>
                        {isExpanded
                          ? t.packages.detailToggleClose
                          : t.packages.detailToggleOpen}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-[#B81D2B]" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mt-4 pt-3 border-t border-white/10 space-y-2.5 text-xs text-[#E3D8E6]/85 leading-relaxed">
                        {pkg.deliverables.map((itemLine, lineIdx) => (
                          <p
                            key={lineIdx}
                            className="pb-2 border-b border-white/8 last:border-b-0 last:pb-0"
                          >
                            {itemLine}
                          </p>
                        ))}
                        {pkg.exclusionNote && (
                          <p className="pt-2 text-[11px] text-[#C4B3D6]/80 italic">
                            {pkg.exclusionNote}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Working Quote Action Strip */}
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
                      onSelectForContact(`${pkg.editorialTitle} — ${pkg.name}`);
                    }}
                    className="text-[10px] tracking-[0.18em] uppercase text-[#D4CFC6]/55 hover:text-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    {t.nav.contact}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Explicit Transparent Quote Disclaimer */}
        <p className="mt-10 pt-6 border-t border-[#292929]/12 text-xs text-[#292929]/65 leading-relaxed max-w-2xl">
          {t.packages.scopeDisclaimer}
        </p>
      </div>
    </section>
  );
}
