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
      ? `Hello EN EDITIONS By Eda, I would like to discuss a custom project covering: ${selectedCustom.join(
          ", "
        )}.`
      : "Hello EN EDITIONS By Eda, I have a custom creative project inquiry."
  );

  return (
    <>
      {/* FOUNDER / STUDIO OVERVIEW (PURE EDITORIAL TYPOGRAPHY) */}
      <section
        id="about"
        className="bg-[#EAE7DF] text-[#111115] py-16 lg:py-24 border-t border-black/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[10px] tracking-[0.28em] text-[#1E245E] uppercase font-semibold">
              {t.studioIntro.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight">
              {t.studioIntro.title}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <p className="font-editorial text-2xl sm:text-3xl leading-[1.34] text-[#1B1A17] max-w-3xl">
              {t.studioIntro.biography}
            </p>

            {/* Hairline-separated credentials — zero bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 border-t border-black/15 pt-8">
              {t.studioIntro.credentials.map((line, idx) => (
                <div
                  key={line}
                  className="border-b border-black/10 pb-3 flex items-baseline gap-4"
                >
                  <span className="font-mono-code text-xs text-[#1E245E] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-[#38342F] leading-snug">
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MONTHLY PACKAGES, CUSTOM PROJECTS & TRANSPARENT SCOPE RULES (ZERO PRICES, ZERO DOT BULLETS) */}
      <section
        id="packages"
        className="bg-[#F6F5F1] text-[#111115] py-16 lg:py-24 border-t border-black/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b-2 border-[#111115]">
            <div>
              <p className="text-[10px] tracking-[0.28em] text-[#1E245E] uppercase font-semibold mb-2">
                {t.packages.kicker}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight">
                {t.packages.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#111115]/70 max-w-md leading-relaxed">
              {t.packages.note}
            </p>
          </div>

          {/* 3 Monthly Packages */}
          <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-black/15">
            {t.packages.tiers.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between py-10 lg:px-8 ${
                  idx === 0 ? "lg:ps-0" : ""
                } ${idx === 2 ? "lg:pe-0" : ""} ${
                  idx > 0 ? "border-t lg:border-t-0 lg:border-s border-black/15" : ""
                } ${
                  pkg.featured
                    ? "bg-[#111115] text-[#F6F5F1] px-6 sm:px-8 my-4 lg:my-0"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between pb-4 border-b border-current/15">
                    <h3 className="text-sm tracking-[0.22em] font-semibold">
                      {pkg.name}
                    </h3>
                    <span className="font-mono-code text-xs opacity-50">
                      0{idx + 1}
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-sm leading-relaxed ${
                      pkg.featured ? "text-[#EAE6DC]/80" : "text-[#5E5A52]"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  {/* Explicit Monthly Deliverables separated cleanly by hairlines — zero dot lists */}
                  <div className="mt-7 divide-y divide-current/10 border-t border-b border-current/10 text-sm">
                    {pkg.items.map((item) => (
                      <p key={item} className="py-2.5 leading-snug">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("project_cta_click", {
                        source: "package_tier",
                        package: pkg.id,
                      });
                      onSelectForContact(`${pkg.name} — ${pkg.items.join(" / ")}`);
                    }}
                    className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs tracking-[0.16em] font-semibold transition-colors cursor-pointer ${
                      pkg.featured
                        ? "bg-[#F6F5F1] text-[#111115] hover:bg-[#1E245E] hover:text-white"
                        : "bg-[#111115] text-[#F6F5F1] hover:bg-[#1E245E]"
                    }`}
                  >
                    <span>{t.packages.requestQuote}</span>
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
                    className="inline-flex items-center justify-center gap-1.5 py-2 text-[11px] tracking-[0.14em] uppercase opacity-75 hover:opacity-100 transition-opacity"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* CUSTOM PROJECTS */}
          <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-black/15">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[10px] tracking-[0.26em] text-[#1E245E] uppercase font-semibold">
                {t.packages.customProminentLabel}
              </p>
              <h3 className="font-editorial text-3xl sm:text-5xl text-[#111115]">
                {t.packages.customTitle}
              </h3>
              <p className="text-sm text-[#5E5A52] leading-relaxed">
                {t.packages.customDescription}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-2">
                {t.packages.customOptions.map((option) => {
                  const active = selectedCustom.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleCustomOption(option)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs tracking-[0.06em] border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#111115] text-[#F6F5F1] border-[#111115] font-medium"
                          : "bg-transparent text-[#111115] border-black/20 hover:border-[#1E245E]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/15">
                <span className="text-xs text-[#5E5A52]">
                  {selectedCustom.length > 0
                    ? `${t.packages.customSelectedPrefix}: ${selectedCustom.join(" / ")}`
                    : t.packages.customEmpty}
                </span>

                <div className="flex flex-wrap items-center gap-3">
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
                    className="inline-flex items-center gap-2 px-5 py-3 border border-black/25 text-xs tracking-[0.14em] font-semibold uppercase hover:bg-[#111115] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{t.packages.requestQuote}</span>
                  </button>

                  <a
                    href={customWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("whatsapp_click", { source: "custom_projects" })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E245E] text-white text-xs tracking-[0.16em] font-semibold hover:bg-[#111115] transition-colors whitespace-nowrap"
                  >
                    <span>{t.packages.customCta}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Transparent Scope & Exclusion Rules (Editorial Grid, ZERO dot bullets) */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#1E245E] font-semibold">
                {t.packages.rulesTitle}
              </p>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.packages.rules.map((rule, idx) => (
                <div
                  key={rule}
                  className="border-t border-black/15 pt-3 space-y-1.5"
                >
                  <span className="font-mono-code text-[10px] text-[#1E245E]">
                    0{idx + 1}
                  </span>
                  <p className="text-xs text-[#38342F] leading-relaxed">
                    {rule}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
