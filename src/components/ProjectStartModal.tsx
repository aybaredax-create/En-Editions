import { useEffect, useState } from "react";
import { X, ArrowUpRight, ArrowRight } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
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
    t.packages.tiers[1]?.id || "signature"
  );
  const [isCustomMode, setIsCustomMode] = useState<boolean>(true);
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

  const selectionSummary = isCustomMode
    ? `${t.packages.customTitle}${
        selectedCategories.length > 0
          ? ` — ${selectedCategories.join(", ")}`
          : ""
      }`
    : `${activeTier.name} — ${activeTier.items.join(" / ")}`;

  const whatsappUrl = isCustomMode
    ? buildWhatsAppUrl(
        `Hello EN EDITIONS By Eda, I would like to start a project (${
          selectedCategories.length > 0
            ? selectedCategories.join(", ")
            : t.packages.customTitle
        }).`
      )
    : buildWhatsAppUrl(activeTier.whatsappMessage);

  const toggleCategory = (cat: string) => {
    setIsCustomMode(true);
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
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#F6F5F1] text-[#111115] border border-black/15 my-auto overflow-hidden shadow-2xl"
      >
        {/* Subtle Editorial Silhouette Backdrop Artwork (low-opacity under legible surface) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.09] mix-blend-multiply"
          style={{ backgroundImage: `url('${STUDIO_ASSETS.heroSculpture}')` }}
        />

        <div className="relative z-10">
          <div className="px-6 sm:px-10 py-6 border-b border-black/15 flex items-start justify-between gap-4 bg-[#F6F5F1]/85">
            <div>
              <p className="text-[10px] tracking-[0.26em] text-[#1E245E] uppercase font-semibold">
                {t.projectModal.kicker}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl mt-1.5 font-medium">
                {t.projectModal.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#57534C] mt-1.5 max-w-xl leading-relaxed">
                {t.projectModal.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.projectModal.close}
              className="p-2.5 text-[#111115]/70 hover:text-[#111115] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-10 space-y-8 bg-[#F6F5F1]/80">
            {/* 1. Unified KATEGORİLER Section */}
            <div className="space-y-3">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#1E245E] font-semibold">
                {t.projectModal.categoriesTitle}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.projectModal.categories.map((cat) => {
                  const active = isCustomMode && selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs tracking-[0.05em] border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1E245E] text-white border-[#1E245E] font-medium"
                          : "bg-white/75 text-[#111115] border-black/15 hover:border-[#111115]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. AYLIK PAKETLER + CUSTOM PROJECTS */}
            <div className="space-y-3">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#111115]/60 font-semibold">
                {t.projectModal.packagesTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/15 border border-black/15">
                {t.packages.tiers.map((tier) => {
                  const selected = !isCustomMode && selectedTierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setIsCustomMode(false);
                        setSelectedTierId(tier.id);
                      }}
                      className={`text-start p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                        selected
                          ? "bg-[#111115] text-[#F6F5F1]"
                          : "bg-white/90 text-[#111115] hover:bg-[#EAE7DF]"
                      }`}
                    >
                      <div>
                        <span className="block text-xs tracking-[0.2em] font-semibold">
                          {tier.name}
                        </span>
                        <span
                          className={`block mt-2 text-xs leading-relaxed ${
                            selected ? "text-[#EAE6DC]/80" : "text-[#57534C]"
                          }`}
                        >
                          {tier.subtitle}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-mono-code ${
                          selected ? "text-[#B5BCE8]" : "text-[#1E245E]"
                        }`}
                      >
                        {tier.items.slice(0, 2).join(" / ")}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setIsCustomMode(true)}
                  className={`text-start p-5 transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                    isCustomMode
                      ? "bg-[#1E245E] text-white"
                      : "bg-white/90 text-[#111115] hover:bg-[#EAE7DF]"
                  }`}
                >
                  <div>
                    <span className="block text-xs tracking-[0.2em] font-semibold">
                      {t.packages.customTitle}
                    </span>
                    <span
                      className={`block mt-2 text-xs leading-relaxed ${
                        isCustomMode ? "text-white/85" : "text-[#57534C]"
                      }`}
                    >
                      {t.packages.customDescription}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-mono-code ${
                      isCustomMode ? "text-white/90" : "text-[#1E245E]"
                    }`}
                  >
                    {t.packages.customProminentLabel}
                  </span>
                </button>
              </div>
            </div>

            {!isCustomMode && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 text-xs text-[#2C2A27] border-t border-black/10 pt-4">
                {activeTier.items.map((line) => (
                  <p key={line} className="border-b border-black/10 pb-2">
                    {line}
                  </p>
                ))}
              </div>
            )}

            {/* Direct Flow Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-black/15">
              <button
                type="button"
                onClick={() => {
                  trackEvent("project_cta_click", {
                    source: "project_start_modal",
                    selection: isCustomMode ? "custom" : activeTier.id,
                  });
                  onSelectForContact(selectionSummary);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111115] text-[#F6F5F1] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#1E245E] transition-colors cursor-pointer"
              >
                <span>{t.projectModal.continueContact}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source: "project_start_modal",
                    selection: isCustomMode ? "custom" : activeTier.id,
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-black/25 bg-white/75 text-[#111115] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#111115] hover:text-white transition-colors"
              >
                <span>{t.projectModal.continueWhatsApp}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
