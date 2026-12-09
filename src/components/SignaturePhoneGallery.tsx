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

// Strictly ONLY the 5 authentic phone screenshots with complete privacy censorship bars
// masking every account name, profile display name, URL, avatar logo, and post title identity.
const ARCHIVE_PHONES: PhoneItem[] = [
  {
    id: "phone-01",
    image: STUDIO_ASSETS.phones.realEstateGrid,
    alt: "Social Media Architecture Archive 01",
    angleDeg: -4.2,
    offsetY: 10,
    censorZones: [
      { top: "14.1%", left: "34%", width: "33%", height: "2.9%" }, // top handle
      { top: "18.8%", left: "18%", width: "16.5%", height: "8.8%", rounded: "9999px" }, // circular avatar mark
      { top: "26.6%", left: "18.5%", width: "62%", height: "10.6%" }, // display name + bio affiliations + url
      { top: "53.2%", left: "15.2%", width: "69.5%", height: "3.3%" }, // grid row 1 headlines
      { top: "64.0%", left: "15.2%", width: "69.5%", height: "3.1%" }, // grid row 2 headlines
      { top: "61.8%", left: "55%", width: "22%", height: "2.0%" }, // watermark footer
    ],
  },
  {
    id: "phone-02",
    image: STUDIO_ASSETS.phones.vinylClubGrid,
    alt: "Social Media Architecture Archive 02",
    angleDeg: 3.4,
    offsetY: -8,
    censorZones: [
      { top: "11.0%", left: "21%", width: "44%", height: "3.2%" }, // top handle
      { top: "15.0%", left: "16.8%", width: "18.8%", height: "9.8%", rounded: "9999px" }, // neon M logo
      { top: "25.4%", left: "18%", width: "63%", height: "11.5%" }, // display name, location, link, followed-by handle
      { top: "63.8%", left: "38.2%", width: "24%", height: "7.5%" }, // center grid card logo/venue title
    ],
  },
  {
    id: "phone-03",
    image: STUDIO_ASSETS.phones.businessPlatformGrid,
    alt: "Social Media Architecture Archive 03",
    angleDeg: -2.4,
    offsetY: 6,
    censorZones: [
      { top: "14.1%", left: "36%", width: "30%", height: "2.9%" }, // top handle
      { top: "18.8%", left: "18%", width: "16.5%", height: "8.8%", rounded: "9999px" }, // brand avatar mark
      { top: "27.8%", left: "18.5%", width: "64%", height: "7.8%" }, // display name + platform url
      { top: "52.2%", left: "15.2%", width: "69.5%", height: "3.0%" }, // grid row 1 brand mark
      { top: "54.2%", left: "16%", width: "23%", height: "3.6%" }, // tile 1 top brand headline
      { top: "63.1%", left: "15.2%", width: "69.5%", height: "1.4%" }, // row 1 URL & phone numbers
      { top: "64.6%", left: "38%", width: "46.5%", height: "2.4%" }, // row 2 top badges
      { top: "74.9%", left: "15.2%", width: "69.5%", height: "1.5%" }, // row 2 URL & phone numbers
      { top: "77.0%", left: "15.2%", width: "69.5%", height: "7.2%" }, // bottom logo & labels
    ],
  },
  {
    id: "phone-04",
    image: STUDIO_ASSETS.phones.aviationFlightGrid,
    alt: "Social Media Architecture Archive 04",
    angleDeg: 4.0,
    offsetY: -10,
    censorZones: [
      { top: "13.0%", left: "38%", width: "24%", height: "2.9%" }, // top handle
      { top: "24.8%", left: "17%", width: "42%", height: "9.2%" }, // display name + role + url
      { top: "58.8%", left: "15.2%", width: "23.5%", height: "2.0%" }, // pilot name on tile 1
    ],
  },
  {
    id: "phone-05",
    image: STUDIO_ASSETS.phones.wellnessMatGrid,
    alt: "Social Media Architecture Archive 05",
    angleDeg: -3.6,
    offsetY: 8,
    censorZones: [
      { top: "14.1%", left: "35%", width: "31%", height: "2.9%" }, // top handle
      { top: "18.8%", left: "18%", width: "16.5%", height: "8.8%", rounded: "9999px" }, // logo circle
      { top: "26.6%", left: "18.5%", width: "62%", height: "10.6%" }, // display title + url
      { top: "53.4%", left: "39%", width: "22%", height: "11.5%" }, // tile 2 handwritten brand sheet
      { top: "73.2%", left: "62%", width: "21%", height: "2.2%" }, // tile 6 watermark
      { top: "77.2%", left: "15.5%", width: "68%", height: "7.2%" }, // bottom brand titles
    ],
  },
];

function MaskedPhonePlate({ item }: { item: PhoneItem }) {
  return (
    <div className="relative w-full aspect-[9/16] rounded-[2.1rem] overflow-hidden bg-[#121318] shadow-[0_18px_36px_rgba(0,0,0,0.34)] border border-black/30">
      <SafeImage
        src={item.image}
        alt={item.alt}
        className="w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {/* Precision Charcoal Censor Overlays — locked to normalized screenshot coordinates */}
      {item.censorZones.map((zone, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="absolute bg-[#141519]/98 border border-white/10 pointer-events-none"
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
      className="bg-[#DFDBD1] text-[#111115] py-16 lg:py-24 border-t border-black/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.28em] text-[#1E245E] uppercase font-semibold mb-2">
              {t.phoneGallery.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight">
              {t.phoneGallery.title}
            </h2>
          </div>

          <span className="text-xs text-[#5B564E]">
            {t.phoneGallery.dragHint}
          </span>
        </div>
      </div>

      {/* Overhead Tabletop Horizontal Drag Stage — Strictly ONLY the 5 Phones, ZERO side text */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onWheel={handleWheel}
        dir="ltr"
        className={`relative border-y border-black/15 overflow-hidden select-none ${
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
          className="inline-flex items-center gap-10 sm:gap-16 px-10 sm:px-20 py-14 sm:py-20 will-change-transform"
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
                trackEvent("portfolio_open", { item: item.id, source: "phone_archive" });
              }}
              aria-label={item.alt}
              className="group relative shrink-0 w-[240px] sm:w-[270px] focus-visible:outline-2 focus-visible:outline-[#1E245E] rounded-[2.1rem] transition-transform duration-300 cursor-pointer"
              style={{
                transform: `translateY(${item.offsetY}px) rotate(${item.angleDeg}deg)`,
              }}
            >
              <MaskedPhonePlate item={item} />
            </button>
          ))}
        </div>
      </div>

      {/* Enlarged Inspection Lightbox with Identical Privacy Censor Masking */}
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
            className="relative max-w-sm w-full"
          >
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label={t.phoneGallery.closeLabel}
              className="absolute -top-11 right-0 w-9 h-9 bg-white text-black flex items-center justify-center hover:bg-[#1E245E] hover:text-white transition-colors cursor-pointer"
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
