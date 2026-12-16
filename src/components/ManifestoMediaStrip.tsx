import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { MANIFESTO_MEDIA_ASSETS } from "../data/studioData";
import type { Locale, StudioTranslations } from "../i18n";
import { trackEvent } from "../utils/analytics";
import { SafeImage } from "./SafeImage";

interface ManifestoMediaStripProps {
  t: StudioTranslations;
  locale: Locale;
  onPauseAmbientSound?: () => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function ManifestoMediaStrip({
  t,
  locale,
  onPauseAmbientSound,
}: ManifestoMediaStripProps) {
  const [selectedCatLang, setSelectedCatLang] = useState<"tr" | "en">(
    locale === "tr" ? "tr" : "en"
  );

  useEffect(() => {
    setSelectedCatLang(locale === "tr" ? "tr" : "en");
  }, [locale]);

  const catalogueAsset =
    selectedCatLang === "tr"
      ? MANIFESTO_MEDIA_ASSETS.catalogue.tr
      : MANIFESTO_MEDIA_ASSETS.catalogue.en;

  const [mediaAvailable, setMediaAvailable] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [pdfTotalPages, setPdfTotalPages] = useState(0);
  const [pdfRenderedCount, setPdfRenderedCount] = useState(0);
  const [pdfError, setPdfError] = useState(false);
  const pdfScrollRef = useRef<HTMLDivElement | null>(null);

  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [catRes, vidRes] = await Promise.all([
          fetch(catalogueAsset.coverUrl, { method: "HEAD" }),
          fetch(MANIFESTO_MEDIA_ASSETS.showreel.coverUrl, { method: "HEAD" }),
        ]);
        const catIsImg =
          catRes.ok &&
          (catRes.headers.get("content-type") || "").startsWith("image/");
        const vidIsImg =
          vidRes.ok &&
          (vidRes.headers.get("content-type") || "").startsWith("image/");
        if (!cancelled) {
          setMediaAvailable(catIsImg && vidIsImg);
        }
      } catch {
        if (!cancelled) setMediaAvailable(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [catalogueAsset.coverUrl]);

  // Close either modal on Escape
  useEffect(() => {
    if (!pdfModalOpen && !videoModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPdfModalOpen(false);
        setVideoModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pdfModalOpen, videoModalOpen]);

  // Load & render real uploaded PDF pages onto crisp canvases inside modal
  useEffect(() => {
    if (!pdfModalOpen) return;
    let cancelled = false;
    const container = pdfScrollRef.current;
    if (!container) return;

    container.innerHTML = "";
    setPdfTotalPages(0);
    setPdfRenderedCount(0);
    setPdfError(false);

    (async () => {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

        const loadingTask = pdfjsLib.getDocument({
          url: catalogueAsset.pdfUrl,
        });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        setPdfTotalPages(pdfDoc.numPages);

        for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
          if (cancelled) return;
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const targetWidth = Math.min(
            720,
            Math.max(320, (container.clientWidth || 640) - 32)
          );
          const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
          const scale = (targetWidth / baseViewport.width) * pixelRatio;
          const viewport = page.getViewport({ scale });

          const pageWrap = document.createElement("div");
          pageWrap.className =
            "w-full max-w-[540px] mx-auto bg-[#FAF6EE] border border-white/15 shadow-[0_14px_38px_rgba(0,0,0,0.45)] overflow-hidden";

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.className = "w-full h-auto block";

          const ctx = canvas.getContext("2d");
          if (ctx) {
            await page.render({ canvasContext: ctx, viewport, canvas }).promise;
          }

          if (cancelled) return;
          pageWrap.appendChild(canvas);
          container.appendChild(pageWrap);
          setPdfRenderedCount(pageNum);
        }
      } catch {
        if (!cancelled) setPdfError(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [pdfModalOpen, catalogueAsset.pdfUrl]);

  // Reset showreel playback cleanly when modal closes
  useEffect(() => {
    const video = videoRef.current;
    if (!videoModalOpen && video) {
      video.pause();
      video.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [videoModalOpen]);

  // Sync fullscreen change state
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  if (!mediaAvailable) {
    return null;
  }

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      onPauseAmbientSound?.();
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      video.volume = 0.85;
      setVolume(0.85);
    }
  };

  const handleVolumeChange = (val: number) => {
    const video = videoRef.current;
    setVolume(val);
    if (!video) return;
    video.volume = val;
    const shouldMute = val === 0;
    video.muted = shouldMute;
    setIsMuted(shouldMute);
  };

  const handleSeek = (val: number) => {
    const video = videoRef.current;
    setCurrentTime(val);
    if (video) {
      video.currentTime = val;
    }
  };

  const toggleFullscreen = async () => {
    const container = videoContainerRef.current;
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!container) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch {
      // Fallback safely ignored
    }
  };

  return (
    <>
      <section
        id="editions-showcase"
        className="bg-[#161621] text-[#FAF6EE] border-t border-white/10 py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4 mb-10 sm:mb-12">
            <p className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#C4B3D6]/85 font-semibold">
              {t.manifestoMedia.sectionKicker}
            </p>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#D4CFC6]/55 hidden sm:inline">
              2026
            </span>
          </div>

          {/* Two equal-sized, minimal, generous editorial cards side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-4xl mx-auto">
            {/* Left Card: Original 2026 Catalogue PDF with authentic TR/EN edition switcher */}
            <div className="group flex flex-col w-full bg-[#141320] border border-white/14 hover:border-[#C4B3D6]/60 transition-colors duration-300">
              <button
                type="button"
                onClick={() => {
                  setPdfModalOpen(true);
                  trackEvent("catalogue_open", {
                    locale,
                    edition: selectedCatLang,
                  });
                }}
                aria-label={t.manifestoMedia.openCatalogueAria}
                className="relative w-full aspect-[9/16] overflow-hidden bg-[#F5F1E8] cursor-pointer text-start focus-visible:outline-2 focus-visible:outline-[#B81D2B]"
              >
                <SafeImage
                  src={catalogueAsset.coverUrl}
                  alt={t.manifestoMedia.catalogueLabel}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>

              <div className="w-full h-px bg-white/12" />

              <div className="w-full px-4 sm:px-5 py-3.5 bg-[#12111C] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPdfModalOpen(true);
                    trackEvent("catalogue_open", {
                      locale,
                      edition: selectedCatLang,
                    });
                  }}
                  className="flex items-center gap-2 text-start cursor-pointer min-w-0"
                >
                  <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase font-medium text-[#FAF6EE] group-hover:text-white transition-colors truncate">
                    {t.manifestoMedia.catalogueLabel}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#C4B3D6]/80 group-hover:text-white transition-colors rtl:-scale-x-100" />
                </button>

                {/* Crisp TR / EN edition selector without clutter */}
                <div
                  className="inline-flex items-center border border-white/15 shrink-0"
                  role="group"
                  aria-label="Catalogue edition language"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCatLang("tr");
                    }}
                    className={`px-2 py-1 text-[9px] tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer ${
                      selectedCatLang === "tr"
                        ? "bg-[#FAF6EE] text-[#10101A]"
                        : "text-[#D4CFC6]/70 hover:text-white"
                    }`}
                  >
                    TR
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCatLang("en");
                    }}
                    className={`px-2 py-1 text-[9px] tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer border-s border-white/15 ${
                      selectedCatLang === "en"
                        ? "bg-[#FAF6EE] text-[#10101A]"
                        : "text-[#D4CFC6]/70 hover:text-white"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>

            {/* Right Card: Original 2026 Showreel MP4 */}
            <button
              type="button"
              onClick={() => {
                setVideoModalOpen(true);
                trackEvent("showreel_open", { locale });
              }}
              aria-label={t.manifestoMedia.openShowreelAria}
              className="group flex flex-col w-full bg-[#141320] border border-white/14 hover:border-[#C4B3D6]/60 transition-colors duration-300 text-start cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B81D2B]"
            >
              <div className="relative w-full aspect-[9/16] overflow-hidden bg-[#12121D]">
                <SafeImage
                  src={MANIFESTO_MEDIA_ASSETS.showreel.coverUrl}
                  alt={t.manifestoMedia.showreelLabel}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#10101A]/45 via-transparent to-transparent flex items-center justify-center"
                >
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#10101A]/75 border border-white/30 backdrop-blur-sm flex items-center justify-center text-[#FAF6EE] group-hover:bg-[#B81D2B] group-hover:border-[#B81D2B] transition-colors duration-300 shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
                    <Play className="w-5 h-5 fill-current ms-0.5" />
                  </span>
                </div>
              </div>

              <div className="w-full h-px bg-white/12" />

              <div className="w-full px-4 sm:px-5 py-3.5 bg-[#12111C] flex items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs tracking-[0.22em] uppercase font-medium text-[#FAF6EE] group-hover:text-white transition-colors truncate">
                  {t.manifestoMedia.showreelLabel}
                </span>
                <Play className="w-3.5 h-3.5 shrink-0 text-[#C4B3D6]/80 group-hover:text-white transition-colors" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Catalogue PDF Modal Viewer */}
      {pdfModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.manifestoMedia.catalogueLabel}
          onClick={() => setPdfModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[88vh] bg-[#161621] text-[#FAF6EE] border border-white/15 flex flex-col overflow-hidden"
          >
            {/* Header Bar with interactive TR / EN edition switcher */}
            <div className="px-4 sm:px-6 py-3.5 border-b border-white/12 bg-[#10101A] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xs sm:text-sm tracking-[0.24em] uppercase font-semibold text-[#FAF6EE]">
                  {t.manifestoMedia.catalogueLabel}
                </h3>

                <div
                  className="inline-flex items-center border border-white/20"
                  role="group"
                  aria-label="Switch PDF edition"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCatLang("tr")}
                    className={`px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase font-medium transition-colors cursor-pointer ${
                      selectedCatLang === "tr"
                        ? "bg-[#FAF6EE] text-[#10101A]"
                        : "text-[#D4CFC6]/75 hover:text-white"
                    }`}
                  >
                    {t.manifestoMedia.trEdition}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCatLang("en")}
                    className={`px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase font-medium transition-colors cursor-pointer border-s border-white/20 ${
                      selectedCatLang === "en"
                        ? "bg-[#FAF6EE] text-[#10101A]"
                        : "text-[#D4CFC6]/75 hover:text-white"
                    }`}
                  >
                    {t.manifestoMedia.enEdition}
                  </button>
                </div>

                {pdfTotalPages > 0 && (
                  <span className="text-[11px] text-[#C4B3D6]/85 tracking-wider">
                    {t.manifestoMedia.pageLabel} {pdfRenderedCount} / {pdfTotalPages}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href={catalogueAsset.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#FAF6EE]/90 hover:border-[#C4B3D6] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t.manifestoMedia.openNewTab}</span>
                </a>

                <a
                  href={catalogueAsset.pdfUrl}
                  download={catalogueAsset.downloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF6EE] text-[#10101A] text-[10px] sm:text-[11px] tracking-[0.14em] uppercase font-semibold hover:bg-[#B81D2B] hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.manifestoMedia.downloadPdf}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setPdfModalOpen(false)}
                  aria-label={t.manifestoMedia.close}
                  className="p-1.5 text-[#FAF6EE]/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Authentic PDF Pages */}
            <div className="relative flex-1 overflow-y-auto bg-[#12121D] p-4 sm:p-6">
              {pdfTotalPages === 0 && !pdfError && (
                <div className="h-full flex flex-col items-center justify-center gap-3 text-center">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#D4CFC6]/75">
                    {t.manifestoMedia.loadingPdf}
                  </p>
                </div>
              )}

              {pdfError && (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center px-4">
                  <p className="text-sm text-[#D4CFC6]/85 max-w-md leading-relaxed">
                    {t.manifestoMedia.pdfFallbackNote}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={catalogueAsset.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 text-xs tracking-[0.14em] uppercase hover:border-[#C4B3D6]"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{t.manifestoMedia.openNewTab}</span>
                    </a>
                    <a
                      href={catalogueAsset.pdfUrl}
                      download={catalogueAsset.downloadName}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF6EE] text-[#10101A] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#B81D2B] hover:text-white"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.manifestoMedia.downloadPdf}</span>
                    </a>
                  </div>
                </div>
              )}

              <div ref={pdfScrollRef} className="space-y-5" />
            </div>
          </div>
        </div>
      )}

      {/* Showreel MP4 Editorial Modal Player */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.manifestoMedia.showreelLabel}
          onClick={() => setVideoModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <div
            ref={videoContainerRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#161621] text-[#FAF6EE] border border-white/15 flex flex-col overflow-hidden"
          >
            {/* Player Header */}
            <div className="px-5 py-3.5 border-b border-white/12 bg-[#10101A] flex items-center justify-between gap-4">
              <span className="text-xs tracking-[0.24em] uppercase font-semibold text-[#FAF6EE]">
                {t.manifestoMedia.showreelLabel}
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label={t.manifestoMedia.close}
                className="p-1.5 text-[#FAF6EE]/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Stage (No autoplay with sound; user controls playback explicitly) */}
            <div className="relative bg-[#0B0B12] flex items-center justify-center">
              <video
                ref={videoRef}
                src={MANIFESTO_MEDIA_ASSETS.showreel.videoUrl}
                poster={MANIFESTO_MEDIA_ASSETS.showreel.coverUrl}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onLoadedMetadata={() => {
                  if (videoRef.current) {
                    setDuration(videoRef.current.duration || 0);
                  }
                }}
                onTimeUpdate={() => {
                  if (videoRef.current) {
                    setCurrentTime(videoRef.current.currentTime || 0);
                  }
                }}
                onEnded={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full max-h-[68vh] object-contain cursor-pointer"
              />

              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={t.manifestoMedia.playVideo}
                  className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer"
                >
                  <span className="w-16 h-16 rounded-full bg-[#10101A]/85 border border-white/35 backdrop-blur-md flex items-center justify-center text-[#FAF6EE] hover:bg-[#B81D2B] hover:border-[#B81D2B] transition-colors shadow-[0_8px_32px_rgba(0,0,0,0.55)]">
                    <Play className="w-6 h-6 fill-current ms-1" />
                  </span>
                </button>
              )}
            </div>

            {/* Custom Site-Styled Control Bar */}
            <div className="px-4 sm:px-5 py-3.5 border-t border-white/12 bg-[#10101A] space-y-2.5">
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.05}
                value={currentTime}
                onChange={(e) => handleSeek(Number(e.target.value))}
                aria-label="Video timeline"
                className="w-full h-1 accent-[#B81D2B] bg-white/20 cursor-pointer"
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={
                      isPlaying
                        ? t.manifestoMedia.pauseVideo
                        : t.manifestoMedia.playVideo
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-white/20 text-[10px] tracking-[0.16em] uppercase hover:border-[#C4B3D6] hover:text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>{t.manifestoMedia.pauseVideo}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{t.manifestoMedia.playVideo}</span>
                      </>
                    )}
                  </button>

                  <span className="text-[11px] font-mono text-[#D4CFC6]/75 tabular-nums">
                    {formatSeconds(currentTime)} / {formatSeconds(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={
                      isMuted
                        ? t.manifestoMedia.unmuteVideo
                        : t.manifestoMedia.muteVideo
                    }
                    className="p-1.5 text-[#FAF6EE]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    aria-label="Volume"
                    className="w-16 sm:w-20 h-1 accent-[#C4B3D6] bg-white/20 cursor-pointer"
                  />

                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={t.manifestoMedia.fullscreenVideo}
                    className="p-1.5 text-[#FAF6EE]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
