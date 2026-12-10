import { useRef } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Locale, StudioTranslations } from "../i18n";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { STUDIO_ASSETS } from "../data/studioData";
import { SafeImage } from "./SafeImage";

const DISCIPLINE_TO_SERVICE_SLUG: Record<string, string> = {
  "yaratici-yonetim": "creative-direction",
  "sanat-yonetimi": "art-direction",
  "marka-stratejisi": "brand-strategy",
  "gorsel-kimlik": "branding-visual-identity",
  "dijital-tasarim": "digital-design",
  "sosyal-medya-yonetimi": "social-media-management",
  animasyon: "animation-motion-design",
  "stop-motion": "stop-motion-production",
  "fotograf-video-produksiyonu": "photography-video-production",
  "yapay-zeka-gorsel-uretim": "ai-visual-production",
};

interface CreativeWorldSectionProps {
  t: StudioTranslations;
  locale: Locale;
  activeServiceId: string;
  onSelectService: (serviceId: string) => void;
  onInquireDiscipline: (disciplineTitle: string) => void;
  onNavigate: (path: string) => void;
}

interface PlateMedia {
  src: string;
  alt: string;
  contain?: boolean;
}

// Strict 1-to-1 unique image mapping across all 10 Turkish Disciplines — zero repeats
const SERVICE_GALLERIES: Record<string, PlateMedia[]> = {
  "yaratici-yonetim": [
    {
      src: STUDIO_ASSETS.creativeDirection.storyboard,
      alt: "Yaratıcı Konsept Storyboard ve Kadraj",
    },
    {
      src: STUDIO_ASSETS.creativeDirection.conceptStaging,
      alt: "Mekânsal Konsept Kompozisyonu",
    },
  ],
  "sanat-yonetimi": [
    {
      src: STUDIO_ASSETS.artDirection.coutureTableau,
      alt: "Sanat Yönetimi — Işık ve Kumaş Kompozisyonu",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.artDirection.moodboard,
      alt: "Editoryal Sanat Yönetimi Moodboard Çalışması",
    },
  ],
  "marka-stratejisi": [
    {
      src: STUDIO_ASSETS.brandStrategy.prismEquilibrium,
      alt: "Buzlu Füme Cam Prizma ve Bazalt Denge — Marka Stratejisi",
    },
  ],
  "gorsel-kimlik": [
    {
      src: STUDIO_ASSETS.brandIdentity.frostedSculpture,
      alt: "Sürrealist Buzlu Cam ve Traverten Heykelsi Marka Kimliği",
    },
  ],
  "dijital-tasarim": [
    {
      src: STUDIO_ASSETS.digitalDesign.darkShowcaseMonitor,
      alt: "Minimalist Dijital Tasarım ve Web Mimarisi",
    },
  ],
  "sosyal-medya-yonetimi": [
    {
      src: STUDIO_ASSETS.socialManagement.strategyFlatlay,
      alt: "Editoryal Sosyal Medya Planlaması ve Grid Kurgusu",
    },
  ],
  animasyon: [
    {
      src: STUDIO_ASSETS.animationCgi.cgiPerfumeWaves,
      alt: "CGI Mineral Dalgalar Üzerinde Ürün Sahneleme",
    },
    {
      src: STUDIO_ASSETS.animationCgi.streetTrolley2D,
      alt: "2D İllüstratif Hareket Sekansı",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.animationCgi.cabrio2D,
      alt: "2D Editoryal Animasyon Sahnesi",
      contain: true,
    },
  ],
  "stop-motion": [
    {
      src: STUDIO_ASSETS.stopMotion.behindScenesRig,
      alt: "Stop Motion Kamera Rig Kurulumu ve Masaüstü Kadraj",
    },
    {
      src: STUDIO_ASSETS.stopMotion.frameMotionStudy,
      alt: "Kare Kare Fiziksel Animasyon Çekim Etüdü",
    },
  ],
  "fotograf-video-produksiyonu": [
    {
      src: STUDIO_ASSETS.photoVideoProduction.cameraPhotographer,
      alt: "Gerçek Kamera Stüdyo Çekimi ve Doğal Işık",
    },
    {
      src: STUDIO_ASSETS.photoVideoProduction.architecture,
      alt: "Mimari Gün Işığı Fotoğrafçılığı",
    },
    {
      src: STUDIO_ASSETS.photoVideoProduction.cinemaSet,
      alt: "Sinematik Video Prodüksiyon Seti",
    },
    {
      src: STUDIO_ASSETS.photoVideoProduction.cinemaFrame,
      alt: "Video Prodüksiyon Editoryal Kare",
    },
  ],
  "yapay-zeka-gorsel-uretim": [
    {
      src: STUDIO_ASSETS.aiModels.emeraldWindowPortrait,
      alt: "Yapay Zekâ Moda Portre — Pencere Işığı",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.monochromeCloseBeauty,
      alt: "Yapay Zekâ Monokrom Güzellik Portresi",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.monochromeBoucleEditorial,
      alt: "Yapay Zekâ Moda Lookbook — Buklet Palto",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.crimsonHairMotion,
      alt: "Yapay Zekâ Kampanya Portresi",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.monochromeSeatedCoat,
      alt: "Yapay Zekâ Editoryal Kare",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.crimsonWideBeauty,
      alt: "Yapay Zekâ Kampanya Profili",
      contain: true,
    },
  ],
};

function HorizontalDragTrack({ items }: { items: PlateMedia[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    down: boolean;
    startX: number;
    scrollLeft: number;
  }>({
    down: false,
    startX: 0,
    scrollLeft: 0,
  });

  const nudge = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {items.length > 1 && (
        <div className="flex items-center justify-end gap-2 mb-3">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous"
            className="w-8 h-8 border border-[#15161B]/25 flex items-center justify-center text-[#15161B]/75 hover:border-[#B81D2B] hover:text-[#B81D2B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Next"
            className="w-8 h-8 border border-[#15161B]/25 flex items-center justify-center text-[#15161B]/75 hover:border-[#B81D2B] hover:text-[#B81D2B] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <div
        ref={scrollerRef}
        onMouseDown={(e) => {
          const el = scrollerRef.current;
          if (!el) return;
          dragState.current = {
            down: true,
            startX: e.pageX,
            scrollLeft: el.scrollLeft,
          };
        }}
        onMouseMove={(e) => {
          if (!dragState.current.down || !scrollerRef.current) return;
          const dx = e.pageX - dragState.current.startX;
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
            <div className="relative aspect-[4/5] w-full bg-[#BDB7AA] overflow-hidden border border-[#15161B]/15">
              <SafeImage
                src={plate.src}
                alt={plate.alt}
                className={`w-full h-full pointer-events-none ${
                  plate.contain ? "object-contain p-1.5" : "object-cover"
                }`}
              />
            </div>
            <figcaption className="text-[11px] text-[#15161B]/70 leading-snug">
              <span className="font-mono-code text-[10px] text-[#B81D2B] me-2">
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
  locale,
  activeServiceId,
  onSelectService,
  onInquireDiscipline,
  onNavigate,
}: CreativeWorldSectionProps) {
  const activeService =
    t.creativeWorld.services.find((s) => s.id === activeServiceId) ||
    t.creativeWorld.services[0];
  const activePlates = SERVICE_GALLERIES[activeService.id] || [];
  const activeSeoSlug = DISCIPLINE_TO_SERVICE_SLUG[activeService.id];
  const activeSeoHref = activeSeoSlug
    ? buildLocalizedRoute(locale, `services/${activeSeoSlug}/`)
    : buildLocalizedRoute(locale, "services/");
  const ui = SEO_UI_COPY[locale];

  return (
    <section
      id="creative-world"
      className="bg-[#CEC8BC] text-[#15161B] border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        {/* Preserved Smoked Editorial Newspaper Broadsheet Header */}
        <div className="border-b-2 border-[#15161B] pb-6 mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#B81D2B] font-semibold">
              {t.creativeWorld.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[0.98] font-medium">
              {t.creativeWorld.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#15161B]/75 max-w-md leading-relaxed">
            {t.creativeWorld.subtitle}
          </p>
        </div>

        {/* All 10 Creative Disciplines in crisp 2-column broadsheet rhythm (zero dot bullets) */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#15161B]/20">
          {t.creativeWorld.services.map((service, idx) => {
            const plates = SERVICE_GALLERIES[service.id] || [];
            const cover = plates[0];
            const isSelected = activeService.id === service.id;

            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className={`group cursor-pointer p-6 sm:p-8 border-b border-[#15161B]/20 transition-colors ${
                  idx % 2 === 1 ? "md:border-s md:border-[#15161B]/20" : ""
                } ${isSelected ? "bg-[#C2BBB0]" : "hover:bg-[#C6C0B4]"}`}
              >
                <div className="flex items-start gap-5">
                  {cover && (
                    <div className="relative w-22 sm:w-28 aspect-[4/5] shrink-0 overflow-hidden bg-[#B5AFA2] border border-[#15161B]/15">
                      <SafeImage
                        src={cover.src}
                        alt={cover.alt}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          cover.contain ? "object-contain p-1" : "object-cover"
                        }`}
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[10px] font-medium text-[#B81D2B]">
                        {service.index}
                      </span>
                      <span
                        className={`text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 ${
                          isSelected
                            ? "bg-[#15161B] text-[#F2EFE9]"
                            : "text-[#15161B]/60 group-hover:text-[#15161B]"
                        }`}
                      >
                        {t.creativeWorld.inspectCta}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-3xl leading-tight font-medium text-[#15161B] group-hover:text-[#B81D2B] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[#15161B]/75 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Expanded Active Discipline Plate Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-10 pt-10 border-t-2 border-[#15161B]"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span className="font-mono-code text-xs text-[#B81D2B]">
                  {activeService.index} / {activeService.editionColumn}
                </span>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#15161B]">
                  {activeService.title}
                </h3>

                <p className="text-sm text-[#15161B]/80 leading-relaxed">
                  {activeService.detailText}
                </p>

                <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#15161B]/15">
                  {activeService.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] tracking-[0.16em] uppercase text-[#15161B]/65 pt-2"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onInquireDiscipline(activeService.title)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#15161B] text-[#F2EFE9] text-[10px] tracking-[0.22em] uppercase hover:bg-[#B81D2B] transition-colors cursor-pointer"
                  >
                    <span>{t.creativeWorld.inquireService}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={activeSeoHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(activeSeoHref);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#15161B]/25 text-[#15161B] text-[10px] tracking-[0.2em] uppercase hover:border-[#B81D2B] hover:text-[#B81D2B] transition-colors"
                  >
                    <span>{ui.exploreService}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
                  </a>
                  <span className="text-[11px] text-[#15161B]/60">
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
