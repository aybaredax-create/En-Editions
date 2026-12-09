import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface CaseMedia {
  cover: string;
  gallery: string[];
}

const CASE_MEDIA_MAP: Record<string, CaseMedia> = {
  "triko-leo": {
    cover: STUDIO_ASSETS.editorial.trikoLeo,
    gallery: [STUDIO_ASSETS.editorial.trikoLeo],
  },
  "parisian-concierge": {
    cover: STUDIO_ASSETS.editorial.parisianConcierge,
    gallery: [
      STUDIO_ASSETS.editorial.parisianConcierge,
      STUDIO_ASSETS.editorial.parisianStreetTrolley,
      STUDIO_ASSETS.editorial.parisianCabrio,
    ],
  },
  "seaside-flacon": {
    cover: STUDIO_ASSETS.editorial.seasideBotanicals,
    gallery: [
      STUDIO_ASSETS.editorial.seasideBotanicals,
      STUDIO_ASSETS.motion.cgiPerfumeWaves,
    ],
  },
  "couture-chiaroscuro": {
    cover: STUDIO_ASSETS.proPhoto.coutureTableau,
    gallery: [
      STUDIO_ASSETS.proPhoto.coutureTableau,
      STUDIO_ASSETS.proPhoto.architecture,
      STUDIO_ASSETS.proPhoto.ceramicsTravertine,
    ],
  },
};

export function SelectedWorkSection({ t }: { t: StudioTranslations }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedCase = t.selectedWork.cases.find((c) => c.id === selectedId) || null;
  const selectedMedia = selectedId ? CASE_MEDIA_MAP[selectedId] : null;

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
      className="bg-[#F6F5F1] text-[#111115] py-16 lg:py-22 border-t border-black/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Compact Newspaper Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b-2 border-[#111115]">
          <div>
            <p className="text-[10px] tracking-[0.28em] text-[#1E245E] uppercase font-semibold mb-2">
              {t.selectedWork.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight">
              {t.selectedWork.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#111115]/70 max-w-md leading-relaxed">
            {t.selectedWork.subtitle}
          </p>
        </div>

        {/* Balanced Compact 4-Column / 2-Column Editorial Plate Grid — ZERO Oversized Cropping */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-black/15">
          {t.selectedWork.cases.map((item, idx) => {
            const media = CASE_MEDIA_MAP[item.id] || CASE_MEDIA_MAP["triko-leo"];
            return (
              <article
                key={item.id}
                className={`py-8 flex flex-col ${
                  idx > 0 ? "border-t sm:border-t-0 lg:border-s border-black/15" : ""
                } ${idx % 2 === 1 ? "sm:ps-6 lg:ps-5" : "sm:pe-6 lg:pe-5"} ${
                  idx > 0 && idx < 3 ? "lg:px-5" : ""
                } ${idx >= 2 ? "sm:border-t lg:border-t-0 border-black/15" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    trackEvent("portfolio_open", { case_id: item.id });
                  }}
                  className="group text-start w-full flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E245E]"
                >
                  {/* Uncropped 4:5 frame preserving every corner of Triko Leo & Parisian Concierge */}
                  <div className="w-full aspect-[4/5] bg-[#EAE6DC] border border-black/10 overflow-hidden flex items-center justify-center">
                    <SafeImage
                      src={media.cover}
                      alt={item.title}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="pt-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.18em] uppercase text-[#111115]/55">
                        <span>{item.category}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1E245E] group-hover:translate-x-0.5 transition-transform">
                          <span>{t.selectedWork.openCaseStudy}</span>
                          <ArrowUpRight className="w-3 h-3 rtl:-scale-x-100" />
                        </span>
                      </div>
                      <h3 className="font-editorial text-2xl font-medium text-[#111115] group-hover:text-[#1E245E] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#111115]/70 leading-relaxed">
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

      {/* Case Inspection Lightbox */}
      {selectedCase && selectedMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCase.title}
          onClick={() => setSelectedId(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#F6F5F1] text-[#111115] overflow-hidden my-auto border border-black/15"
          >
            <div className="px-6 py-4 border-b border-black/15 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#1E245E] font-medium">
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
                className="p-2 text-[#111115]/70 hover:text-[#111115] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-e border-black/15 space-y-6">
                <p className="text-sm leading-relaxed text-[#2C2A27]">
                  {selectedCase.description}
                </p>

                <div className="border-t border-black/10 pt-4">
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#111115]/55 mb-1.5">
                    {t.selectedWork.directionLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3E3B35]">
                    {selectedCase.direction}
                  </p>
                </div>

                <div className="border-t border-black/10 pt-4">
                  <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#111115]/55 mb-2">
                    {t.selectedWork.servicesLabel}
                  </h4>
                  <p className="text-xs font-medium text-[#111115]">
                    {selectedCase.services.join(" / ")}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello EN EDITIONS, I viewed "${selectedCase.title}" and would like to discuss a project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#111115] text-[#F6F5F1] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#1E245E] transition-colors"
                >
                  <span>{t.nav.startProject}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 bg-[#EAE7DF] space-y-4 max-h-[72vh] overflow-y-auto">
                {selectedMedia.gallery.map((imgSrc, i) => (
                  <div key={imgSrc} className="overflow-hidden bg-[#F6F5F1] border border-black/10">
                    <SafeImage
                      src={imgSrc}
                      alt={`${selectedCase.title} plate ${i + 1}`}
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
