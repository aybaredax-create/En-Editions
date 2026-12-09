import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { STUDIO_ASSETS } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface HeroAndManifestoProps {
  t: StudioTranslations;
  onOpenProjectStart: () => void;
}

export function HeroAndManifesto({
  t,
  onOpenProjectStart,
}: HeroAndManifestoProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx * 14, y: ny * 10 });
  };

  return (
    <>
      {/* SECTION 02: MAIN HERO */}
      <section
        id="home"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setPointer({ x: 0, y: 0 })}
        className="relative min-h-[calc(100vh-4rem)] bg-[#0B0B0D] text-[#F6F5F1] overflow-hidden flex items-end"
      >
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate3d(${-pointer.x * 0.6}px, ${-pointer.y * 0.6}px, 0) scale(1.04)`,
          }}
        >
          <SafeImage
            src={STUDIO_ASSETS.heroSculpture}
            alt="Surreal floating travertine and frosted glass sculpture inside EN EDITIONS studio"
            className="w-full h-full object-cover object-center opacity-85"
            fallbackTitle="EN EDITIONS BY EDA"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/55 to-[#0B0B0D]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 film-grain opacity-20 pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-12 pb-14 lg:pb-20 pt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.26em] text-[#EAE6DC]/80 mb-5 uppercase"
            >
              {t.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-4xl sm:text-6xl lg:text-[5.25rem] leading-[0.98] tracking-[-0.015em] font-normal text-balance"
            >
              {t.hero.headline}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-6"
          >
            <p className="text-sm sm:text-base text-[#EAE6DC]/80 leading-relaxed">
              {t.hero.supporting}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#photography"
                onClick={() =>
                  trackEvent("project_cta_click", { location: "hero_primary" })
                }
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F6F5F1] text-[#0B0B0D] text-xs tracking-[0.16em] font-semibold hover:bg-[#5B4AE3] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowDown
                  className="w-4 h-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => {
                  trackEvent("project_cta_click", { location: "hero_secondary" });
                  onOpenProjectStart();
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/30 text-[#F6F5F1] text-xs tracking-[0.16em] font-semibold hover:bg-white hover:text-[#0B0B0D] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 03: CREATIVE MANIFESTO */}
      <section className="bg-[#F6F5F1] text-[#111115] py-20 lg:py-28 border-t border-[#111115]/10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-3">
            <p className="text-xs tracking-[0.24em] text-[#6E6A63] uppercase">
              {t.manifesto.kicker}
            </p>
          </div>
          <div className="lg:col-span-9 space-y-10">
            <p className="font-editorial text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.22] font-normal tracking-tight text-balance">
              {t.manifesto.statement}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#111115]/15 text-xs tracking-[0.14em] uppercase text-[#57534C]">
              {t.manifesto.pillars.map((pillar, idx) => (
                <div key={pillar} className="flex items-baseline gap-3">
                  <span className="font-mono-code text-[#5B4AE3]">
                    0{idx + 1}
                  </span>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
