import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: "eager" | "lazy";
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  loading = "lazy",
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#210D2E] text-[#FAF6EE] border border-white/10 p-6 text-center ${className}`}
      >
        <span className="font-editorial text-2xl italic tracking-wide">
          {fallbackTitle || "EN EDITIONS"}
        </span>
        <span className="mt-2 text-xs text-white/60 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
