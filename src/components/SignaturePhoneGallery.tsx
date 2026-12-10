import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { STUDIO_ASSETS } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface PhoneItem {
  id: string;
  image: string;
  alt: string;
  angleDeg: number;
  offsetY: number;
}

// Strictly ONLY the 10 newly uploaded complete studio-framed mobile feed mockups (zero extra censor overlays)
const ARCHIVE_PHONES: PhoneItem[] = [
  {
    id: "phone-01",
    image: STUDIO_ASSETS.phones.trattoria,
    alt: "Sosyal Medya Arşivi 01 — Trattoria & Pizzeria Artigianale",
    angleDeg: -2.2,
    offsetY: 6,
  },
  {
    id: "phone-02",
    image: STUDIO_ASSETS.phones.architecturalGlass,
    alt: "Sosyal Medya Arşivi 02 — Mimari Cam Tasarımı",
    angleDeg: 1.8,
    offsetY: -6,
  },
  {
    id: "phone-03",
    image: STUDIO_ASSETS.phones.beachClub,
    alt: "Sosyal Medya Arşivi 03 — Luxury Beach Club & Resort",
    angleDeg: -1.6,
    offsetY: 5,
  },
  {
    id: "phone-04",
    image: STUDIO_ASSETS.phones.grandHotel,
    alt: "Sosyal Medya Arşivi 04 — Grand Hotel Hospitality",
    angleDeg: 2.0,
    offsetY: -5,
  },
  {
    id: "phone-05",
    image: STUDIO_ASSETS.phones.cocktailLounge,
    alt: "Sosyal Medya Arşivi 05 — Cocktail Lounge & Gastronomi",
    angleDeg: -1.8,
    offsetY: 6,
  },
  {
    id: "phone-06",
    image: STUDIO_ASSETS.phones.colorStudio,
    alt: "Sosyal Medya Arşivi 06 — Heirei Color Architectural Paint",
    angleDeg: 1.6,
    offsetY: -6,
  },
  {
    id: "phone-07",
    image: STUDIO_ASSETS.phones.yogaMat,
    alt: "Sosyal Medya Arşivi 07 — Yoga Mat Türkiye",
    angleDeg: -2.0,
    offsetY: 5,
  },
  {
    id: "phone-08",
    image: STUDIO_ASSETS.phones.avantGardeFashion,
    alt: "Sosyal Medya Arşivi 08 — Çağdaş Moda Editoryal Akış",
    angleDeg: 1.8,
    offsetY: -5,
  },
  {
    id: "phone-09",
    image: STUDIO_ASSETS.phones.selfCareHome,
    alt: "Sosyal Medya Arşivi 09 — Home & Self-Care Tasarım Akışı",
    angleDeg: -1.6,
    offsetY: 6,
  },
  {
    id: "phone-10",
    image: STUDIO_ASSETS.phones.flightTest,
    alt: "Sosyal Medya Arşivi 10 — Havacılık ve Test Pilotluğu",
    angleDeg: 2.0,
    offsetY: -6,
  },
];

function PhoneShowcasePlate({ item }: { item: PhoneItem }) {
  return (
    <div className="relative w-full aspect-[9/16] rounded-[1.55rem] overflow-hidden bg-[#141416] shadow-[0_22px_44px_rgba(16,16,26,0.18)] border border-[#161621]/12">
      <SafeImage
        src={item.image}
        alt={item.alt}
        className="w-full h-full object-contain object-center pointer-events-none select-none"
      />
    </div>
  );
}

export function SignaturePhoneGallery({ t }: { t: StudioTranslations }) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    movedDistance: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [enlargedIdx, setEnlargedIdx] = useState<number | null>(null);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (enlargedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEnlargedIdx(null);
      } else if (e.key === "ArrowRight") {
        setEnlargedIdx((prev) =>
          prev === null ? null : (prev + 1) % ARCHIVE_PHONES.length
        );
      } else if (e.key === "ArrowLeft") {
        setEnlargedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + ARCHIVE_PHONES.length) % ARCHIVE_PHONES.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enlargedIdx]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const d = dragState.current;
      const el = scrollContainerRef.current;
      if (!d.active || !el) return;
      const dx = e.clientX - d.startX;
      d.movedDistance = Math.max(d.movedDistance, Math.abs(dx));
      el.scrollLeft = d.startScrollLeft - dx;
    };

    const onMouseUp = () => {
      if (!dragState.current.active) return;
      dragState.current.active = false;
      setIsDragging(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !scrollContainerRef.current) return;
    const d = dragState.current;
    d.active = true;
    d.startX = e.clientX;
    d.startScrollLeft = scrollContainerRef.current.scrollLeft;
    d.movedDistance = 0;
    setIsDragging(true);
  };

  const enlargedItem =
    enlargedIdx !== null ? ARCHIVE_PHONES[enlargedIdx] ?? null : null;

  return (
    <section
      id="social-archive"
      className="bg-[#FAF6EE] text-[#161621] py-16 sm:py-20 lg:py-28 border-t border-[#161621]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-8 sm:pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.phoneGallery.kicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-normal tracking-tight text-[#161621]">
              {t.phoneGallery.title}
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-xs text-[#161621]/68 max-w-sm">
              {t.phoneGallery.dragHint}
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                aria-label="Önceki mobil akışlar"
                className="w-9 h-9 border border-[#161621]/20 bg-white/75 text-[#161621] flex items-center justify-center hover:bg-[#161621] hover:text-[#FAF6EE] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                aria-label="Sonraki mobil akışlar"
                className="w-9 h-9 border border-[#161621]/20 bg-white/75 text-[#161621] flex items-center justify-center hover:bg-[#161621] hover:text-[#FAF6EE] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Light Warm Cream Showcase Surface — Responsive Touch Swipe + Desktop Drag */}
      <div
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        dir="ltr"
        className={`relative border-y border-[#161621]/10 overflow-x-auto snap-x snap-proximity [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          WebkitOverflowScrolling: "touch",
          background:
            "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #FAF6EE 65%, #EFE7D8 100%)",
        }}
      >
        <div className="inline-flex items-center gap-5 sm:gap-9 lg:gap-12 px-5 sm:px-10 lg:px-16 py-10 sm:py-16 lg:py-20">
          {ARCHIVE_PHONES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onClick={() => {
                if (dragState.current.movedDistance > 8) return;
                setEnlargedIdx(idx);
                trackEvent("portfolio_open", {
                  item: item.id,
                  source: "phone_archive",
                });
              }}
              aria-label={item.alt}
              className="group relative shrink-0 snap-center sm:snap-start w-[68vw] max-w-[248px] sm:w-[248px] sm:max-w-none md:w-[262px] lg:w-[258px] xl:w-[272px] focus-visible:outline-2 focus-visible:outline-[#B81D2B] rounded-[1.55rem] transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              style={{
                transform: `translateY(${item.offsetY}px) rotate(${item.angleDeg}deg)`,
              }}
            >
              <PhoneShowcasePlate item={item} />
            </button>
          ))}
        </div>
      </div>

      {enlargedItem && enlargedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedItem.alt}
          onClick={() => setEnlargedIdx(null)}
          className="fixed inset-0 z-50 bg-[#10101A]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[360px] max-h-[86dvh] flex flex-col items-center"
          >
            <div className="w-full flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setEnlargedIdx(
                      (enlargedIdx - 1 + ARCHIVE_PHONES.length) %
                        ARCHIVE_PHONES.length
                    )
                  }
                  aria-label="Önceki"
                  className="w-9 h-9 bg-[#FAF6EE] text-[#10101A] border border-[#161621]/20 flex items-center justify-center hover:bg-[#B81D2B] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setEnlargedIdx((enlargedIdx + 1) % ARCHIVE_PHONES.length)
                  }
                  aria-label="Sonraki"
                  className="w-9 h-9 bg-[#FAF6EE] text-[#10101A] border border-[#161621]/20 flex items-center justify-center hover:bg-[#B81D2B] hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEnlargedIdx(null)}
                aria-label={t.phoneGallery.closeLabel}
                className="w-9 h-9 bg-[#FAF6EE] text-[#10101A] border border-[#161621]/20 flex items-center justify-center hover:bg-[#B81D2B] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full max-h-[76dvh] aspect-[9/16]">
              <PhoneShowcasePlate item={enlargedItem} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
