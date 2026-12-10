import { useEffect, useRef, useState } from "react";
import { STUDIO_ASSETS } from "../data/studioData";

/**
 * Interactive Hero Centerpiece: Isolated Frosted Glass & Travertine Sculpture
 * Displays ONLY the sculptural artwork isolated cleanly over the deep midnight backdrop (#161621)
 * with zero concrete cubes, pedestals, wires, or studio clutter.
 * Framed larger and closer without clipping any form contour, featuring calm ambient breathing
 * motion and silky damped pointer/touch drag interaction that settles gently on release.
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

      // Very subtle, poised autonomous float when visitor is not dragging
      const breathX = prefersReduced ? 0 : Math.sin(elapsed * 0.45) * 6;
      const breathY = prefersReduced ? 0 : Math.cos(elapsed * 0.36) * 5;

      // Calm spring settle toward center when released
      if (!m.dragging) {
        m.targetX *= 0.935;
        m.targetY *= 0.935;
      }

      // Smooth exponential damping
      m.currentX += (m.targetX - m.currentX) * 0.09;
      m.currentY += (m.targetY - m.currentY) * 0.09;

      const totalX = m.currentX + breathX;
      const totalY = m.currentY + breathY;
      const rotY = totalX * 0.16;
      const rotX = -totalY * 0.14;

      if (mediaRef.current) {
        mediaRef.current.style.transform = `perspective(1200px) translate3d(${totalX.toFixed(
          2
        )}px, ${totalY.toFixed(2)}px, 0px) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.16)`;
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
      m.targetX = Math.max(-44, Math.min(44, dx * 0.32));
      m.targetY = Math.max(-28, Math.min(28, dy * 0.24));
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
    m.startX = e.clientX - m.targetX / 0.32;
    m.startY = e.clientY - m.targetY / 0.24;
    setDragging(true);
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      role="img"
      aria-label="Buzlu cam dokulu heykelsi obje"
      style={{ touchAction: "pan-y" }}
      className={`relative w-full h-full overflow-hidden bg-[#161621] flex items-center justify-center select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Subtle violet optical aura glow behind sculpture without turning canvas bright purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(88, 56, 134, 0.22) 0%, rgba(36, 28, 56, 0.18) 38%, rgba(22, 22, 33, 0.98) 76%)",
        }}
      />

      {/* Closer, larger uncropped isolated Frosted Glass & Travertine Sculpture */}
      <div
        ref={mediaRef}
        className="relative w-full h-full max-w-[960px] max-h-[78vh] flex items-center justify-center will-change-transform"
        style={{ transform: "scale(1.16)" }}
      >
        <img
          src={STUDIO_ASSETS.heroFrostedSculpture}
          alt="EN EDITIONS buzlu cam heykelsi obje"
          draggable={false}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-center select-none pointer-events-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 68% 72% at 50% 50%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.8) 74%, rgba(0,0,0,0) 96%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 72% at 50% 50%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.8) 74%, rgba(0,0,0,0) 96%)",
          }}
        />
      </div>
    </div>
  );
}
