import { useEffect, useState } from "react";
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
  const [selectedCustom, setSelectedCustom] = useState<string[]>([
    t.packages.customOptions[0],
  ]);

  useEffect(() => {
    setSelectedCustom((prev) =>
      prev.length > 0 && t.packages.customOptions.includes(prev[0])
        ? prev
        : [t.packages.customOptions[0]]
    );
  }, [t.packages.customOptions]);

  const toggleCustomOption = (option: string) => {
    setSelectedCustom((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const customWhatsAppUrl = buildWhatsAppUrl(
    selectedCustom.length > 0
      ? `Merhaba EN EDITIONS By Eda, Özel Projeler kapsamında görüşmek istiyorum: ${selectedCustom.join(
          ", "
        )}.`
      : "Merhaba EN EDITIONS By Eda, özel proje kapsamı hakkında görüşmek istiyorum."
  );

  return (
    <section
      id="packages"
      className="bg-[#16171C] text-[#F2EFE9] py-16 lg:py-24 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Title — open typography, zero boxes */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.packages.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight">
              {t.packages.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#D4CFC6]/70 max-w-md leading-relaxed">
            {t.packages.note}
          </p>
        </div>

        {/* Monthly Retainers — Open architectural columns separated solely by subtle hairlines */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-white/12">
          {t.packages.tiers.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between py-12 lg:px-8 ${
                idx === 0 ? "lg:ps-0" : ""
              } ${idx === 2 ? "lg:pe-0" : ""} ${
                idx > 0 ? "border-t lg:border-t-0 lg:border-s border-white/12" : ""
              }`}
            >
              <div>
                <div
                  className={`flex items-baseline justify-between pb-4 border-b ${
                    pkg.featured ? "border-[#B81D2B]" : "border-white/15"
                  }`}
                >
                  <h3 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#F2EFE9]">
                    {pkg.name}
                  </h3>
                  <span
                    className={`font-mono-code text-xs ${
                      pkg.featured ? "text-[#B81D2B]" : "text-white/40"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#D4CFC6]/80">
                  {pkg.subtitle}
                </p>

                {/* Open editorial lines — zero boxed enclosures, zero dot bullets, zero prices */}
                <div className="mt-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08] text-sm text-[#F2EFE9]/90">
                  {pkg.items.map((item) => (
                    <p key={item} className="py-2.5 leading-snug">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("project_cta_click", {
                      source: "package_tier",
                      package: pkg.id,
                    });
                    onSelectForContact(`${pkg.name} — ${pkg.items.join(", ")}`);
                  }}
                  className={`text-xs tracking-[0.18em] uppercase font-medium pb-1 border-b transition-colors cursor-pointer ${
                    pkg.featured
                      ? "text-[#F2EFE9] border-[#B81D2B] hover:text-[#B81D2B]"
                      : "text-[#D4CFC6] border-white/30 hover:text-white hover:border-white"
                  }`}
                >
                  {t.packages.requestQuote}
                </button>

                <a
                  href={buildWhatsAppUrl(pkg.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      source: "package",
                      package: pkg.id,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#D4CFC6]/65 hover:text-white transition-colors"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Özel Projeler — Open Full-Width Layout without rectangular card boxes */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-white/12">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-editorial text-3xl sm:text-5xl font-normal text-[#F2EFE9]">
              {t.packages.customTitle}
            </h3>
            <p className="text-sm text-[#D4CFC6]/80 leading-relaxed">
              {t.packages.customDescription}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-white/10 pb-6">
              {t.packages.customOptions.map((option) => {
                const active = selectedCustom.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleCustomOption(option)}
                    aria-pressed={active}
                    className={`text-xs tracking-[0.08em] pb-1 border-b transition-colors cursor-pointer ${
                      active
                        ? "text-[#F2EFE9] border-[#B81D2B] font-medium"
                        : "text-[#D4CFC6]/55 border-transparent hover:text-[#F2EFE9]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6">
              <span className="text-xs text-[#D4CFC6]/65">
                {selectedCustom.length > 0
                  ? `${t.packages.customSelectedPrefix}: ${selectedCustom.join(" / ")}`
                  : t.packages.customEmpty}
              </span>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("project_cta_click", {
                      source: "custom_projects",
                    });
                    onSelectForContact(
                      `${t.packages.customTitle}${
                        selectedCustom.length > 0
                          ? ` — ${selectedCustom.join(", ")}`
                          : ""
                      }`
                    );
                  }}
                  className="text-xs tracking-[0.18em] uppercase font-medium text-[#F2EFE9] border-b border-white/35 pb-1 hover:border-white transition-colors cursor-pointer"
                >
                  {t.packages.requestQuote}
                </button>

                <a
                  href={customWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { source: "custom_projects" })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#B81D2B] text-white text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#991521] transition-colors whitespace-nowrap"
                >
                  <span>{t.packages.customCta}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Transparent Scope Principles — Open Hairline Row */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#B81D2B] font-semibold">
              {t.packages.rulesTitle}
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {t.packages.rules.map((rule, idx) => (
              <div key={rule} className="border-t border-white/12 pt-4 space-y-2">
                <span className="font-mono-code text-[10px] text-[#B81D2B]">
                  0{idx + 1}
                </span>
                <p className="text-xs text-[#D4CFC6]/75 leading-relaxed">
                  {rule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
