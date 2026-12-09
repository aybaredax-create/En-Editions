import { motion } from "motion/react";
import type { StudioTranslations } from "../i18n";
import { BrandWordmark } from "./BrandMarks";
import { Sculpture3DHero } from "./Sculpture3DHero";

interface HeroAndManifestoProps {
  t: StudioTranslations;
}

export function HeroAndManifesto({ t }: HeroAndManifestoProps) {
  return (
    <section id="hero" className="bg-[#141519] text-[#F2EFE9]">
      {/* Full-bleed dark smoked Hero featuring interactive 360° matte clay & frosted glass sculpture */}
      <div className="relative min-h-[76vh] sm:min-h-[82vh] w-full overflow-hidden flex items-center justify-center">
        {/* Three.js Interactive 360° Sculpture Layer */}
        <div className="absolute inset-0 z-0">
          <Sculpture3DHero />
        </div>

        {/* Soft atmospheric dark-smoked veil preserving headline legibility without hiding the sculpture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(20, 21, 25, 0.24) 0%, rgba(20, 21, 25, 0.56) 58%, rgba(16, 17, 21, 0.88) 100%)",
          }}
        />

        {/* Centered Editorial Typography Overlay — pointer-events-none so user can rotate sculpture behind text */}
        <div className="pointer-events-none relative z-20 max-w-4xl mx-auto px-6 sm:px-10 py-20 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7"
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
            className="font-editorial text-4xl sm:text-6xl lg:text-[72px] leading-[1.04] font-normal tracking-[-0.01em] text-[#F2EFE9]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-[11px] sm:text-xs tracking-[0.22em] text-[#D4CFC6]/85 font-normal"
          >
            {t.hero.servicesLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-10 text-[10px] tracking-[0.22em] uppercase text-[#F2EFE9]/40"
          >
            {t.hero.sculptureHint}
          </motion.p>
        </div>
      </div>

      {/* MANİFESTO — Crisp obsidian & warm alabaster editorial statement */}
      <div
        id="manifesto"
        className="border-t border-white/10 bg-[#101115] text-[#F2EFE9]"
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
              <p className="font-editorial text-2xl sm:text-4xl leading-[1.24] text-[#F2EFE9]">
                {t.manifesto.lead}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#D4CFC6]/75 max-w-2xl">
                {t.manifesto.body}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
