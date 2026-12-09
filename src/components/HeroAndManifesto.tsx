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
    <section id="hero" className="bg-[#1E0C2A] text-[#FAF6EE]">
      {/* Opening Hero Stage — Deep dark plum ground, interactive 3D pink pearl ring, hero-only snowfall */}
      <div className="relative min-h-[78vh] sm:min-h-[84vh] w-full overflow-hidden flex items-center justify-center">
        {/* Three.js Interactive 360° Surrealist Pink Pearl Ring */}
        <div className="absolute inset-0 z-0">
          <Sculpture3DHero />
        </div>

        {/* Hero-Only Delicate Snowfall Effect (strictly contained in Hero, never full-site) */}
        <HeroSnowfall />

        {/* Atmospheric deep dark plum radial veil keeping ring luminous & typography high-contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-15"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(30, 12, 42, 0.16) 0%, rgba(28, 11, 40, 0.48) 56%, rgba(20, 7, 30, 0.84) 100%)",
          }}
        />

        {/* Centered Editorial Typography Overlay — pointer-events-none so 3D ring rotates seamlessly */}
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
            className="font-editorial text-4xl sm:text-6xl lg:text-[74px] leading-[1.04] font-normal tracking-[-0.01em] text-[#FAF6EE]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#EBDFEA]/90 font-normal"
          >
            {t.hero.servicesLine}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-10 text-[10px] tracking-[0.22em] uppercase text-[#FAF6EE]/45"
          >
            {t.hero.sculptureHint}
          </motion.p>
        </div>
      </div>

      {/* MANİFESTO — Preserved high-contrast editorial statement set in rich dark aubergine */}
      <div
        id="manifesto"
        className="border-t border-white/10 bg-[#160821] text-[#FAF6EE]"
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
              <p className="text-sm sm:text-base leading-relaxed text-[#E3D8E6]/75 max-w-2xl">
                {t.manifesto.body}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
