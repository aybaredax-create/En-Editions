import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { StudioTranslations } from "../i18n";
import { STUDIO_ASSETS } from "../data/studioData";
import { SafeImage } from "./SafeImage";

interface CreativeWorldSectionProps {
  t: StudioTranslations;
  onInquireDiscipline: (disciplineTitle: string) => void;
}

interface PlateMedia {
  src: string;
  alt: string;
  contain?: boolean;
  maskPhoneIdentity?: boolean;
}

const SERVICE_GALLERIES: Record<string, PlateMedia[]> = {
  "creative-direction": [
    { src: STUDIO_ASSETS.artDirection.storyboard, alt: "Creative concept storyboard frames" },
    { src: STUDIO_ASSETS.proPhoto.coutureTableau, alt: "Editorial group chiaroscuro tableau" },
    { src: STUDIO_ASSETS.artDirection.setDesign, alt: "Sculpted studio set fabrication" },
  ],
  "ai-photography": [
    { src: STUDIO_ASSETS.aiModels.emeraldWindowPortrait, alt: "AI Fashion & Model Portrait — Window Light", contain: true },
    { src: STUDIO_ASSETS.aiModels.monochromeCloseBeauty, alt: "AI Beauty & Monochrome Close-Up Portrait", contain: true },
    { src: STUDIO_ASSETS.aiModels.monochromeBoucleEditorial, alt: "AI Fashion Editorial — Textured Wool Coat", contain: true },
    { src: STUDIO_ASSETS.aiModels.crimsonHairMotion, alt: "AI Campaign Portrait — Crimson Backdrop", contain: true },
    { src: STUDIO_ASSETS.aiModels.monochromeSeatedCoat, alt: "AI Studio Portrait — Seated Monochrome", contain: true },
    { src: STUDIO_ASSETS.aiModels.crimsonWideBeauty, alt: "AI Editorial Profile — Crimson Framing", contain: true },
  ],
  "professional-photography": [
    { src: STUDIO_ASSETS.proPhoto.architecture, alt: "Architectural & Interior Daylight Photography" },
    { src: STUDIO_ASSETS.proPhoto.ceramicsTravertine, alt: "Product & Travertine Ceramic Still Life" },
    { src: STUDIO_ASSETS.proPhoto.coutureTableau, alt: "Fashion & Editorial Studio Lighting Shoot" },
    { src: STUDIO_ASSETS.proPhoto.setShooting, alt: "Camera & Studio Tabletop Set Production" },
  ],
  "animation-cgi": [
    { src: STUDIO_ASSETS.motion.cgiPerfumeWaves, alt: "CGI Amber Glass Vessel over Clay Waves & Paper Clouds" },
    { src: STUDIO_ASSETS.editorial.parisianConcierge, alt: "2D Illustrated Characters & Architecture", contain: true },
    { src: STUDIO_ASSETS.editorial.seasideBotanicals, alt: "CGI & Miniature Promenade Fragrance Diorama", contain: true },
    { src: STUDIO_ASSETS.motion.frameByFrame, alt: "Sequential Frame Motion Study" },
    { src: STUDIO_ASSETS.editorial.parisianStreetTrolley, alt: "2D Character Sequence — Street Trolley", contain: true },
    { src: STUDIO_ASSETS.editorial.parisianCabrio, alt: "2D Illustrated Story Frame — Vintage Car", contain: true },
  ],
  "art-direction": [
    { src: STUDIO_ASSETS.artDirection.moodboard, alt: "Editorial Art Direction Moodboard — Swatches, Stone & Prisms" },
    { src: STUDIO_ASSETS.artDirection.setDesign, alt: "Tactile Set Architecture & Material Styling" },
    { src: STUDIO_ASSETS.artDirection.storyboard, alt: "Concept Framing & Lighting Planning" },
  ],
  "brand-identity": [
    { src: STUDIO_ASSETS.brandIdentity.conceptSystem, alt: "Original Brand Identity Concept — Blind Debossing & Packaging" },
    { src: STUDIO_ASSETS.proPhoto.ceramicsTravertine, alt: "Tactile Vessel & Surface Study" },
  ],
  "social-media": [
    { src: STUDIO_ASSETS.phones.vinylClubGrid, alt: "Curated Social Feed Layout 01", contain: true, maskPhoneIdentity: true },
    { src: STUDIO_ASSETS.phones.wellnessMatGrid, alt: "Curated Social Feed Layout 02", contain: true, maskPhoneIdentity: true },
    { src: STUDIO_ASSETS.phones.aviationFlightGrid, alt: "Curated Social Feed Layout 03", contain: true, maskPhoneIdentity: true },
  ],
  "campaign-production": [
    { src: STUDIO_ASSETS.proPhoto.coutureTableau, alt: "Hero Campaign Stills & Lighting Direction" },
    { src: STUDIO_ASSETS.proPhoto.setShooting, alt: "Physical Production Tabletop Lighting" },
    { src: STUDIO_ASSETS.motion.cgiPerfumeWaves, alt: "Commercial Key Visual & Set Craft" },
  ],
  "stop-motion": [
    { src: STUDIO_ASSETS.editorial.trikoLeo, alt: "Triko Leo Stop-Motion Knitwear Frame", contain: true },
    { src: STUDIO_ASSETS.motion.frameByFrame, alt: "Frame-by-Frame Tactile Capture" },
    { src: STUDIO_ASSETS.artDirection.setDesign, alt: "Handbuilt Miniature Set Staging" },
    { src: STUDIO_ASSETS.motion.campaignBehindScenes, alt: "Stop-Motion Camera & Rig Set" },
    { src: STUDIO_ASSETS.motion.cgiPerfumeWaves, alt: "Sculpted Clay Waves & Paper Clouds" },
  ],
  "web-design": [
    { src: "https://yogamatturkiye.com.tr/assets/seo/kurumsal-yoga-pilates-ekipman-seckisi.webp", alt: "Yoga Mat Türkiye Editorial Web Interface" },
    { src: STUDIO_ASSETS.artDirection.setDesign, alt: "POİMİO Calm Spatial Web Direction" },
  ],
};

function HorizontalDragTrack({ items }: { items: PlateMedia[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ down: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    down: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const nudge = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-end gap-2 mb-3">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous"
          className="w-8 h-8 border border-black/15 flex items-center justify-center text-[#111115]/75 hover:border-[#1E245E] hover:text-[#1E245E] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Next"
          className="w-8 h-8 border border-black/15 flex items-center justify-center text-[#111115]/75 hover:border-[#1E245E] hover:text-[#1E245E] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div
        ref={scrollerRef}
        onMouseDown={(e) => {
          const el = scrollerRef.current;
          if (!el) return;
          dragState.current = {
            down: true,
            startX: e.pageX,
            scrollLeft: el.scrollLeft,
            moved: false,
          };
        }}
        onMouseMove={(e) => {
          if (!dragState.current.down || !scrollerRef.current) return;
          const dx = e.pageX - dragState.current.startX;
          if (Math.abs(dx) > 4) dragState.current.moved = true;
          scrollerRef.current.scrollLeft = dragState.current.scrollLeft - dx;
        }}
        onMouseUp={() => {
          dragState.current.down = false;
        }}
        onMouseLeave={() => {
          dragState.current.down = false;
        }}
        style={{ touchAction: "pan-y" }}
        className="flex gap-5 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing select-none snap-x snap-mandatory"
      >
        {items.map((plate, i) => (
          <figure
            key={`${plate.src}-${i}`}
            className="shrink-0 snap-start w-[260px] sm:w-[310px] space-y-2.5"
          >
            <div className="relative aspect-[4/5] w-full bg-[#EFECE5] overflow-hidden border border-black/10">
              <SafeImage
                src={plate.src}
                alt={plate.alt}
                className={`w-full h-full pointer-events-none ${
                  plate.contain ? "object-contain p-1.5" : "object-cover"
                }`}
              />
              {plate.maskPhoneIdentity && (
                <>
                  <div className="absolute top-[10.5%] left-[33%] w-[34%] h-[3.4%] bg-[#16171C]" />
                  <div className="absolute top-[28.5%] left-[19%] w-[46%] h-[3.6%] bg-[#16171C]" />
                  <div className="absolute top-[33%] left-[19%] w-[52%] h-[6.8%] bg-[#16171C]/95" />
                </>
              )}
            </div>
            <figcaption className="text-[11px] text-[#111115]/65 leading-snug">
              <span className="font-mono-code text-[10px] text-[#1E245E] me-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              {plate.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function CreativeWorldSection({
  t,
  onInquireDiscipline,
}: CreativeWorldSectionProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("ai-photography");

  const activeService =
    t.creativeWorld.services.find((s) => s.id === selectedServiceId) ||
    t.creativeWorld.services[0];
  const activePlates = SERVICE_GALLERIES[activeService.id] || [];

  return (
    <section
      id="creative-world"
      className="bg-[#FAF9F5] text-[#111115] border-b border-black/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        {/* Newspaper Masthead Header */}
        <div className="border-b-2 border-[#111115] pb-5 mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#1E245E] font-semibold">
              {t.creativeWorld.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[0.98] font-medium">
              {t.creativeWorld.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#111115]/70 max-w-md leading-relaxed">
            {t.creativeWorld.subtitle}
          </p>
        </div>

        {/* Multi-column Art & Fashion Newspaper Broadsheet: All 10 Disciplines in Exact Order */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-black/15">
          {t.creativeWorld.services.map((service, idx) => {
            const plates = SERVICE_GALLERIES[service.id] || [];
            const cover = plates[0];
            const isSelected = selectedServiceId === service.id;
            const isRightCol = idx % 2 === 1;

            return (
              <article
                key={service.id}
                onClick={() => setSelectedServiceId(service.id)}
                className={`group cursor-pointer py-7 sm:py-8 border-b border-black/15 transition-colors ${
                  isRightCol ? "md:ps-8 md:border-s md:border-black/15" : "md:pe-8"
                } ${isSelected ? "bg-[#F1EFE7]" : "hover:bg-[#F5F3EC]"}`}
              >
                <div className="flex items-start gap-5">
                  {/* Small-to-medium editorial plate beside the typography */}
                  {cover && (
                    <div className="relative w-24 sm:w-28 aspect-[4/5] shrink-0 overflow-hidden bg-[#ECE9E0] border border-black/10">
                      <SafeImage
                        src={cover.src}
                        alt={cover.alt}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          cover.contain ? "object-contain p-1" : "object-cover"
                        }`}
                      />
                      {cover.maskPhoneIdentity && (
                        <>
                          <div className="absolute top-[10.5%] left-[33%] w-[34%] h-[3.4%] bg-[#16171C]" />
                          <div className="absolute top-[28.5%] left-[19%] w-[46%] h-[3.6%] bg-[#16171C]" />
                          <div className="absolute top-[33%] left-[19%] w-[52%] h-[6.8%] bg-[#16171C]/95" />
                        </>
                      )}
                    </div>
                  )}

                  {/* Concise Newspaper Copy & Typographic Tags (NO dot bullets) */}
                  <div className="flex-1 min-w-0 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono-code text-[11px] font-medium text-[#1E245E]">
                          {service.index}
                        </span>
                        <span className="text-[10px] tracking-[0.2em] uppercase text-[#111115]/50">
                          {service.editionColumn}
                        </span>
                      </div>
                      <span
                        className={`text-[9px] tracking-[0.22em] uppercase px-2 py-0.5 border ${
                          isSelected
                            ? "border-[#1E245E] bg-[#1E245E] text-white"
                            : "border-black/15 text-[#111115]/60 group-hover:border-black/40"
                        }`}
                      >
                        {t.creativeWorld.inspectCta}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-[26px] leading-tight font-medium text-[#111115] group-hover:text-[#1E245E] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[#111115]/75 leading-relaxed">
                      {service.summary}
                    </p>

                    <div className="pt-1 flex flex-wrap gap-x-3 gap-y-1">
                      {service.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] tracking-[0.12em] uppercase text-[#111115]/55 border-b border-black/15 pb-0.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Active Discipline Detail Strip with Horizontal Swipeable Studio Plates */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="mt-12 pt-10 border-t-2 border-[#111115]"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-start mb-6">
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs text-[#1E245E]">
                    {activeService.index} / {activeService.editionColumn}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedServiceId("creative-direction")}
                    aria-label={t.creativeWorld.closeDetail}
                    className="lg:hidden text-xs text-[#111115]/60 hover:text-[#111115] p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#111115]">
                  {activeService.title}
                </h3>

                <p className="text-sm text-[#111115]/75 leading-relaxed">
                  {activeService.detailText}
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  {activeService.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 bg-white border border-black/15 text-[#111115]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-3 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onInquireDiscipline(activeService.title)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#1E245E] text-white text-[10px] tracking-[0.22em] uppercase hover:bg-[#111115] transition-colors cursor-pointer"
                  >
                    <span>{t.creativeWorld.inquireService}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] text-[#111115]/55">
                    {t.creativeWorld.dragHint}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <HorizontalDragTrack items={activePlates} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
