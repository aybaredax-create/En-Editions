import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Play, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import type { StudioTranslations } from "../i18n";
import { STUDIO_ASSETS } from "../data/studioData";

interface HeroAndManifestoProps {
  t: StudioTranslations;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenProjectStart: () => void;
}

type ReelStage = "hollywood-set" | "sculpture-motion";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export function HeroAndManifesto({
  t,
  soundOn,
  onToggleSound,
  onOpenProjectStart,
}: HeroAndManifestoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeReel, setActiveReel] = useState<ReelStage>("hollywood-set");
  const activeReelRef = useRef<ReelStage>("hollywood-set");
  const reelStartRef = useRef<number>(performance.now());

  const handleSwitchReel = (reel: ReelStage) => {
    activeReelRef.current = reel;
    setActiveReel(reel);
    reelStartRef.current = performance.now();
  };

  useEffect(() => {
    activeReelRef.current = activeReel;
  }, [activeReel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;

    const imgWide = new Image();
    const imgCamera = new Image();
    const imgSculpture = new Image();

    imgWide.src = STUDIO_ASSETS.hollywoodSetWide;
    imgCamera.src = STUDIO_ASSETS.hollywoodSetCamera;
    imgSculpture.src = STUDIO_ASSETS.heroSculpture;

    const particles: DustParticle[] = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00024,
      radius: 0.9 + Math.random() * 1.9,
      alpha: 0.14 + Math.random() * 0.32,
    }));

    const drawCoverImage = (
      img: HTMLImageElement,
      w: number,
      h: number,
      scale: number,
      panX: number,
      panY: number,
      alpha: number
    ) => {
      if (!img.complete || img.naturalWidth === 0 || alpha <= 0.001) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let drawW = w;
      let drawH = h;
      if (canvasAspect > imgAspect) {
        drawW = w * scale;
        drawH = drawW / imgAspect;
      } else {
        drawH = h * scale;
        drawW = drawH * imgAspect;
      }
      const x = (w - drawW) * 0.5 + panX * w;
      const y = (h - drawH) * 0.5 + panY * h;
      ctx.drawImage(img, x, y, drawW, drawH);
      ctx.restore();
    };

    const SET_DURATION_MS = 7800;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    resize();
    window.addEventListener("resize", resize);

    const renderFrame = (now: number) => {
      if (cancelled) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#0B0B0D";
      ctx.fillRect(0, 0, w, h);

      const elapsed = now - reelStartRef.current;

      // Auto-dissolve smoothly from 7.8s Hollywood Set reel into Kinetic Clay/Glass Sculpture loop
      if (activeReelRef.current === "hollywood-set" && elapsed >= SET_DURATION_MS) {
        activeReelRef.current = "sculpture-motion";
        setActiveReel("sculpture-motion");
        reelStartRef.current = now;
      }

      if (activeReelRef.current === "hollywood-set") {
        const progress = Math.min(1, elapsed / SET_DURATION_MS);

        // Continuous dolly track + crossfade between wide crew shot & 35mm Filmo/actress plate
        const fadeToClose = Math.max(0, Math.min(1, (progress - 0.42) / 0.24));
        const wideScale = 1.05 + progress * 0.08;
        const widePanX = -0.02 + progress * 0.035;
        drawCoverImage(imgWide, w, h, wideScale, widePanX, -0.01, 1 - fadeToClose * 0.85);

        const closeScale = 1.08 + (progress - 0.4) * 0.07;
        const closePanX = 0.025 - (progress - 0.4) * 0.04;
        drawCoverImage(imgCamera, w, h, closeScale, closePanX, 0, fadeToClose);

        // Warm 35mm tungsten studio spotlight sweep across the floor
        const sweepX = w * (0.25 + 0.5 * Math.sin(progress * Math.PI * 1.4));
        const grad = ctx.createRadialGradient(
          sweepX,
          h * 0.38,
          w * 0.04,
          sweepX,
          h * 0.45,
          w * 0.55
        );
        grad.addColorStop(0, "rgba(232, 206, 158, 0.18)");
        grad.addColorStop(0.55, "rgba(212, 178, 120, 0.06)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Soft film-gate optical transition at the final 0.8s into sculpture
        if (progress > 0.86) {
          const blend = (progress - 0.86) / 0.14;
          drawCoverImage(imgSculpture, w, h, 1.04, 0, 0, blend);
        }
      } else {
        // Continuous kinetic breathing motion on the clean clay & frosted glass sculpture canvas
        const tSec = now * 0.00055;
        const kineticScale = 1.04 + Math.sin(tSec) * 0.028;
        const panX = Math.cos(tSec * 0.7) * 0.016;
        const panY = Math.sin(tSec * 0.9) * 0.012;
        drawCoverImage(imgSculpture, w, h, kineticScale, panX, panY, 1);

        // Moving subtle studio rim glow over clay curves and frosted glass
        const glowX = w * (0.5 + Math.cos(tSec * 0.85) * 0.24);
        const glowY = h * (0.42 + Math.sin(tSec * 0.65) * 0.14);
        const rimGrad = ctx.createRadialGradient(glowX, glowY, w * 0.02, glowX, glowY, w * 0.5);
        rimGrad.addColorStop(0, "rgba(255, 244, 224, 0.16)");
        rimGrad.addColorStop(0.6, "rgba(205, 185, 150, 0.05)");
        rimGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = rimGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // Volumetric drifting film dust motes + gentle dark edge vignette
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) p.y = 1.02;
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.radius * (w / 1100), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 240, 226, ${p.alpha})`;
        ctx.fill();
      });

      const vignette = ctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        w * 0.22,
        w * 0.5,
        h * 0.5,
        w * 0.75
      );
      vignette.addColorStop(0, "rgba(11, 11, 13, 0)");
      vignette.addColorStop(1, "rgba(11, 11, 13, 0.48)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="hero" className="relative bg-[#F6F5F1] text-[#111115]">
      {/* Immediate Studio Opening Cinema Stage — non-blocking, harmonious motion canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Identity & New Creative Statement */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#1E245E] font-medium">
                {t.hero.studioTagline}
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-editorial text-3xl sm:text-4xl tracking-[0.04em] text-[#111115]">
                  EN EDITIONS
                </span>
                <span className="font-editorial italic text-xl sm:text-2xl font-light text-[#111115]/70">
                  {t.hero.brandSignature}
                </span>
              </div>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl xl:text-[54px] leading-[0.98] font-medium tracking-[-0.01em] text-[#111115]">
              {t.hero.headline}
            </h1>

            <p className="text-sm sm:text-base text-[#111115]/75 leading-relaxed max-w-md">
              {t.hero.supporting}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#creative-world"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111115] text-[#F6F5F1] text-[11px] tracking-[0.22em] uppercase hover:bg-[#1E245E] transition-colors"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onOpenProjectStart}
                className="inline-flex items-center px-6 py-3.5 border border-[#111115]/25 text-[#111115] text-[11px] tracking-[0.22em] uppercase hover:border-[#1E245E] hover:text-[#1E245E] transition-colors cursor-pointer"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Live Motion Canvas Stage: ~7.8s 35mm Hollywood Film Set -> Kinetic Clay/Glass Sculpture */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D] shadow-2xl">
              <canvas
                ref={canvasRef}
                aria-label={`${t.cinemaStage.setReelLabel} — EN EDITIONS By Eda`}
                className="w-full h-full block"
              />
              <div className="pointer-events-none film-grain absolute inset-0 opacity-35" />

              {/* Accessible Sound & Reel Switcher Bar inside the cinema viewport */}
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchReel("hollywood-set")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[9px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      activeReel === "hollywood-set"
                        ? "bg-white text-[#111115] font-semibold"
                        : "bg-black/45 text-white/80 hover:text-white border border-white/20"
                    }`}
                  >
                    <Play className="w-2.5 h-2.5 fill-current" />
                    <span>{t.cinemaStage.setReelLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchReel("sculpture-motion")}
                    className={`px-3 py-1.5 text-[9px] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                      activeReel === "sculpture-motion"
                        ? "bg-white text-[#111115] font-semibold"
                        : "bg-black/45 text-white/80 hover:text-white border border-white/20"
                    }`}
                  >
                    {t.cinemaStage.sculptureReelLabel}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/55 hover:bg-black/80 text-white text-[9px] tracking-[0.2em] uppercase border border-white/25 transition-colors cursor-pointer"
                >
                  {soundOn ? (
                    <Volume2 className="w-3 h-3 text-[#EAE4D8]" />
                  ) : (
                    <VolumeX className="w-3 h-3 text-white/75" />
                  )}
                  <span>{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preserved Editorial Creative Manifesto Strip */}
      <div className="border-t border-b border-black/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#1E245E] font-medium">
                {t.manifesto.kicker}
              </p>
              <p className="text-xs text-[#111115]/60 leading-relaxed max-w-xs">
                {t.manifesto.photographyNote}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <p className="font-editorial text-2xl sm:text-3xl lg:text-[34px] leading-[1.24] text-[#111115]">
                {t.manifesto.statement}
              </p>

              {/* All 10 Capabilities cleanly spaced in editorial typography, ZERO dot bullets */}
              <div className="pt-6 border-t border-black/10 grid grid-cols-2 sm:grid-cols-5 gap-x-5 gap-y-3">
                {t.manifesto.disciplines.map((item, idx) => (
                  <p
                    key={item}
                    className="text-[11px] tracking-[0.14em] uppercase text-[#111115]/75 leading-snug"
                  >
                    <span className="font-mono-code text-[10px] text-[#1E245E] me-2">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
