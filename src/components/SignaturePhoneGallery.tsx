import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { STUDIO_ASSETS } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface CensorZone {
  top: string;
  left: string;
  width: string;
  height: string;
  rounded?: string;
}

interface PhoneItem {
  id: string;
  image: string;
  alt: string;
  angleDeg: number;
  offsetY: number;
  censorZones: CensorZone[];
}

// Strictly ONLY the 5 authentic phone screenshots with complete identity censorship overlays
const ARCHIVE_PHONES: PhoneItem[] = [
  {
    id: "phone-01",
    image: STUDIO_ASSETS.phones.realEstateGrid,
    alt: "Sosyal Medya Arşivi 01",
    angleDeg: -4.2,
    offsetY: 10,
    censorZones: [
      { top: "14.1%", left: "34%", width: "33%", height: "2.9%" },
      { top: "18.8%", left: "18%", width: "16.5%", height: "8.8%", rounded: "9999px" },
      { top: "26.6%", left: "18.5%", width: "62%", height: "10.6%" },
      { top: "53.2%", left: "15.2%", width: "69.5%", height: "3.3%" },
      { top: "64.0%", left: "15.2%", width: "69.5%", height: "3.1%" },
      { top: "61.8%", left: "55%", width: "22%", height: "2.0%" },
    ],
  },
  {
    id: "phone-02",
    image: STUDIO_ASSETS.phones.vinylClubGrid,
    alt: "Sosyal Medya Arşivi 02",
    angleDeg: 3.4,
    offsetY: -8,
    censorZones: [
      { top: "11.0%", left: "21%", width: "44%", height: "3.2%" },
      { top: "15.0%", left: "16.8%", width: "18.8%", height: "9.8%", rounded: "9999px" },
      { top: "25.4%", left: "18%", width: "63%", height: "11.5%" },
      { top: "63.8%", left: "38.2%", width: "24%", height: "7.5%" },
    ],
  },
  {
    id: "phone-03",
    image: STUDIO_ASSETS.phones.businessPlatformGrid,
    alt: "Sosyal Medya Arşivi 03",
    angleDeg: -2.4,
    offsetY: 6,
    censorZones: [
      { top: "14.1%", left: "36%", width: "30%", height: "2.9%" },
      { top: "18.8%", left: "18%", width: "16.5%", height: "8.8%", rounded: "9999px" },
      { top: "27.8%", left: "18.5%", width: "64%", height: "7.8%" },
      { top: "52.2%", left: "15.2%", width: "69.5%", height: "3.0%" },
      { top: "54.2%", left: "16%", width: "23%", height: "3.6%" },
      { top: "63.1%", left: "15.2%", width: "69.5%", height: "1.4%" },
      { top: "64.6%", left: "38%", width: "46.5%", height: "2.4%" },
      { top: "74.9%", left: "15.2%", width: "69.5%", height: "1.5%" },
      { top: "77.0%", left: "15.2%", width: "69.5%", height: "7.2%" },
    ],
  },
  {
    id: "phone-04",
    image: STUDIO_ASSETS.phones.aviationFlightGrid,
    alt: "Sosyal Medya Arşivi 04",
    angleDeg: 4.0,
    offsetY: -10,
    censorZones: [
      { top: "13.0%", left: "38%", width: "24%", height: "2.9%" },
      { top: "24.8%", left: "17%", width: "42%", height: "9.2%" },
      { top: "58.8%", left: "15.2%", width: "23.5%", height: "2.0%" },
    ],
  },
  {
    id: "phone-05",
    image: STUDIO_ASSETS.phones.wellnessMatGrid,
    alt: "Sosyal Medya Arşivi 05",
    angleDeg: -3.6,
    offsetY: 8,
    censorZones: [
      { top: "14.1%", left: "35%", width: "31%", height: "2.9%" },
      { top: "18.8%", left: "18%", width: "16.5%", height: "8.8%", rounded: "9999px" },
      { top: "26.6%", left: "18.5%", width: "62%", height: "10.6%" },
      { top: "53.4%", left: "39%", width: "22%", height: "11.5%" },
      { top: "73.2%", left: "62%", width: "21%", height: "2.2%" },
      { top: "77.2%", left: "15.5%", width: "68%", height: "7.2%" },
    ],
  },
];

function MaskedPhonePlate({ item }: { item: PhoneItem }) {
  return (
    <div className="relative w-full aspect-[9/16] rounded-[2.1rem] overflow-hidden bg-[#171B27] shadow-[0_24px_48px_rgba(23,27,39,0.22)] border border-[#292929]/15">
      <SafeImage
        src={item.image}
        alt={item.alt}
        className="w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {item.censorZones.map((zone, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="absolute bg-[#171B27]/98 border border-white/10 pointer-events-none"
          style={{
            top: zone.top,
            left: zone.left,
            width: zone.width,
            height: zone.height,
            borderRadius: zone.rounded || "2px",
          }}
        />
      ))}
    </div>
  );
}

export function SignaturePhoneGallery({ t }: { t: StudioTranslations }) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const physics = useRef({
    offset: 0,
    minOffset: -1000,
    dragging: false,
    startX: 0,
    startY: 0,
    startOffset: 0,
    lastX: 0,
    velocity: 0,
    movedDistance: 0,
    axisLocked: null as "x" | "y" | null,
    rafId: 0,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [enlarged, setEnlarged] = useState<PhoneItem | null>(null);

  const clampOffset = (val: number) => {
    const min = physics.current.minOffset;
    if (val > 0) return 0;
    if (val < min) return min;
    return val;
  };

  const applyTransform = (nextOffset: number) => {
    const clamped = clampOffset(nextOffset);
    physics.current.offset = clamped;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${clamped}px, 0, 0)`;
    }
  };

  const updateBounds = () => {
    const vp = viewportRef.current;
    const tr = trackRef.current;
    if (!vp || !tr) return;
    const maxOverflow = Math.max(0, tr.scrollWidth - vp.clientWidth);
    physics.current.minOffset = -maxOverflow;
    applyTransform(physics.current.offset);
  };

  useEffect(() => {
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => {
      window.removeEventListener("resize", updateBounds);
      if (physics.current.rafId) cancelAnimationFrame(physics.current.rafId);
    };
  }, []);

  useEffect(() => {
    if (!enlarged) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEnlarged(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enlarged]);

  const stopInertia = () => {
    if (physics.current.rafId) {
      cancelAnimationFrame(physics.current.rafId);
      physics.current.rafId = 0;
    }
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const p = physics.current;
      if (!p.dragging) return;

      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;

      if (!p.axisLocked) {
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
        p.axisLocked = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      }

      if (p.axisLocked === "y") {
        p.dragging = false;
        setIsDragging(false);
        return;
      }

      const stepDx = e.clientX - p.lastX;
      p.lastX = e.clientX;
      p.velocity = stepDx;
      p.movedDistance = Math.max(p.movedDistance, Math.abs(dx));
      applyTransform(p.startOffset + dx);
    };

    const handlePointerUp = () => {
      const p = physics.current;
      if (!p.dragging) return;
      p.dragging = false;
      setIsDragging(false);

      let vel = p.velocity * 1.15;
      const glide = () => {
        if (Math.abs(vel) < 0.35) return;
        const next = p.offset + vel;
        applyTransform(next);
        if (next >= 0 || next <= p.minOffset) return;
        vel *= 0.92;
        p.rafId = requestAnimationFrame(glide);
      };
      if (Math.abs(vel) > 0.6) {
        p.rafId = requestAnimationFrame(glide);
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    stopInertia();
    updateBounds();
    const p = physics.current;
    p.dragging = true;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.lastX = e.clientX;
    p.startOffset = p.offset;
    p.velocity = 0;
    p.movedDistance = 0;
    p.axisLocked = null;
    setIsDragging(true);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominantX =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;
    if (dominantX === 0) return;
    e.preventDefault();
    stopInertia();
    updateBounds();
    applyTransform(physics.current.offset - dominantX);
  };

  return (
    <section
      id="social-archive"
      className="bg-[#FAF6EE] text-[#292929] py-20 lg:py-28 border-t border-[#292929]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.3em] text-[#B81D2B] uppercase font-semibold mb-2">
              {t.phoneGallery.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[#292929]">
              {t.phoneGallery.title}
            </h2>
          </div>

          <span className="text-xs text-[#292929]/65">
            {t.phoneGallery.dragHint}
          </span>
        </div>
      </div>

      {/* Light Warm Cream & Ivory Showcase Surface with Generous Breathing Space */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onWheel={handleWheel}
        dir="ltr"
        className={`relative border-y border-[#292929]/10 overflow-hidden select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          touchAction: "pan-y",
          background:
            "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #FAF6EE 65%, #EFE7D8 100%)",
        }}
      >
        <div
          ref={trackRef}
          className="inline-flex items-center gap-12 sm:gap-18 px-10 sm:px-20 py-16 sm:py-24 will-change-transform"
        >
          {ARCHIVE_PHONES.map((item) => (
            <button
              key={item.id}
              type="button"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onClick={() => {
                if (physics.current.movedDistance > 8) return;
                setEnlarged(item);
                trackEvent("portfolio_open", {
                  item: item.id,
                  source: "phone_archive",
                });
              }}
              aria-label={item.alt}
              className="group relative shrink-0 w-[236px] sm:w-[266px] focus-visible:outline-2 focus-visible:outline-[#B81D2B] rounded-[2.1rem] transition-transform duration-300 cursor-pointer"
              style={{
                transform: `translateY(${item.offsetY}px) rotate(${item.angleDeg}deg)`,
              }}
            >
              <MaskedPhonePlate item={item} />
            </button>
          ))}
        </div>
      </div>

      {enlarged && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlarged.alt}
          onClick={() => setEnlarged(null)}
          className="fixed inset-0 z-50 bg-[#171B27]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm w-full"
          >
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label={t.phoneGallery.closeLabel}
              className="absolute -top-11 right-0 w-9 h-9 bg-[#FAF6EE] text-[#171B27] border border-[#292929]/20 flex items-center justify-center hover:bg-[#B81D2B] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <MaskedPhonePlate item={enlarged} />
          </div>
        </div>
      )}
    </section>
  );
}
