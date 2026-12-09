import { useEffect, useRef, useState } from "react";
import { STUDIO_ASSETS } from "../data/studioData";

/**
 * Interactive Hero Centerpiece: Original Frosted Glass & Travertine Sculpture
 * Restores the authentic photographic sculptural artwork pixel-for-pixel without distorting
 * its frosted glass refraction, porous stone base, or studio lighting.
 * Provides gentle autonomous breathing motion plus silky damped pointer/touch drag interaction
 * that calms down naturally upon release, remaining 100% independent from music playback.
 */
export function Sculpture3DHero() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState(false);

  const motionState = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    rafId: 0,
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const startTime = performance.now();

    const tick = (now: number) => {
      const m = motionState.current;
      const elapsed = (now - startTime) / 1000;

      // Very gentle, poised ambient breath when viewer is not dragging
      const breathX = prefersReduced ? 0 : Math.sin(elapsed * 0.42) * 5.5;
      const breathY = prefersReduced ? 0 : Math.cos(elapsed * 0.34) * 4.5;

      // Calm spring settle toward center when released
      if (!m.dragging) {
        m.targetX *= 0.94;
        m.targetY *= 0.94;
      }

      // Smooth exponential damping
      m.currentX += (m.targetX - m.currentX) * 0.085;
      m.currentY += (m.targetY - m.currentY) * 0.085;

      const totalX = m.currentX + breathX;
      const totalY = m.currentY + breathY;
      const rotY = totalX * 0.14;
      const rotX = -totalY * 0.12;

      if (mediaRef.current) {
        mediaRef.current.style.transform = `perspective(1200px) translate3d(${totalX.toFixed(
          2
        )}px, ${totalY.toFixed(2)}px, 0px) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.06)`;
      }

      m.rafId = requestAnimationFrame(tick);
    };

    motionState.current.rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(motionState.current.rafId);
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const m = motionState.current;
      if (!m.dragging) return;
      const dx = e.clientX - m.startX;
      const dy = e.clientY - m.startY;
      // Constrain travel to keep smoked overscan edges completely hidden at all times
      m.targetX = Math.max(-28, Math.min(28, dx * 0.24));
      m.targetY = Math.max(-18, Math.min(18, dy * 0.18));
    };

    const onPointerUp = () => {
      if (!motionState.current.dragging) return;
      motionState.current.dragging = false;
      setDragging(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const m = motionState.current;
    m.dragging = true;
    m.startX = e.clientX - m.targetX / 0.24;
    m.startY = e.clientY - m.targetY / 0.18;
    setDragging(true);
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      role="img"
      aria-label="Buzlu cam dokulu heykelsi obje"
      style={{ touchAction: "pan-y" }}
      className={`relative w-full h-full overflow-hidden bg-[#292929] select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Original Frosted Glass & Travertine Sculptural Artwork */}
      <div
        ref={mediaRef}
        className="w-full h-full will-change-transform flex items-center justify-center"
        style={{ transform: "scale(1.06)" }}
      >
        <img
          src={STUDIO_ASSETS.heroFrostedSculpture}
          alt="EN EDITIONS buzlu cam heykelsi obje"
          draggable={false}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center select-none pointer-events-none"
        />
      </div>

      {/* Signature Subtle Violet Optical Filter + Smoked Graphite Vignette Preserving Frosted Glass Luminosity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 66% at 50% 44%, rgba(60, 30, 88, 0.08) 0%, rgba(36, 28, 43, 0.26) 54%, rgba(41, 41, 41, 0.86) 100%)",
        }}
      />
    </div>
  );
}
