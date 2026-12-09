import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  Maximize2,
  X,
  SkipBack,
  SkipForward,
  Layers,
  SplitSquareHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FRAME_BY_FRAME_SEQUENCE, STUDIO_ASSETS } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { SafeImage } from "./SafeImage";

const STAGE_IMAGES = [
  STUDIO_ASSETS.stopMotion.idea,
  STUDIO_ASSETS.stopMotion.setDesign,
  STUDIO_ASSETS.stopMotion.shooting,
  STUDIO_ASSETS.stopMotion.frameByFrame,
  STUDIO_ASSETS.stopMotion.finalFilm,
];

export function StopMotionLab({ t }: { t: StudioTranslations }) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlayingFrames, setIsPlayingFrames] = useState(false);
  const [fps, setFps] = useState<6 | 12>(6);
  const [onionSkin, setOnionSkin] = useState(true);
  const [compareSplit, setCompareSplit] = useState(52);
  const [showCompare, setShowCompare] = useState(false);
  const [filmPlaying, setFilmPlaying] = useState(true);
  const [filmFrame, setFilmFrame] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const stages = t.stopMotion.stages;
  const activeStage = stages[activeStageIdx];
  const currentFrame = FRAME_BY_FRAME_SEQUENCE[frameIndex];
  const previousFrame =
    FRAME_BY_FRAME_SEQUENCE[
      (frameIndex - 1 + FRAME_BY_FRAME_SEQUENCE.length) %
        FRAME_BY_FRAME_SEQUENCE.length
    ];

  useEffect(() => {
    if (!isPlayingFrames) return;
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FRAME_BY_FRAME_SEQUENCE.length);
    }, Math.round(1000 / fps));
    return () => clearInterval(interval);
  }, [isPlayingFrames, fps]);

  useEffect(() => {
    if (!filmPlaying && !fullscreenOpen) return;
    const interval = setInterval(() => {
      setFilmFrame((prev) => (prev + 1) % FRAME_BY_FRAME_SEQUENCE.length);
    }, 240);
    return () => clearInterval(interval);
  }, [filmPlaying, fullscreenOpen]);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreenOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreenOpen]);

  const activeFilmKey = FRAME_BY_FRAME_SEQUENCE[filmFrame];

  return (
    <section
      id="stop-motion"
      className="bg-[#111115] text-[#F6F5F1] border-t border-white/10 py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.24em] text-[#EAE6DC]/60 uppercase mb-3">
              {t.stopMotion.kicker}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight">
              {t.stopMotion.title}
            </h2>
          </div>
          <p className="text-sm text-[#EAE6DC]/70 max-w-md leading-relaxed">
            {t.stopMotion.subtitle}
          </p>
        </div>

        {/* IDEA -> SET -> SHOOT -> FRAME -> FINAL Selector */}
        <div
          role="tablist"
          aria-label={t.stopMotion.title}
          className="grid grid-cols-2 sm:grid-cols-5 border-b border-white/10"
        >
          {stages.map((stage, idx) => {
            const selected = idx === activeStageIdx;
            return (
              <button
                key={stage.index}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => {
                  setActiveStageIdx(idx);
                  if (idx !== 3) setIsPlayingFrames(false);
                }}
                className={`text-start px-4 py-5 border-e border-white/10 last:border-e-0 transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#F6F5F1] text-[#111115]"
                    : "bg-transparent text-[#F6F5F1]/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="font-mono-code text-xs block opacity-60">
                  {stage.index}
                </span>
                <span className="block mt-1 text-xs sm:text-sm tracking-[0.14em] font-semibold whitespace-nowrap">
                  {stage.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
            {activeStageIdx === 3 ? (
              <div className="bg-[#0B0B0D] flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#070709]">
                  {showCompare ? (
                    <div className="relative w-full h-full select-none">
                      <SafeImage
                        src={STUDIO_ASSETS.stopMotion.finalFilm}
                        alt={t.stopMotion.cleanPlate}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `inset(0 ${100 - compareSplit}% 0 0)` }}
                      >
                        <SafeImage
                          src={STUDIO_ASSETS.stopMotion.frameByFrame}
                          alt={t.stopMotion.rawRig}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute top-0 bottom-0 w-0.5 bg-[#F6F5F1]"
                        style={{ left: `${compareSplit}%` }}
                      />
                      <span className="absolute top-4 start-4 bg-[#0B0B0D]/80 text-[#F6F5F1] text-[11px] tracking-[0.14em] px-3 py-1.5">
                        {t.stopMotion.rawRig}
                      </span>
                      <span className="absolute top-4 end-4 bg-[#0B0B0D]/80 text-[#F6F5F1] text-[11px] tracking-[0.14em] px-3 py-1.5">
                        {t.stopMotion.cleanPlate}
                      </span>
                    </div>
                  ) : (
                    <div className="relative w-full h-full overflow-hidden">
                      {onionSkin && (
                        <img
                          src={previousFrame.image}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none transition-transform duration-150"
                          style={{
                            transform: `translate3d(${previousFrame.offsetX}px, ${previousFrame.offsetY}px, 0) rotate(${previousFrame.rotateDeg}deg) scale(${previousFrame.scale})`,
                          }}
                        />
                      )}
                      <img
                        src={currentFrame.image}
                        alt={currentFrame.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-150 will-change-transform"
                        style={{
                          transform: `translate3d(${currentFrame.offsetX}px, ${currentFrame.offsetY}px, 0) rotate(${currentFrame.rotateDeg}deg) scale(${currentFrame.scale})`,
                        }}
                      />
                      <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-2 bg-[#0B0B0D]/85 backdrop-blur-sm px-4 py-2.5">
                        <span className="text-xs text-[#F6F5F1]">
                          {currentFrame.caption}
                        </span>
                        <span className="font-mono-code text-xs text-[#8E86F5]">
                          {String(currentFrame.frameNumber).padStart(2, "0")}/12 ·{" "}
                          {currentFrame.timecode}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-5 space-y-4">
                  {showCompare ? (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs text-[#EAE6DC]/70">
                        <span>{t.stopMotion.beforeAfter}</span>
                        <span className="font-mono-code">{compareSplit}%</span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={95}
                        value={compareSplit}
                        onChange={(e) => setCompareSplit(Number(e.target.value))}
                        aria-label={t.stopMotion.beforeAfter}
                        className="w-full accent-[#8E86F5] cursor-pointer"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs text-[#EAE6DC]/70">
                        <span>{t.stopMotion.scrubberLabel}</span>
                        <span className="font-mono-code">
                          {String(frameIndex + 1).padStart(2, "0")} / 12
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={FRAME_BY_FRAME_SEQUENCE.length - 1}
                        value={frameIndex}
                        onChange={(e) => {
                          setIsPlayingFrames(false);
                          setFrameIndex(Number(e.target.value));
                        }}
                        aria-label={t.stopMotion.scrubberLabel}
                        className="w-full accent-[#8E86F5] cursor-pointer"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowCompare(false);
                          setIsPlayingFrames(false);
                          setFrameIndex(
                            (prev) =>
                              (prev - 1 + FRAME_BY_FRAME_SEQUENCE.length) %
                              FRAME_BY_FRAME_SEQUENCE.length
                          );
                        }}
                        aria-label={t.stopMotion.prevStage}
                        className="p-2.5 border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <SkipBack className="w-4 h-4 rtl:rotate-180" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowCompare(false);
                          setIsPlayingFrames((p) => !p);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F6F5F1] text-[#111115] text-xs font-semibold tracking-[0.12em] hover:bg-[#5B4AE3] hover:text-white transition-colors cursor-pointer"
                      >
                        {isPlayingFrames ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            <span>{t.stopMotion.pauseFrames}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            <span>{t.stopMotion.playFrames}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowCompare(false);
                          setIsPlayingFrames(false);
                          setFrameIndex(
                            (prev) => (prev + 1) % FRAME_BY_FRAME_SEQUENCE.length
                          );
                        }}
                        aria-label={t.stopMotion.nextStage}
                        className="p-2.5 border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <SkipForward className="w-4 h-4 rtl:rotate-180" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setFps((f) => (f === 6 ? 12 : 6))}
                        className="px-3 py-2 border border-white/15 text-xs font-mono-code hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        {fps} FPS
                      </button>
                      <button
                        type="button"
                        onClick={() => setOnionSkin((o) => !o)}
                        aria-label="Onion skin overlay"
                        className={`inline-flex items-center gap-1.5 px-3 py-2 border text-xs transition-colors cursor-pointer ${
                          onionSkin && !showCompare
                            ? "border-[#8E86F5] text-[#F6F5F1] bg-[#5B4AE3]/20"
                            : "border-white/15 text-white/70 hover:bg-white/10"
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlayingFrames(false);
                          setShowCompare((c) => !c);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 border text-xs transition-colors cursor-pointer ${
                          showCompare
                            ? "border-[#8E86F5] text-[#F6F5F1] bg-[#5B4AE3]/20"
                            : "border-white/15 text-white/70 hover:bg-white/10"
                        }`}
                      >
                        <SplitSquareHorizontal className="w-3.5 h-3.5" />
                        <span>{t.stopMotion.beforeAfter}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeStageIdx === 4 ? (
              <div className="bg-[#0B0B0D] flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={activeFilmKey.image}
                    alt={activeFilmKey.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-200"
                    style={{
                      transform: `translate3d(${activeFilmKey.offsetX * 0.6}px, ${activeFilmKey.offsetY * 0.6}px, 0) scale(${activeFilmKey.scale})`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none"
                  />
                  <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setFilmPlaying((p) => !p)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F6F5F1] text-[#111115] text-xs font-semibold tracking-[0.14em] hover:bg-[#5B4AE3] hover:text-white transition-colors cursor-pointer"
                      >
                        {filmPlaying ? (
                          <>
                            <Pause className="w-3.5 h-3.5" />
                            <span>{t.stopMotion.pauseFrames}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            <span>{t.stopMotion.playFrames}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFullscreenOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-black/80 text-white border border-white/25 text-xs tracking-[0.14em] hover:bg-white hover:text-black transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{t.stopMotion.fullscreen}</span>
                      </button>
                    </div>
                    <span className="font-mono-code text-xs bg-black/75 px-3 py-1.5">
                      {activeFilmKey.timecode}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.index}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#0B0B0D] overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={STAGE_IMAGES[activeStageIdx]}
                      alt={activeStage.subtitle}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 inset-x-5 flex items-center justify-between text-xs text-white/85">
                      <span>{activeStage.subtitle}</span>
                      <span className="font-mono-code">{activeStage.index}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Open Editorial Notes Column — Zero Bullets */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-s border-white/10 pt-6 lg:pt-0 lg:ps-8">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <span className="font-mono-code text-sm text-[#8E86F5]">
                  {activeStage.index} / 05
                </span>
                <span className="text-xs tracking-[0.16em] text-white/50">
                  {activeStage.shortLabel}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl mt-6 font-normal">
                {activeStage.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.12em] uppercase text-[#EAE6DC]/60">
                {activeStage.subtitle}
              </p>
              <p className="mt-5 text-sm text-[#EAE6DC]/80 leading-relaxed">
                {activeStage.description}
              </p>

              <div className="mt-7 border-t border-white/10 divide-y divide-white/10 text-sm text-[#EAE6DC]/85">
                {activeStage.notes.map((note) => (
                  <p key={note} className="py-2.5">
                    {note}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx(
                    (prev) => (prev - 1 + stages.length) % stages.length
                  )
                }
                className="px-4 py-2.5 border border-white/20 text-xs tracking-[0.14em] hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                {t.stopMotion.prevStage}
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStageIdx((prev) => (prev + 1) % stages.length)
                }
                className="px-5 py-2.5 bg-[#F6F5F1] text-[#111115] text-xs font-semibold tracking-[0.14em] hover:bg-[#5B4AE3] hover:text-white transition-colors cursor-pointer"
              >
                {t.stopMotion.nextStage}
              </button>
            </div>
          </div>
        </div>
      </div>

      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.stopMotion.title}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between text-white">
            <span className="font-editorial text-2xl italic">
              EN EDITIONS — {t.stopMotion.title}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenOpen(false)}
              aria-label="Close fullscreen"
              className="p-2.5 border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative max-w-6xl w-full mx-auto aspect-video overflow-hidden bg-black my-auto">
            <img
              src={activeFilmKey.image}
              alt={activeFilmKey.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{
                transform: `translate3d(${activeFilmKey.offsetX * 0.6}px, ${activeFilmKey.offsetY * 0.6}px, 0) scale(${activeFilmKey.scale})`,
              }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-white/75 max-w-6xl w-full mx-auto pt-4">
            <span className="font-mono-code">{activeFilmKey.timecode}</span>
            <button
              type="button"
              onClick={() => setFilmPlaying((p) => !p)}
              className="px-4 py-2 border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              {filmPlaying ? t.stopMotion.pauseFrames : t.stopMotion.playFrames}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
