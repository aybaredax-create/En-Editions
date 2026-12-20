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
      {/* Opening Hero Stage — Preserved Deep Midnight-Navy Atmospheric Sculpture Backdrop */}
      <div className="relative min-h-[74vh] sm:min-h-[84vh] lg:min-h-[88vh] w-full overflow-hidden flex items-center justify-center bg-[#12121D]">
        {/* Atmospheric Frosted Glass Sculpture Backdrop */}
        <div className="absolute inset-0 z-0">
          <Sculpture3DHero />
        </div>

        {/* Hero-Only Delicate Snowfall Effect (independent of audio & sculpture) */}
        <HeroSnowfall />

        {/* Minimal readability scrim keeping the genuine textured atmosphere intact */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-15"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(12, 12, 22, 0.22) 0%, rgba(16, 16, 28, 0.34) 68%, rgba(14, 14, 24, 0.56) 100%)",
          }}
        />

        {/* Centered Editorial Typography Overlay — Crisp and Prominent Above the Sculpture */}
        <div className="pointer-events-none relative z-20 max-w-5xl mx-auto px-5 sm:px-10 py-16 sm:py-24 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 sm:mb-7"
          >
            <BrandWordmark
              tone="light"
              className="h-8 sm:h-10 lg:h-12 w-auto mx-auto drop-shadow-[0_2px_16px_rgba(8,8,16,0.7)]"
              alt="EN EDITIONS"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-editorial text-4xl sm:text-6xl lg:text-[78px] leading-[1.03] font-normal tracking-[-0.015em] text-[#FFFFFF] [text-wrap:balance] drop-shadow-[0_6px_32px_rgba(6,6,14,0.85)]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FAF6EE]/95 font-normal drop-shadow-[0_3px_18px_rgba(6,6,14,0.85)]"
          >
            {t.hero.servicesLine}
          </motion.p>
        </div>
      </div>

      {/* MANİFESTO — Multidisciplinary Thought, Strategic Art Direction & Research Positioning */}
      <div
        id="manifesto"
        className="border-t border-white/10 bg-[#1D1C2A] text-[#F2EFE9]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start"
          >
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-[11px] tracking-[0.34em] uppercase text-[#B81D2B] font-semibold">
                {t.manifesto.kicker}
              </h2>
              <p className="text-xs tracking-[0.18em] uppercase text-[#C4B3D6]/65 font-normal">
                {t.hero.studioTagline}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-9">
              <p className="font-editorial text-2xl sm:text-4xl leading-[1.22] text-[#FAF6EE] [text-wrap:pretty] max-w-2xl">
                {t.manifesto.lead}
              </p>

              <div className="grid sm:grid-cols-1 gap-5 border-t border-white/10 pt-8">
                {t.manifesto.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base leading-[1.8] text-[#E3DFEC]/82 max-w-2xl"
                  >
                    {para}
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
