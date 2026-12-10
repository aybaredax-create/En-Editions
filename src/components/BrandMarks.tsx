import { useEffect, useRef, useState } from "react";
import { STUDIO_ASSETS } from "../data/studioData";

const wordmarkCache: Record<"light" | "dark", string | null> = {
  light: null,
  dark: null,
};
let monogramCache: string | null = null;

/**
 * Exact Reference 1 Typography: EN EDITIONS
 * Extracted directly pixel-for-pixel from the user's Reference 1 wordmark asset
 * (`IMG_7276_10b2a6be.jpeg`), cropping strictly the EN EDITIONS glyphs & flourishes
 * and matting out paper grain so every calligraphic curve renders cleanly on
 * dark smoked grounds in warm alabaster + violet highlight (without redrawing or font substitution).
 */
export function BrandWordmark({
  tone = "light",
  className = "h-7 sm:h-8 w-auto",
  alt = "EN EDITIONS",
}: {
  tone?: "light" | "dark";
  className?: string;
  alt?: string;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(() => wordmarkCache[tone]);
  const mountedRef = useRef(true);

  useEffect(() => {
    if (wordmarkCache[tone]) {
      setDataUrl(wordmarkCache[tone]);
      return;
    }

    mountedRef.current = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = STUDIO_ASSETS.wordmarkReference;

    img.onload = () => {
      if (!mountedRef.current) return;
      try {
        const srcW = img.naturalWidth;
        const srcH = img.naturalHeight;
        // Exact crop bounding "EN EDITIONS" glyphs including top N finial and bottom E/D/O flourishes,
        // intentionally excluding "360° YARATICI & DİJİTAL STÜDYO" subtitle underneath.
        const sx = Math.round(srcW * 0.105);
        const sy = Math.round(srcH * 0.398);
        const sw = Math.round(srcW * 0.79);
        const sh = Math.round(srcH * 0.132);

        const canvas = document.createElement("canvas");
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
        const frame = ctx.getImageData(0, 0, sw, sh);
        const data = frame.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const chroma = max - min;

          // Smooth alpha keying out off-white paper grain
          let alpha = 255;
          if (luma > 224 && chroma < 24) {
            alpha = 0;
          } else if (luma > 180 && chroma < 28) {
            alpha = Math.round(((224 - luma) / 44) * 255);
          }

          if (alpha <= 0) {
            data[i + 3] = 0;
            continue;
          }

          if (tone === "light") {
            const isVioletFlourish = b - r > 32 && chroma > 38 && luma > 55;
            if (isVioletFlourish) {
              data[i] = Math.min(255, Math.round(r * 1.15 + 42));
              data[i + 1] = Math.min(255, Math.round(g * 1.12 + 34));
              data[i + 2] = Math.min(255, Math.round(b * 1.08 + 26));
            } else {
              const inkStrength = Math.max(0, Math.min(1, (220 - luma) / 170));
              data[i] = 242;
              data[i + 1] = 239;
              data[i + 2] = 233;
              alpha = Math.round(alpha * inkStrength);
            }
          }

          data[i + 3] = alpha;
        }

        ctx.putImageData(frame, 0, 0);
        const encoded = canvas.toDataURL("image/png");
        wordmarkCache[tone] = encoded;
        setDataUrl(encoded);
      } catch {
        // Ignore canvas errors if blocked
      }
    };

    return () => {
      mountedRef.current = false;
    };
  }, [tone]);

  if (!dataUrl) {
    return (
      <span
        aria-label={alt}
        className={`inline-block aspect-[3.8/1] opacity-0 select-none ${className}`}
      />
    );
  }

  return (
    <img
      src={dataUrl}
      alt={alt}
      draggable={false}
      className={`object-contain select-none ${className}`}
    />
  );
}

/**
 * Exact Reference 2 Emblem: Official Embossed EN Monogram
 * Extracted tightly around the centered beveled monogram in `IMG_7187_fa70e3ca.jpeg`
 * with neutral studio paper transparency keying so the metallic 3D logo sits
 * cleanly on dark smoked headers without a harsh white box or distortion.
 */
export function BrandMonogram({
  className = "h-10 sm:h-11 w-auto",
  alt = "EN EDITIONS Official Monogram",
}: {
  className?: string;
  alt?: string;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(() => monogramCache);
  const mountedRef = useRef(true);

  useEffect(() => {
    if (monogramCache) {
      setDataUrl(monogramCache);
      return;
    }

    mountedRef.current = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = STUDIO_ASSETS.logoMonogramSource;

    img.onload = () => {
      if (!mountedRef.current) return;
      try {
        const srcW = img.naturalWidth;
        const srcH = img.naturalHeight;
        // Tight aspect bounding box enclosing the beveled EN emblem
        const sx = Math.round(srcW * 0.215);
        const sy = Math.round(srcH * 0.315);
        const sw = Math.round(srcW * 0.57);
        const sh = Math.round(srcH * 0.375);

        const canvas = document.createElement("canvas");
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
        const frame = ctx.getImageData(0, 0, sw, sh);
        const data = frame.data;

        for (let y = 0; y < sh; y++) {
          const ny = (y / sh) * 2 - 1;
          for (let x = 0; x < sw; x++) {
            const nx = (x / sw) * 2 - 1;
            const i = (y * sw + x) * 4;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            const max = Math.max(r, g, b);
            const min = Math.min(r, g, b);
            const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
            const chroma = max - min;
            const distFromCenter = Math.hypot(nx * 0.92, ny * 1.05);

            // Key out neutral bright off-white paper + soft drop shadow toward outer perimeter
            let alpha = 255;
            if (luma > 210 && chroma < 16) {
              alpha = 0;
            } else if (chroma < 14 && luma > 165 && distFromCenter > 0.68) {
              alpha = Math.round(
                Math.max(0, Math.min(255, ((210 - luma) / 45) * 255))
              );
            } else if (distFromCenter > 0.96 && chroma < 20) {
              alpha = Math.round(Math.max(0, (1.06 - distFromCenter) / 0.1) * 180);
            }

            data[i + 3] = alpha;
          }
        }

        ctx.putImageData(frame, 0, 0);
        const encoded = canvas.toDataURL("image/png");
        monogramCache = encoded;
        setDataUrl(encoded);
      } catch {
        // Fallback below if canvas read fails
      }
    };

    return () => {
      mountedRef.current = false;
    };
  }, []);

  return (
    <img
      src={dataUrl || STUDIO_ASSETS.logoMonogramSource}
      alt={alt}
      draggable={false}
      className={`object-contain select-none ${className}`}
    />
  );
}
