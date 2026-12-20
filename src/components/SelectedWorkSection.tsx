import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { Locale, StudioTranslations } from "../i18n";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

const CASE_ID_TO_WORK_SLUG: Record<string, string> = {
  "triko-winter": "triko-winter-study",
  "parisian-concierge": "parisian-concierge",
  "seaside-flacon": "seaside-flacon",
  "stop-motion-production": "stop-motion-production",
};

interface CaseMedia {
  cover: string;
  gallery: string[];
}

// Exclusively uses STUDIO_ASSETS.selectedWork — Stop Motion replaces Stone/Vessel
const CASE_MEDIA_MAP: Record<string, CaseMedia> = {
  "triko-winter": {
    cover: STUDIO_ASSETS.selectedWork.trikoAlpine,
    gallery: [
      STUDIO_ASSETS.selectedWork.trikoAlpine,
      STUDIO_ASSETS.selectedWork.trikoSpruce,
    ],
  },
  "parisian-concierge": {
    cover: STUDIO_ASSETS.selectedWork.parisianConcierge,
    gallery: [STUDIO_ASSETS.selectedWork.parisianConcierge],
  },
  "seaside-flacon": {
    cover: STUDIO_ASSETS.selectedWork.seasideBotanicals,
    gallery: [STUDIO_ASSETS.selectedWork.seasideBotanicals],
  },
  "stop-motion-production": {
    cover: STUDIO_ASSETS.selectedWork.stopMotionTabletopSet,
    gallery: [
      STUDIO_ASSETS.selectedWork.stopMotionTabletopSet,
      STUDIO_ASSETS.selectedWork.stopMotionSurrealCraft,
    ],
  },
};

export function SelectedWorkSection({
  t,
  locale,
  onNavigate,
}: {
  t: StudioTranslations;
  locale: Locale;
  onNavigate: (path: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCase =
    t.selectedWork.cases.find((c) => c.id === selectedId) || null;
  const selectedMedia = selectedId ? CASE_MEDIA_MAP[selectedId] : null;
  const ui = SEO_UI_COPY[locale];
  const selectedCaseHref = selectedCase
    ? buildLocalizedRoute(
        locale,
        `work/${CASE_ID_TO_WORK_SLUG[selectedCase.id] || selectedCase.id}/`
      )
    : buildLocalizedRoute(locale, "work/");

  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  return (
    <section
      id="selected-work"
      className="bg-[#1D1C2A] text-[#FAF6EE] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/15">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#C4B3D6] uppercase font-semibold mb-2">
              {t.selectedWork.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight">
              {t.selectedWork.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#D4CFC6]/80 max-w-md leading-relaxed">
            {t.selectedWork.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/15">
          {t.selectedWork.cases.map((item, idx) => {
            const media =
              CASE_MEDIA_MAP[item.id] || CASE_MEDIA_MAP["triko-winter"];
            return (
              <article
                key={item.id}
                className={`py-10 flex flex-col ${
                  idx > 0 ? "border-t sm:border-t-0 lg:border-s border-white/12" : ""
                } ${idx % 2 === 1 ? "sm:ps-6 lg:ps-5" : "sm:pe-6 lg:pe-5"} ${
                  idx > 0 && idx < 3 ? "lg:px-5" : ""
                } ${idx >= 2 ? "sm:border-t lg:border-t-0 border-white/12" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    trackEvent("portfolio_open", { case_id: item.id });
                  }}
                  className="group text-start w-full flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B81D2B]"
                >
                  <div className="w-full aspect-[4/5] bg-[#161621] border border-white/12 overflow-hidden flex items-center justify-center">
                    <SafeImage
                      src={media.cover}
                      alt={item.title}
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        item.id === "stop-motion-production"
                          ? "object-cover"
                          : "object-contain"
                      }`}
                    />
                  </div>

                  <div className="pt-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.2em] uppercase text-[#D4CFC6]/60">
                        <span>{item.category}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#FAF6EE]/85 group-hover:text-[#C4B3D6] transition-colors">
                          <span>{t.selectedWork.openCaseStudy}</span>
                          <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                        </span>
                      </div>
                      <h3 className="font-editorial text-2xl font-normal text-[#FAF6EE] group-hover:text-[#C4B3D6] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#D4CFC6]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedCase && selectedMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCase.title}
          onClick={() => setSelectedId(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#161621] text-[#FAF6EE] overflow-hidden my-auto border border-white/15"
          >
            <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4 bg-[#10101A]">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C4B3D6] font-semibold">
                  {selectedCase.category}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl mt-0.5">
                  {selectedCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label={t.selectedWork.closeModal}
                className="p-2 text-[#FAF6EE]/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-e border-white/12 space-y-6">
                <p className="text-sm leading-relaxed text-[#E3D8E6]">
                  {selectedCase.description}
                </p>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#D4CFC6]/55 mb-1.5">
                    {t.selectedWork.directionLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#D4CFC6]/85">
                    {selectedCase.direction}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#D4CFC6]/55 mb-2">
                    {t.selectedWork.servicesLabel}
                  </h4>
                  <p className="text-xs font-medium text-[#FAF6EE]">
                    {selectedCase.services.join(" / ")}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Merhaba EN EDITIONS by Eda, "${selectedCase.title}" çalışması hakkında görüşmek istiyorum.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FAF6EE] text-[#10101A] text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#B81D2B] hover:text-white transition-colors"
                  >
                    <span>{t.nav.startProject}</span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </a>
                  <a
                    href={selectedCaseHref}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedId(null);
                      onNavigate(selectedCaseHref);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/20 text-xs tracking-[0.16em] uppercase text-[#FAF6EE]/85 hover:border-[#C4B3D6] hover:text-white transition-colors"
                  >
                    <span>{ui.exploreCase}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 bg-[#10101A] space-y-4 max-h-[72vh] overflow-y-auto">
                {selectedMedia.gallery.map((imgSrc, i) => (
                  <div
                    key={imgSrc}
                    className="overflow-hidden bg-[#161621] border border-white/10"
                  >
                    <SafeImage
                      src={imgSrc}
                      alt={`${selectedCase.title} ${i + 1}`}
                      className="w-full h-auto max-h-[60vh] object-contain mx-auto"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
