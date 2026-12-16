import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { SafeImage } from "./SafeImage";

interface WorkshopResearchSectionProps {
  t: StudioTranslations;
  onInquire: (summary: string) => void;
}

export function WorkshopResearchSection({
  t,
  onInquire,
}: WorkshopResearchSectionProps) {
  const { workshopResearch } = t;

  return (
    <section
      id="workshop-research"
      className="bg-[#161621] text-[#FAF6EE] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        {/* Top Editorial Thesis Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid lg:grid-cols-12 gap-8 lg:gap-14 pb-12 border-b border-white/12 items-start"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#B81D2B] font-semibold">
              {workshopResearch.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-normal text-[#FAF6EE]">
              {workshopResearch.title}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="font-editorial text-2xl sm:text-3xl leading-[1.28] text-[#FAF6EE]/95 [text-wrap:pretty]">
              {workshopResearch.lead}
            </p>
            <p className="text-sm sm:text-base leading-[1.78] text-[#D4CFC6]/82 max-w-2xl">
              {workshopResearch.body}
            </p>
          </div>
        </motion.div>

        {/* Laboratory Pillars (4 Numbered Columns) + Visual Study Plates */}
        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
            {workshopResearch.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#161621] p-6 sm:p-7 flex flex-col justify-between gap-4 hover:bg-[#1A1927] transition-colors"
              >
                <div className="space-y-2.5">
                  <span className="font-mono-code text-[11px] tracking-[0.2em] text-[#B81D2B]">
                    {pillar.index}
                  </span>
                  <h3 className="font-editorial text-2xl leading-tight text-[#FAF6EE]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] leading-[1.7] text-[#D4CFC6]/78">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden bg-[#10101A] border border-white/12">
                <SafeImage
                  src={STUDIO_ASSETS.workshopResearch.experimentalSet}
                  alt={workshopResearch.pillars[0]?.title || workshopResearch.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden bg-[#10101A] border border-white/12 mt-6 sm:mt-8">
                <SafeImage
                  src={STUDIO_ASSETS.workshopResearch.surrealTabletop}
                  alt={workshopResearch.pillars[1]?.title || workshopResearch.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onInquire(workshopResearch.title)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FAF6EE] text-[#10101A] text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-semibold hover:bg-[#B81D2B] hover:text-white transition-colors cursor-pointer"
              >
                <span>{workshopResearch.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </button>

              <a
                href={buildWhatsAppUrl(workshopResearch.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-white/20 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#FAF6EE]/85 hover:border-[#C4B3D6] hover:text-white transition-colors"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
