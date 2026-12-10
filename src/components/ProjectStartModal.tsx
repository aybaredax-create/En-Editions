import { useEffect, useState } from "react";
import { X, ArrowUpRight, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";

interface ProjectStartModalProps {
  open: boolean;
  t: StudioTranslations;
  onClose: () => void;
  onSelectForContact: (selectedSummary: string) => void;
}

export function ProjectStartModal({
  open,
  t,
  onClose,
  onSelectForContact,
}: ProjectStartModalProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>(
    t.packages.tiers[4]?.id || t.packages.tiers[0]?.id || "grand-edition-360"
  );
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    t.projectModal.categories[0],
  ]);

  useEffect(() => {
    setSelectedCategories((prev) =>
      prev.length > 0 && t.projectModal.categories.includes(prev[0])
        ? prev
        : [t.projectModal.categories[0]]
    );
  }, [t.projectModal.categories]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeTier =
    t.packages.tiers.find((tier) => tier.id === selectedTierId) ||
    t.packages.tiers[0];

  const categoriesSummary =
    selectedCategories.length > 0 ? selectedCategories.join(", ") : "";

  const highlightsPreview = activeTier.highlights
    .slice(0, 3)
    .map((h) => `${h.num} ${h.label}`.trim())
    .join(" / ");

  const selectionSummary = categoriesSummary
    ? `${activeTier.indexLabel}. ${activeTier.name} — ${activeTier.editorialTitle} (${categoriesSummary})\n${highlightsPreview}`
    : `${activeTier.indexLabel}. ${activeTier.name} — ${activeTier.editorialTitle}\n${highlightsPreview}`;

  const whatsappUrl = buildWhatsAppUrl(
    categoriesSummary
      ? `${activeTier.whatsappMessage} (${categoriesSummary})`
      : activeTier.whatsappMessage
  );

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.projectModal.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#10101A]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#161621] text-[#FAF6EE] border border-white/15 my-auto overflow-hidden shadow-2xl"
      >
        <div className="px-6 sm:px-10 py-6 border-b border-white/12 flex items-start justify-between gap-4 bg-[#10101A]">
          <div>
            <p className="text-[10px] tracking-[0.28em] text-[#B81D2B] uppercase font-semibold">
              {t.projectModal.kicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl mt-1.5 font-normal text-[#FAF6EE]">
              {t.projectModal.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#E3D8E6]/75 mt-1.5 max-w-xl leading-relaxed">
              {t.projectModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.projectModal.close}
            className="p-2.5 text-[#FAF6EE]/70 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div className="space-y-3">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#B81D2B] font-semibold">
              {t.projectModal.categoriesTitle}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5 border-b border-white/10 pb-5">
              {t.projectModal.categories.map((cat) => {
                const active = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    aria-pressed={active}
                    className={`text-xs tracking-[0.06em] pb-1 border-b transition-colors cursor-pointer ${
                      active
                        ? "text-[#FAF6EE] border-[#B81D2B] font-medium"
                        : "text-[#D4CFC6]/60 border-transparent hover:text-[#FAF6EE]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C4B3D6]/75 font-semibold">
              {t.projectModal.packagesTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-white/12">
              {t.packages.tiers.map((tier, idx) => {
                const selected = selectedTierId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={selected}
                    className={`text-start p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3 border-b border-white/12 ${
                      idx % 3 !== 0 ? "lg:border-s" : ""
                    } ${idx % 2 !== 0 ? "sm:border-s lg:border-s-0" : ""} ${
                      selected
                        ? "bg-[#1F1A2C] text-[#FAF6EE] border-t-2 border-t-[#B81D2B]"
                        : "hover:bg-white/[0.04] text-[#E3D8E6]/85"
                    }`}
                  >
                    <div>
                      <span className="block font-mono-code text-[10px] tracking-[0.18em] text-[#C4B3D6]">
                        {tier.indexLabel} / {tier.editorialTitle}
                      </span>
                      <span className="block font-editorial text-xl font-normal text-[#FAF6EE] mt-1">
                        {tier.name}
                      </span>
                      <span className="block mt-2 text-xs leading-relaxed text-[#E3D8E6]/75">
                        {tier.subtitle}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#C4B3D6]/75 leading-snug pt-2 border-t border-white/10">
                      {tier.highlights
                        .slice(0, 3)
                        .map((h) => `${h.num} ${h.label}`.trim())
                        .join(" / ")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/12">
            <button
              type="button"
              onClick={() => {
                trackEvent("project_cta_click", {
                  source: "project_start_modal",
                  selection: activeTier.id,
                });
                onSelectForContact(selectionSummary);
                onClose();
              }}
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-medium text-[#FAF6EE] border-b border-white/35 pb-1 hover:border-white transition-colors cursor-pointer"
            >
              <span>{t.projectModal.continueContact}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  source: "project_start_modal",
                  selection: activeTier.id,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#B81D2B] text-white text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#991521] transition-colors"
            >
              <span>{t.projectModal.continueWhatsApp}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
