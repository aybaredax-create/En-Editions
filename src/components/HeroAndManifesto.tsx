import { motion } from "motion/react";
import type { StudioTranslations } from "../i18n";
import { BrandWordmark } from "./BrandMarks";
import { Sculpture3DHero } from "./Sculpture3DHero";
import { HeroSnowfall } from "./HeroSnowfall";

interface HeroAndManifestoProps {
  t: StudioTranslations;
}

export function HeroAndManifesto({ t }: HeroAndManifestoProps) {
  return (
    <section id="hero" className="bg-[#161621] text-[#F2EFE9]">
      {/* Opening Hero Stage — Unified Deep Midnight-Navy/Plum #161621 backdrop with isolated Frosted Glass Sculpture */}
      <div className="relative min-h-[78vh] sm:min-h-[86vh] w-full overflow-hidden flex items-center justify-center bg-[#161621]">
        {/* Isolated Interactive Frosted Glass Sculpture */}
        <div className="absolute inset-0 z-0">
          <Sculpture3DHero />
        </div>

        {/* Hero-Only Delicate Snowfall Effect (independent of audio & sculpture) */}
        <HeroSnowfall />

        {/* Soft optical vignette keeping frosted glass & central typography crisp without washing out details */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-15"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(22, 22, 33, 0.08) 0%, rgba(30, 24, 46, 0.34) 58%, rgba(22, 22, 33, 0.88) 100%)",
          }}
        />

        {/* Centered Editorial Typography Overlay — pointer-events-none so dragging sculpture works seamlessly */}
        <div className="pointer-events-none relative z-20 max-w-4xl mx-auto px-6 sm:px-10 py-20 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6"
          >
            <BrandWordmark
              tone="light"
              className="h-7 sm:h-9 w-auto mx-auto"
              alt="EN EDITIONS"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-editorial text-4xl sm:text-6xl lg:text-[74px] leading-[1.04] font-normal tracking-[-0.01em] text-[#FAF6EE] [text-wrap:balance] drop-shadow-[0_4px_24px_rgba(10,10,20,0.65)]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#F2EFE9]/92 font-normal drop-shadow-[0_2px_12px_rgba(10,10,20,0.65)]"
          >
            {t.hero.servicesLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-10 text-[10px] tracking-[0.22em] uppercase text-[#F2EFE9]/55"
          >
            {t.hero.sculptureHint}
          </motion.p>
        </div>
      </div>

      {/* MANİFESTO — Preserved editorial statement in secondary midnight dark tone (#1D1C2A) */}
      <div
        id="manifesto"
        className="border-t border-white/10 bg-[#1D1C2A] text-[#F2EFE9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start"
          >
            <div className="lg:col-span-4">
              <h2 className="text-[11px] tracking-[0.34em] uppercase text-[#B81D2B] font-semibold">
                {t.manifesto.kicker}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="font-editorial text-2xl sm:text-4xl leading-[1.24] text-[#FAF6EE]">
                {t.manifesto.lead}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#E3DFEC]/80 max-w-2xl">
                {t.manifesto.body}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
