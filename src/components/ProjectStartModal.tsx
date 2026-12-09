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
    t.packages.tiers[1]?.id || "signature"
  );
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customDisciplines, setCustomDisciplines] = useState<string[]>([
    t.packages.customOptions[0],
  ]);

  useEffect(() => {
    setCustomDisciplines((prev) =>
      prev.length > 0 && t.packages.customOptions.includes(prev[0])
        ? prev
        : [t.packages.customOptions[0]]
    );
  }, [t.packages.customOptions]);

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
        customDisciplines.length > 0
          ? ` — ${customDisciplines.join(", ")}`
          : ""
      }`
    : `${activeTier.name} — ${activeTier.subtitle}`;

  const whatsappUrl = isCustomMode
    ? buildWhatsAppUrl(
        `Hello EN EDITIONS BY EDA, I would like to start a custom project (${
          customDisciplines.length > 0
            ? customDisciplines.join(", ")
            : t.packages.customTitle
        }).`
      )
    : buildWhatsAppUrl(activeTier.whatsappMessage);

  const toggleCustomDiscipline = (opt: string) => {
    setCustomDisciplines((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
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
        className="w-full max-w-4xl bg-[#F6F5F1] text-[#111115] border border-[#111115]/15 my-auto"
      >
        <div className="px-6 sm:px-10 py-6 border-b border-[#111115]/15 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-[#6E6A63] uppercase">
              {t.projectModal.kicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl mt-1.5 font-normal">
              {t.projectModal.title}
            </h2>
            <p className="text-sm text-[#57534C] mt-1.5 max-w-xl leading-relaxed">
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

        <div className="p-6 sm:p-10 space-y-8">
          {/* Four Options: ESSENTIAL, SIGNATURE, ART DIRECTION, CUSTOM PROJECTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#111115]/15 border border-[#111115]/15">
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
                  className={`text-start p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    selected
                      ? "bg-[#111115] text-[#F6F5F1]"
                      : "bg-[#F6F5F1] text-[#111115] hover:bg-[#EAE7DF]"
                  }`}
                >
                  <div>
                    <span className="block text-xs tracking-[0.2em] font-semibold">
                      {tier.name}
                    </span>
                    <span
                      className={`block mt-2.5 text-xs leading-relaxed ${
                        selected ? "text-[#EAE6DC]/75" : "text-[#57534C]"
                      }`}
                    >
                      {tier.subtitle}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-mono-code ${
                      selected ? "text-[#8E86F5]" : "text-[#6E6A63]"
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
              className={`text-start p-5 transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                isCustomMode
                  ? "bg-[#5B4AE3] text-white"
                  : "bg-[#F6F5F1] text-[#111115] hover:bg-[#EAE7DF]"
              }`}
            >
              <div>
                <span className="block text-xs tracking-[0.2em] font-semibold">
                  {t.packages.customTitle}
                </span>
                <span
                  className={`block mt-2.5 text-xs leading-relaxed ${
                    isCustomMode ? "text-white/85" : "text-[#57534C]"
                  }`}
                >
                  {t.packages.customDescription}
                </span>
              </div>
              <span
                className={`text-[11px] font-mono-code ${
                  isCustomMode ? "text-white/90" : "text-[#5B4AE3]"
                }`}
              >
                {t.packages.customProminentLabel}
              </span>
            </button>
          </div>

          {/* Active Scope Details */}
          <div className="border-t border-[#111115]/15 pt-6">
            {isCustomMode ? (
              <div className="space-y-4">
                <p className="text-xs tracking-[0.18em] uppercase text-[#6E6A63]">
                  {t.packages.customProminentLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.packages.customOptions.map((opt) => {
                    const active = customDisciplines.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleCustomDiscipline(opt)}
                        aria-pressed={active}
                        className={`px-3.5 py-2 text-xs tracking-[0.06em] border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#111115] text-[#F6F5F1] border-[#111115]"
                            : "bg-transparent text-[#111115] border-[#111115]/20 hover:border-[#111115]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 text-sm text-[#2C2A27]">
                {activeTier.items.map((line) => (
                  <p key={line} className="border-b border-[#111115]/10 pb-2">
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Actions: Proceed to Contact Form or WhatsApp */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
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
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111115] text-[#F6F5F1] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#5B4AE3] transition-colors cursor-pointer"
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
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#111115]/25 text-[#111115] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#111115] hover:text-white transition-colors"
            >
              <span>{t.projectModal.continueWhatsApp}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
