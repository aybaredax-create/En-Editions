import { useRef } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Locale, StudioTranslations } from "../i18n";
import { buildLocalizedRoute } from "../seo/routes";
import { SEO_UI_COPY } from "../seo/uiLabels";
import { STUDIO_ASSETS } from "../data/studioData";
import { SafeImage } from "./SafeImage";

const DISCIPLINE_TO_SERVICE_SLUG: Record<string, string> = {
  "marka-kimligi-gorsel-sistem": "branding-visual-identity",
  "sanat-yonetimi-yaratici-yonlendirme": "art-direction",
  "kampanya-konsepti-produksiyon": "advertising-campaigns",
  "instagram-profil-kurgusu": "social-media-management",
  "sosyal-medya-gorsel-tasarimi": "social-media-design",
  "illustrasyon-kapak-tasarimi": "illustration-cover-design",
  "stop-motion-animasyon": "stop-motion-production",
  "yapay-zeka-gorsel-uretim": "ai-visual-production",
  "katalog-editoryal-tasarim": "catalogue-editorial-design",
  "web-tasarimi-dijital-deneyim": "website-design",
  "yapay-zeka-cgi-icerik-aboneligi": "ai-cgi-content-subscription",
  "yapay-zeka-kampanya-filmi": "ai-assisted-campaign-film",
  "kulturel-kod-trend-ongoru": "cultural-code-trend-foresight",
  "luks-gayrimenkul-otel-gorsellestirme": "luxury-real-estate-hotel-visualisation",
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
  aspectClass?: string;
}

// 1-to-1 curated editorial plates across all 14 disciplines matching the 2026 Catalogue
const SERVICE_GALLERIES: Record<string, PlateMedia[]> = {
  "marka-kimligi-gorsel-sistem": [
    {
      src: STUDIO_ASSETS.brandIdentity.guidelinesSpread,
      alt: "Marka Kimliği — EN EDITIONS Brand Identity Guidelines & Typography System",
      contain: true,
      aspectClass: "aspect-square",
    },
    {
      src: STUDIO_ASSETS.visualSystem.modularSpread,
      alt: "Görsel Sistem Tasarımı — Modular Grid & Editorial Visual System",
      contain: true,
      aspectClass: "aspect-square",
    },
  ],
  "sanat-yonetimi-yaratici-yonlendirme": [
    {
      src: STUDIO_ASSETS.artDirection.coutureTableau,
      alt: "Sanat Yönetimi — Işık ve Kompozisyon",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.artDirection.moodboard,
      alt: "Editoryal Sanat Yönetimi ve Yaratıcı Yönlendirme",
    },
  ],
  "kampanya-konsepti-produksiyon": [
    {
      src: STUDIO_ASSETS.photoVideoProduction.cinemaSet,
      alt: "Kampanya Konsepti ve Prodüksiyon Seti",
    },
    {
      src: STUDIO_ASSETS.photoVideoProduction.cameraPhotographer,
      alt: "Gerçek Kamera Stüdyo ve Lokasyon Çekimi",
    },
    {
      src: STUDIO_ASSETS.creativeDirection.storyboard,
      alt: "Kampanya Konsepti ve Storyboard Kurgusu",
    },
  ],
  "instagram-profil-kurgusu": [
    {
      src: STUDIO_ASSETS.socialManagement.strategyFlatlay,
      alt: "Instagram Profil Kurgusu ve Dijital İletişim Stratejisi",
    },
  ],
  "sosyal-medya-gorsel-tasarimi": [
    {
      src: STUDIO_ASSETS.creativeDirection.conceptStaging,
      alt: "Özgün Sosyal Medya Görsel Tasarımı",
    },
  ],
  "illustrasyon-kapak-tasarimi": [
    {
      src: STUDIO_ASSETS.selectedWork.parisianConcierge,
      alt: "Özel İllüstrasyon ve Editoryal Kapak Tasarımı",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.animationCgi.streetTrolley2D,
      alt: "El Çizimi Karakter ve Sahne İllüstrasyonu",
      contain: true,
    },
  ],
  "stop-motion-animasyon": [
    {
      src: STUDIO_ASSETS.stopMotion.behindScenesRig,
      alt: "Stop Motion Kamera Rig Kurulumu ve Masaüstü Set",
    },
    {
      src: STUDIO_ASSETS.stopMotion.frameMotionStudy,
      alt: "Kare Kare Fiziksel Stop Motion Çekimi",
    },
    {
      src: STUDIO_ASSETS.animationCgi.cabrio2D,
      alt: "2D Hareketli Animasyon Sahnesi",
      contain: true,
    },
  ],
  "yapay-zeka-gorsel-uretim": [
    {
      src: STUDIO_ASSETS.aiModels.emeraldWindowPortrait,
      alt: "Yapay Zekâ Moda Portre — Sanat Yönetimi",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.monochromeCloseBeauty,
      alt: "Yapay Zekâ Monokrom Güzellik Portresi",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.monochromeBoucleEditorial,
      alt: "Yapay Zekâ Moda Lookbook Çalışması",
      contain: true,
    },
    {
      src: STUDIO_ASSETS.aiModels.crimsonHairMotion,
      alt: "Yapay Zekâ Kampanya Portresi",
      contain: true,
    },
  ],
  "katalog-editoryal-tasarim": [
    {
      src: STUDIO_ASSETS.editorialDesign.hardcoverSpread,
      alt: "Katalog, Marka Kitabı ve Editoryal Baskı Tasarımı",
    },
    {
      src: STUDIO_ASSETS.editorialDesign.catalogueCoverTr,
      alt: "EN EDITIONS Katalog 2026 Editoryal Tasarım",
      contain: true,
    },
  ],
  "web-tasarimi-dijital-deneyim": [
    {
      src: STUDIO_ASSETS.digitalDesign.darkShowcaseMonitor,
      alt: "Minimalist Web Tasarımı ve Dijital Deneyim",
    },
  ],
  "yapay-zeka-cgi-icerik-aboneligi": [
    {
      src: STUDIO_ASSETS.animationCgi.cgiPerfumeWaves,
      alt: "Aylık Yapay Zekâ ve CGI Ürün Görselleri",
    },
    {
      src: STUDIO_ASSETS.aiSubscription.stonewareVessels,
      alt: "Süreklilik Taşıyan CGI ve Ürün İçerik Aboneliği",
    },
  ],
  "yapay-zeka-kampanya-filmi": [
    {
      src: STUDIO_ASSETS.aiCampaignFilm.showreelStill,
      alt: "Yapay Zekâ Destekli Sinematik Kampanya Filmi",
    },
    {
      src: STUDIO_ASSETS.photoVideoProduction.cinemaFrame,
      alt: "Hibrit Kampanya Filmi Sahne Kurgusu",
    },
  ],
  "kulturel-kod-trend-ongoru": [
    {
      src: STUDIO_ASSETS.culturalCodes.pearlRibbonSculpture,
      alt: "Göstergebilim Temelli Kültürel Kod ve Sembol Analizi",
    },
  ],
  "luks-gayrimenkul-otel-gorsellestirme": [
    {
      src: STUDIO_ASSETS.luxuryRealEstate.fairmontResidence,
      alt: "Lüks Gayrimenkul ve Otel Lansman Görselleştirme",
    },
    {
      src: STUDIO_ASSETS.photoVideoProduction.architecture,
      alt: "Mekân Atmosferi ve Mimari Işık Etüdü",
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
            className="shrink-0 snap-start w-[260px] sm:w-[340px] space-y-2.5"
          >
            <div
              className={`relative ${
                plate.aspectClass || "aspect-[4/5]"
              } w-full bg-[#BDB7AA] overflow-hidden border border-[#15161B]/15`}
            >
              <SafeImage
                src={plate.src}
                alt={plate.alt}
                className={`w-full h-full pointer-events-none ${
                  plate.contain ? "object-contain" : "object-cover"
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

        {/* All 14 Creative Disciplines in crisp 7x2 broadsheet rhythm (zero dot bullets) */}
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
                } ${
                  service.featured ? "border-s-2 border-s-[#B81D2B]" : ""
                } ${isSelected ? "bg-[#C2BBB0]" : "hover:bg-[#C6C0B4]"}`}
              >
                <div className="flex items-start gap-5">
                  {cover && (
                    <div
                      className={`relative w-24 sm:w-28 ${
                        cover.aspectClass || "aspect-[4/5]"
                      } shrink-0 overflow-hidden bg-[#B5AFA2] border border-[#15161B]/15`}
                    >
                      <SafeImage
                        src={cover.src}
                        alt={cover.alt}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          cover.contain ? "object-contain" : "object-cover"
                        }`}
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono-code text-[10px] font-medium text-[#B81D2B] shrink-0">
                          {service.index}
                        </span>
                        {service.featured && (
                          <span className="text-[9px] tracking-[0.16em] uppercase font-medium text-[#B81D2B] truncate">
                            {service.editionColumn}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 shrink-0 ${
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
