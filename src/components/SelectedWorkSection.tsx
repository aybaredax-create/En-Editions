import { useEffect, useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface CaseMedia {
  cover: string;
  gallery: string[];
  preserveFullFrame?: boolean;
}

const CASE_MEDIA_MAP: Record<string, CaseMedia> = {
  "knitwear-alpine": {
    cover: STUDIO_ASSETS.editorial.knitSkiers,
    gallery: [STUDIO_ASSETS.editorial.knitSkiers],
    // Preserve full 4:5 frame so BOTH the upper skier and lower embroidered leopard motif stay 100% visible
    preserveFullFrame: true,
  },
  "atelier-faubourg": {
    cover: STUDIO_ASSETS.editorial.faubourgDoor,
    gallery: [
      STUDIO_ASSETS.editorial.faubourgDoor,
      STUDIO_ASSETS.editorial.faubourgTrolley,
      STUDIO_ASSETS.editorial.faubourgCabrio,
    ],
  },
  "seaside-flacon": {
    cover: STUDIO_ASSETS.editorial.seasidePerfume,
    gallery: [
      STUDIO_ASSETS.editorial.seasidePerfume,
      STUDIO_ASSETS.stopMotion.finalFilm,
      STUDIO_ASSETS.editorial.ceramicsTravertine,
    ],
  },
  "couture-chiaroscuro": {
    cover: STUDIO_ASSETS.editorial.coutureTableau,
    gallery: [
      STUDIO_ASSETS.editorial.coutureTableau,
      STUDIO_ASSETS.aiModels.emeraldWindowPortrait,
      STUDIO_ASSETS.aiModels.crimsonWideBeauty,
      STUDIO_ASSETS.aiModels.monochromeSeatedCoat,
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
      className="bg-[#F6F5F1] text-[#111115] py-20 lg:py-28 border-t border-[#111115]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14 border-b border-[#111115]/15">
          <div>
            <p className="text-xs tracking-[0.24em] text-[#6E6A63] uppercase mb-3">
              {t.selectedWork.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight">
              {t.selectedWork.title}
            </h2>
          </div>
          <p className="text-sm text-[#6E6A63] max-w-md leading-relaxed">
            {t.selectedWork.subtitle}
          </p>
        </div>

        {/* Open Editorial Case-Study Rhythm — Borderless Image-Led Presentation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-16 pt-14 items-start">
          {t.selectedWork.cases.map((item, idx) => {
            const media = CASE_MEDIA_MAP[item.id] || CASE_MEDIA_MAP["knitwear-alpine"];
            const isFullPreserve = Boolean(media.preserveFullFrame);
            const colSpan = idx === 0 ? "md:col-span-5" : idx === 1 ? "md:col-span-7" : idx === 2 ? "md:col-span-7" : "md:col-span-5";
            const frameRatio = isFullPreserve
              ? "aspect-[4/5]"
              : idx === 1 || idx === 2
              ? "aspect-[16/10]"
              : "aspect-[4/5]";

            return (
              <article key={item.id} className={`${colSpan} flex flex-col`}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    trackEvent("portfolio_open", { case_id: item.id });
                  }}
                  className="group text-start w-full flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5B4AE3]"
                >
                  <div className={`w-full overflow-hidden bg-[#ECE8DF] ${frameRatio}`}>
                    <SafeImage
                      src={media.cover}
                      alt={item.title}
                      className={`w-full h-full transition-transform duration-700 ${
                        isFullPreserve
                          ? "object-contain group-hover:scale-[1.02]"
                          : "object-cover group-hover:scale-[1.03]"
                      }`}
                    />
                  </div>

                  <div className="pt-5 space-y-3 border-b border-[#111115]/15 pb-6">
                    <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.16em] uppercase text-[#6E6A63]">
                      <span>{item.category}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#111115] group-hover:text-[#5B4AE3] transition-colors">
                        <span>{t.selectedWork.openCaseStudy}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                      </span>
                    </div>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#111115]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A463F] leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Detail Modal — Clean Open Layout without third-party brand claims */}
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
            className="w-full max-w-5xl bg-[#F6F5F1] text-[#111115] overflow-hidden my-auto"
          >
            <div className="px-6 py-5 border-b border-[#111115]/15 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#6E6A63]">
                  {selectedCase.category}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl mt-1">
                  {selectedCase.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label={t.selectedWork.closeModal}
                className="p-2.5 text-[#111115]/70 hover:text-[#111115] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-e border-[#111115]/15 space-y-6">
                <p className="text-sm leading-relaxed text-[#2C2A27]">
                  {selectedCase.description}
                </p>

                <div className="border-t border-[#111115]/10 pt-5">
                  <h4 className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63] mb-1.5">
                    {t.selectedWork.directionLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3E3B35]">
                    {selectedCase.direction}
                  </p>
                </div>

                <div className="border-t border-[#111115]/10 pt-5">
                  <h4 className="text-[11px] tracking-[0.18em] uppercase text-[#6E6A63] mb-2">
                    {t.selectedWork.servicesLabel}
                  </h4>
                  <p className="text-xs font-medium text-[#111115]">
                    {selectedCase.services.join(" / ")}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello EN EDITIONS, I explored "${selectedCase.title}" and would like to discuss a project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#111115] text-[#F6F5F1] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#5B4AE3] transition-colors"
                >
                  <span>{t.nav.startProject}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 bg-[#EAE7DF] space-y-4 max-h-[70vh] overflow-y-auto">
                {selectedMedia.gallery.map((imgSrc, i) => (
                  <div key={imgSrc} className="overflow-hidden bg-[#F6F5F1]">
                    <SafeImage
                      src={imgSrc}
                      alt={`${selectedCase.title} frame ${i + 1}`}
                      className="w-full h-auto object-contain"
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
