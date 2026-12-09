import { useEffect, useRef } from "react";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
}

/**
 * Hero-Scoped Soft Atmospheric Snowfall
 * Strictly confined inside the opening Hero stage container (never over lower sections).
 * Ultra-fine translucent snow particles with natural drift so slogan & 3D ring stay crystal clear.
 */
export function HeroSnowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Snowflake[] = [];
    let rafId = 0;
    let disposed = false;

    const createFlake = (randomY: boolean): Snowflake => {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius: 0.75 + depth * 1.9,
        speedY: 16 + depth * 28,
        swayAmp: 6 + depth * 14,
        swayFreq: 0.45 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + depth * 0.34,
      };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent?.clientWidth || window.innerWidth;
      height = parent?.clientHeight || 680;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 48 : 88;
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let lastTime = performance.now();

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const drawX = f.x + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp;

        if (f.y > height + 14) {
          flakes[i] = createFlake(false);
          continue;
        }

        ctx.beginPath();
        ctx.arc(drawX, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 250, ${f.alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}
