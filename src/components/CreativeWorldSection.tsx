import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_ASSETS, buildWhatsAppUrl } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

// Visual frames mapped cleanly to Creative World disciplines (no oversized white-box monogram)
const SERVICE_IMAGES: string[] = [
  STUDIO_ASSETS.editorial.coutureTableau, // 01 Creative Direction
  STUDIO_ASSETS.aiModels.emeraldWindowPortrait, // 02 AI Fashion & Model Photography
  STUDIO_ASSETS.editorial.ceramicsTravertine, // 03 Professional Photography
  STUDIO_ASSETS.aiModels.crimsonWideBeauty, // 04 Art Direction
  STUDIO_ASSETS.aiModels.monochromeBoucleEditorial, // 05 Brand Identity
  STUDIO_ASSETS.phones.marlonKurucesme, // 06 Social Media Design
  STUDIO_ASSETS.stopMotion.shooting, // 07 Campaign Production
  STUDIO_ASSETS.editorial.knitSkiers, // 08 Stop Motion
  STUDIO_ASSETS.editorial.seasidePerfume, // 09 2D / 3D Animation & CGI
  STUDIO_ASSETS.heroSculpture, // 10 Web Design & Digital
];

export function CreativeWorldSection({ t }: { t: StudioTranslations }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const services = t.creativeWorld.services;
  const activeService = services[activeIndex] || services[0];
  const activeImage = SERVICE_IMAGES[activeIndex] || STUDIO_ASSETS.heroSculpture;
  const totalCount = String(services.length).padStart(2, "0");

  return (
    <section
      id="creative-world"
      className="bg-[#111115] text-[#F6F5F1] py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14 border-b border-white/10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <p className="text-xs tracking-[0.24em] text-[#EAE6DC]/60 uppercase">
                {t.creativeWorld.kicker}
              </p>
              {/* Subtle, compact official monogram signature without oversized white block */}
              <img
                src={STUDIO_ASSETS.logoMonogramSource}
                alt="EN emblem"
                referrerPolicy="no-referrer"
                className="w-5 h-5 object-cover rounded-xs opacity-65 grayscale invert contrast-125 mix-blend-screen"
              />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight">
              {t.creativeWorld.title}
            </h2>
          </div>
          <p className="text-sm text-[#EAE6DC]/75 max-w-md leading-relaxed">
            {t.creativeWorld.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
          {/* Open Borderless Visual Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#18181D]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.index}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <SafeImage
                    src={activeImage}
                    alt={activeService.title}
                    className={`w-full h-full ${
                      activeImage === STUDIO_ASSETS.editorial.knitSkiers
                        ? "object-contain bg-[#F1EDE4]"
                        : "object-cover object-center"
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-5 flex items-end justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono-code text-xs text-[#8E86F5]">
                  {activeService.index} / {totalCount}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl mt-1 text-[#F6F5F1]">
                  {activeService.title}
                </h3>
                <p className="text-xs text-[#EAE6DC]/70 mt-1.5 leading-relaxed">
                  {activeService.deliverables}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hello EN EDITIONS, I would like to discuss ${activeService.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source: "creative_world",
                    service: activeService.title,
                  })
                }
                aria-label={t.creativeWorld.inquireService}
                className="shrink-0 p-3 bg-[#F6F5F1] text-[#111115] hover:bg-[#5B4AE3] hover:text-white transition-colors"
              >
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
            </div>
          </div>

          {/* Open Hairline Disciplines Index (Zero Dot Bullets) */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.index}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-start py-5 px-4 sm:px-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? "bg-[#F6F5F1] text-[#111115]"
                      : "hover:bg-white/5 text-[#F6F5F1]"
                  }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono-code text-xs shrink-0 ${
                        isActive ? "text-[#5B4AE3]" : "text-white/45"
                      }`}
                    >
                      {service.index}
                    </span>
                    <div>
                      <span className="text-base sm:text-lg tracking-[0.06em] font-medium block">
                        {service.title}
                      </span>
                      <span
                        className={`text-xs sm:text-sm block mt-1 ${
                          isActive ? "text-[#4E4A43]" : "text-[#EAE6DC]/65"
                        }`}
                      >
                        {service.summary}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[11px] tracking-[0.14em] uppercase shrink-0 hidden md:inline ${
                      isActive ? "text-[#111115]" : "text-white/50"
                    }`}
                  >
                    {t.creativeWorld.inspectCta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
