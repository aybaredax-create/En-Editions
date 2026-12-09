import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { STUDIO_ASSETS } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface FlatPhoneItem {
  id: string;
  image: string;
  alt: string;
  angleDeg: number;
  widthPx: number;
  offsetY: number;
  isFullDeviceImage?: boolean;
}

// Flat devices arranged from an overhead, top-down studio desk perspective.
// Drag horizontally to explore; zero horizontal arrow buttons.
const TABLETOP_PHONES: FlatPhoneItem[] = [
  {
    id: "desk-a",
    image: STUDIO_ASSETS.phones.mnaRealEstate,
    alt: "Real estate social visual architecture lying flat on studio table",
    angleDeg: -5.5,
    widthPx: 250,
    offsetY: 14,
    isFullDeviceImage: true,
  },
  {
    id: "desk-b",
    image: STUDIO_ASSETS.editorial.faubourgDoor,
    alt: "Illustrated hospitality campaign screen lying flat on studio table",
    angleDeg: 4.2,
    widthPx: 230,
    offsetY: -12,
  },
  {
    id: "desk-c",
    image: STUDIO_ASSETS.phones.marlonKurucesme,
    alt: "Nightlife and vinyl culture social identity lying flat on studio table",
    angleDeg: -2.2,
    widthPx: 262,
    offsetY: 6,
    isFullDeviceImage: true,
  },
  {
    id: "desk-d",
    image: STUDIO_ASSETS.editorial.coutureTableau,
    alt: "Fashion editorial campaign screen lying flat on studio table",
    angleDeg: 6,
    widthPx: 236,
    offsetY: -14,
  },
  {
    id: "desk-e",
    image: STUDIO_ASSETS.phones.istanbulDevren,
    alt: "Business platform social visual grid lying flat on studio table",
    angleDeg: -4,
    widthPx: 252,
    offsetY: 12,
    isFullDeviceImage: true,
  },
  {
    id: "desk-f",
    image: STUDIO_ASSETS.aiModels.crimsonWideBeauty,
    alt: "Beauty campaign fashion visual lying flat on studio table",
    angleDeg: 3.5,
    widthPx: 228,
    offsetY: -8,
  },
  {
    id: "desk-g",
    image: STUDIO_ASSETS.editorial.knitSkiers,
    alt: "Miniature knitwear stop-motion composition lying flat on studio table",
    angleDeg: -5,
    widthPx: 242,
    offsetY: 10,
  },
];

export function SignaturePhoneGallery({ t }: { t: StudioTranslations }) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const physics = useRef({
    offset: 0,
    minOffset: -1200,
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
  const [enlarged, setEnlarged] = useState<FlatPhoneItem | null>(null);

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

  // Window-bound pointer drag ensures smooth mouse & touch dragging without arrow buttons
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
        // Yield gracefully to vertical page scroll on touch devices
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

      let vel = p.velocity * 1.2;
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

  // Support natural trackpad / horizontal wheel scrolling across the tabletop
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
      className="bg-[#DFDBD1] text-[#111115] py-20 lg:py-28 border-t border-[#111115]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.24em] text-[#5B564E] uppercase mb-2">
              {t.phoneGallery.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight">
              {t.phoneGallery.title}
            </h2>
          </div>

          <span className="text-xs text-[#5B564E]">
            {t.phoneGallery.dragHint}
          </span>
        </div>
      </div>

      {/* Physical Studio Tabletop Surface — Overhead Top-Down Drag Stage */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onWheel={handleWheel}
        dir="ltr"
        className={`relative border-y border-[#111115]/15 overflow-hidden select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          touchAction: "pan-y",
          background:
            "radial-gradient(circle at 50% 45%, #E7E3DA 0%, #D5CFC2 68%, #C8C1B3 100%)",
        }}
      >
        <div
          ref={trackRef}
          className="inline-flex items-center gap-10 sm:gap-16 px-10 sm:px-20 py-16 sm:py-24 will-change-transform"
        >
          {TABLETOP_PHONES.map((item) => (
            <button
              key={item.id}
              type="button"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              onClick={() => {
                if (physics.current.movedDistance > 8) return;
                setEnlarged(item);
                trackEvent("portfolio_open", { item: item.id, source: "tabletop" });
              }}
              aria-label={item.alt}
              className="group relative shrink-0 focus-visible:outline-2 focus-visible:outline-[#5B4AE3] rounded-[2.6rem] transition-transform duration-300 cursor-pointer"
              style={{
                width: `${item.widthPx}px`,
                transform: `translateY(${item.offsetY}px) rotate(${item.angleDeg}deg)`,
              }}
            >
              {/* Soft Contact Shadow Resting Directly on Tabletop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-3 top-4 rounded-[2.6rem] bg-black/30 blur-xl transition-opacity group-hover:opacity-80"
              />

              {/* Flat Device Chassis Lying Face-Up */}
              <div className="relative w-full aspect-[9/19] rounded-[2.5rem] p-[7px] bg-gradient-to-br from-[#3B3A3F] via-[#1C1C20] to-[#0E0E10] border border-black/40 shadow-[0_12px_24px_rgba(0,0,0,0.32)]">
                <div className="relative w-full h-full rounded-[2.05rem] overflow-hidden bg-[#0E0E11]">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className={`w-full h-full pointer-events-none select-none ${
                      item.isFullDeviceImage
                        ? "object-cover scale-[1.22] object-center"
                        : item.image === STUDIO_ASSETS.editorial.knitSkiers
                        ? "object-contain bg-[#F1EDE4]"
                        : "object-cover"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.16] pointer-events-none"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Clean Enlarged Screen Inspection Lightbox */}
      {enlarged && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlarged.alt}
          onClick={() => setEnlarged(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full"
          >
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label={t.phoneGallery.closeLabel}
              className="absolute -top-12 right-0 w-10 h-10 bg-white text-black flex items-center justify-center hover:bg-[#5B4AE3] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-full aspect-[9/19] rounded-[2.6rem] p-2.5 bg-[#1B1B1F] border border-white/20 shadow-2xl">
              <div className="w-full h-full rounded-[2.1rem] overflow-hidden bg-black">
                <SafeImage
                  src={enlarged.image}
                  alt={enlarged.alt}
                  className={`w-full h-full ${
                    enlarged.isFullDeviceImage
                      ? "object-cover scale-[1.2] object-center"
                      : enlarged.image === STUDIO_ASSETS.editorial.knitSkiers
                      ? "object-contain bg-[#F1EDE4]"
                      : "object-cover"
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
