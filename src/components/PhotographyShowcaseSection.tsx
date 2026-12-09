import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface EditorialPhotoItem {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
  colClass: string;
}

// All 6 newly uploaded AI Fashion & Model Photography images displayed verbatim
const AI_MODEL_PLATES: EditorialPhotoItem[] = [
  {
    id: "ai-emerald-window",
    src: STUDIO_ASSETS.aiModels.emeraldWindowPortrait,
    alt: "AI fashion editorial portrait with velvet architectural styling and natural emerald eye light",
    aspectClass: "aspect-[3/4]",
    colClass: "md:col-span-5",
  },
  {
    id: "ai-monochrome-seated",
    src: STUDIO_ASSETS.aiModels.monochromeSeatedCoat,
    alt: "Monochrome luxury coat campaign model portrait in minimal studio space",
    aspectClass: "aspect-[3/4]",
    colClass: "md:col-span-4",
  },
  {
    id: "ai-monochrome-beauty",
    src: STUDIO_ASSETS.aiModels.monochromeCloseBeauty,
    alt: "High-fashion black and white beauty close-up editorial portrait",
    aspectClass: "aspect-[3/4]",
    colClass: "md:col-span-3",
  },
  {
    id: "ai-crimson-motion",
    src: STUDIO_ASSETS.aiModels.crimsonHairMotion,
    alt: "Crimson backdrop sculptural motion beauty editorial portrait",
    aspectClass: "aspect-[4/5]",
    colClass: "md:col-span-4",
  },
  {
    id: "ai-crimson-wide",
    src: STUDIO_ASSETS.aiModels.crimsonWideBeauty,
    alt: "Saturated crimson profile fashion beauty campaign portrait",
    aspectClass: "aspect-[4/5]",
    colClass: "md:col-span-4",
  },
  {
    id: "ai-monochrome-boucle",
    src: STUDIO_ASSETS.aiModels.monochromeBoucleEditorial,
    alt: "Textured boucle monochrome editorial model portrait",
    aspectClass: "aspect-[4/5]",
    colClass: "md:col-span-4",
  },
];

// Camera-based studio & physical set photography (clearly separated from AI model production)
const PRO_PHOTO_ASSETS = [
  STUDIO_ASSETS.editorial.ceramicsTravertine,
  STUDIO_ASSETS.editorial.coutureTableau,
  STUDIO_ASSETS.stopMotion.shooting,
];

export function PhotographyShowcaseSection({ t }: { t: StudioTranslations }) {
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string } | null>(
    null
  );

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSrc]);

  return (
    <section
      id="photography"
      className="bg-[#0B0B0D] text-[#F6F5F1] py-20 lg:py-32 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.24em] text-[#EAE6DC]/55 uppercase mb-3">
              {t.photography.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-balance">
              {t.photography.title}
            </h2>
          </div>
          <p className="text-sm text-[#EAE6DC]/75 max-w-md leading-relaxed">
            {t.photography.subtitle}
          </p>
        </div>

        {/* 01 — AI FASHION & MODEL PHOTOGRAPHY (ALL 6 NEWLY UPLOADED MODEL PHOTOS) */}
        <div className="pt-16 pb-24 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12">
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono-code text-xs tracking-[0.2em] text-[#8E86F5] uppercase block">
                01 / {t.photography.aiSectionLabel}
              </span>
              <h3 className="font-editorial text-3xl sm:text-5xl font-normal tracking-tight">
                {t.photography.aiTitle}
              </h3>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm text-[#EAE6DC]/75 leading-relaxed">
                {t.photography.aiDescription}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#EAE6DC]/80">
                {t.photography.aiCapabilities.map((cap, idx) => (
                  <p key={cap} className="border-t border-white/10 pt-2">
                    <span className="font-mono-code text-[#8E86F5] me-2">
                      0{idx + 1}
                    </span>
                    {cap}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Open Asymmetric Editorial Photo Flow — No Boxy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {AI_MODEL_PLATES.map((item) => (
              <figure key={item.id} className={`${item.colClass} group`}>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxSrc({ src: item.src, alt: item.alt });
                    trackEvent("portfolio_open", {
                      item: item.id,
                      source: "ai_fashion_photography",
                    });
                  }}
                  aria-label={item.alt}
                  className="block w-full text-start cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#8E86F5]"
                >
                  <div className={`w-full ${item.aspectClass} overflow-hidden bg-[#151519]`}>
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>
                </button>
              </figure>
            ))}
          </div>
        </div>

        {/* 02 — PROFESSIONAL PHOTOGRAPHY (CAMERA & STUDIO PRODUCTION) */}
        <div className="pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12">
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono-code text-xs tracking-[0.2em] text-[#EAE6DC]/55 uppercase block">
                02 / {t.photography.proSectionLabel}
              </span>
              <h3 className="font-editorial text-3xl sm:text-5xl font-normal tracking-tight">
                {t.photography.proTitle}
              </h3>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm text-[#EAE6DC]/75 leading-relaxed">
                {t.photography.proDescription}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#EAE6DC]/80">
                {t.photography.proCapabilities.map((cap, idx) => (
                  <p key={cap} className="border-t border-white/10 pt-2">
                    <span className="font-mono-code text-[#EAE6DC]/45 me-2">
                      0{idx + 1}
                    </span>
                    {cap}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-end">
            {t.photography.proItems.map((meta, idx) => {
              const src = PRO_PHOTO_ASSETS[idx % PRO_PHOTO_ASSETS.length];
              const colSpan = idx === 0 ? "md:col-span-5" : idx === 1 ? "md:col-span-4" : "md:col-span-3";
              const aspect = idx === 0 ? "aspect-[4/5]" : idx === 1 ? "aspect-[1/1]" : "aspect-[3/4]";
              return (
                <figure key={meta.title} className={`${colSpan} space-y-3 group`}>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxSrc({ src, alt: meta.title });
                      trackEvent("portfolio_open", {
                        item: meta.title,
                        source: "pro_photography",
                      });
                    }}
                    className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#8E86F5]"
                  >
                    <div className={`w-full ${aspect} overflow-hidden bg-[#151519]`}>
                      <SafeImage
                        src={src}
                        alt={meta.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                  </button>
                  <figcaption className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-3">
                    <span className="font-editorial text-xl text-[#F6F5F1]">
                      {meta.title}
                    </span>
                    <span className="text-[11px] tracking-[0.14em] uppercase text-[#EAE6DC]/55 shrink-0">
                      {meta.genre}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex justify-end">
            <a
              href={buildWhatsAppUrl(
                "Hello EN EDITIONS BY EDA, I would like to discuss AI Fashion or Professional Photography direction."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "photography_showcase" })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F6F5F1] text-[#111115] text-xs tracking-[0.16em] font-semibold uppercase hover:bg-[#5B4AE3] hover:text-white transition-colors"
            >
              <span>{t.photography.inquireCta}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-Fidelity Inspection Lightbox */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSrc.alt}
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setLightboxSrc(null)}
              aria-label={t.selectedWork.closeModal}
              className="self-end mb-3 p-2.5 bg-white text-black hover:bg-[#5B4AE3] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.alt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
