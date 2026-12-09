import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { STUDIO_ASSETS } from "../data/studioData";
import type { StudioTranslations } from "../i18n";
import { jazzAudio } from "../utils/jazzAudio";

interface CinematicOpeningProps {
  t: StudioTranslations;
  soundOn: boolean;
  onToggleSound: () => void;
  onComplete: () => void;
}

const SCENE_4_MONTAGE = [
  STUDIO_ASSETS.editorial.coutureTableau,
  STUDIO_ASSETS.aiModels.emeraldWindowPortrait,
  STUDIO_ASSETS.editorial.seasidePerfume,
  STUDIO_ASSETS.editorial.ceramicsTravertine,
  STUDIO_ASSETS.aiModels.crimsonHairMotion,
  STUDIO_ASSETS.editorial.knitSkiers,
  STUDIO_ASSETS.stopMotion.finalFilm,
  STUDIO_ASSETS.aiModels.monochromeBoucleEditorial,
];

/**
 * Custom clay/ceramic sculpture with embedded blown frosted-glass waves,
 * preserving the exact geometry & intertwined proportions of the official EN emblem.
 */
function SculpturalClayGlassEN() {
  return (
    <svg
      viewBox="0 0 360 320"
      className="w-[220px] sm:w-[270px] h-auto drop-shadow-[0_28px_45px_rgba(0,0,0,0.85)]"
      role="img"
      aria-label="EN EDITIONS clay and glass sculptural monogram"
    >
      <defs>
        {/* Tactile matte clay & handmade stoneware ceramic grain */}
        <filter id="clayTexture" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="4"
            seed="11"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.72   0 0 0 0 0.66   0 0 0 0 0.59  0 0 0 0.14 0"
            in="noise"
            result="clayGrain"
          />
          <feComposite in="clayGrain" in2="SourceAlpha" operator="in" result="maskedGrain" />
          <feDiffuseLighting
            in="noise"
            surfaceScale="2.2"
            lightingColor="#EDE5D8"
            result="diffuse"
          >
            <feDistantLight azimuth="135" elevation="52" />
          </feDiffuseLighting>
          <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="litMask" />
          <feBlend mode="multiply" in="SourceGraphic" in2="litMask" result="baseLit" />
          <feBlend mode="overlay" in="baseLit" in2="maskedGrain" />
        </filter>

        {/* Translucent frosted glass sheen for embedded crystal elements */}
        <linearGradient id="blownGlassCyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DCEEF7" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#89B5D6" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#436A92" stopOpacity="0.82" />
        </linearGradient>

        <linearGradient id="glassHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#CBE4F5" stopOpacity="0.4" />
        </linearGradient>

        <linearGradient id="clayBodyGrad" x1="15%" y1="10%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#C9BCAE" />
          <stop offset="38%" stopColor="#9E9082" />
          <stop offset="76%" stopColor="#776A5D" />
          <stop offset="100%" stopColor="#5C5046" />
        </linearGradient>

        <linearGradient id="clayBevel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E5DDD1" />
          <stop offset="50%" stopColor="#9D8F80" />
          <stop offset="100%" stopColor="#4F443B" />
        </linearGradient>

        <filter id="glassGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform="translate(18, 22)">
        {/* Outer raw ceramic bevel & sculpted clay mass */}
        <g filter="url(#clayTexture)">
          {/* Intertwined Serif E */}
          <path
            d="M 48 64 L 132 64 L 138 78 L 130 79 C 120 71 108 69 90 69 L 90 218 C 118 218 148 238 176 242 C 188 244 198 238 205 229 C 209 233 207 241 198 250 C 183 264 162 266 138 254 C 110 240 82 232 48 232 L 42 223 C 56 221 62 216 62 199 L 62 96 C 62 79 56 73 42 71 Z"
            fill="url(#clayBodyGrad)"
            stroke="url(#clayBevel)"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Intertwined Serif N with upper arch over E */}
          <path
            d="M 118 60 C 134 44 162 46 184 74 L 254 194 L 254 96 C 254 79 248 73 234 71 L 234 64 L 292 64 L 292 71 C 278 73 272 79 272 96 L 272 232 L 252 232 L 176 108 L 176 199 C 176 216 182 221 196 223 L 196 230 L 142 230 L 142 223 C 156 221 162 216 162 199 L 162 86 C 150 67 136 59 118 60 Z"
            fill="url(#clayBodyGrad)"
            stroke="url(#clayBevel)"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Subtle clay hairline inner glaze relief */}
        <path
          d="M 65 82 L 65 214 M 257 82 L 257 210"
          stroke="#EBE2D5"
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />

        {/* Embedded Translucent Blown Glass Detail 1: Center Bar of E */}
        <g filter="url(#glassGlow)">
          <path
            d="M 64 148 C 78 139 95 152 110 144 C 122 138 128 131 131 124 C 135 138 130 156 115 161 C 98 166 80 154 64 148 Z"
            fill="url(#blownGlassCyan)"
            stroke="#F2FAFF"
            strokeOpacity="0.65"
            strokeWidth="1.4"
          />
          <path
            d="M 76 146 C 90 143 106 149 124 134"
            fill="none"
            stroke="url(#glassHighlight)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>

        {/* Embedded Translucent Blown Glass Detail 2: Curved Inner Flame beside N */}
        <g filter="url(#glassGlow)">
          <path
            d="M 164 114 C 166 135 155 152 142 162 C 128 173 128 194 146 196 C 158 197 166 186 161 174 C 156 163 144 168 147 180 C 149 186 143 189 140 183 C 136 173 147 162 158 152 C 170 141 176 125 170 107 Z"
            fill="url(#blownGlassCyan)"
            stroke="#F2FAFF"
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          <path
            d="M 166 122 C 163 139 152 153 142 165"
            fill="none"
            stroke="url(#glassHighlight)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * Sculpted champagne-gold articulated robotic hand with ONLY two subtle jewelry pieces:
 * 1) Single delicate pink pearl ring on an understated gold band
 * 2) Thin antique heirloom bracelet set with small deep sapphires & rubies
 */
function ChampagneGoldRoboticHand({ phase }: { phase: "approach" | "holding" | "retreat" }) {
  return (
    <svg
      viewBox="0 0 380 340"
      className="w-[270px] sm:w-[340px] h-auto drop-shadow-[0_24px_45px_rgba(0,0,0,0.8)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="champagneGold" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#F5E6CC" />
          <stop offset="35%" stopColor="#DFC295" />
          <stop offset="72%" stopColor="#B89764" />
          <stop offset="100%" stopColor="#7C613B" />
        </linearGradient>

        <linearGradient id="champagneDarkJoint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#614D32" />
          <stop offset="100%" stopColor="#2E2417" />
        </linearGradient>

        <radialGradient id="pinkPearl" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF7F6" />
          <stop offset="45%" stopColor="#F4CED0" />
          <stop offset="85%" stopColor="#C99699" />
          <stop offset="100%" stopColor="#8E5F63" />
        </radialGradient>
      </defs>

      {/* Mechanical forearm & wrist conduit */}
      <g transform={phase === "holding" ? "translate(0,-6)" : "translate(0,0)"}>
        <path
          d="M 148 258 L 154 334 L 236 334 L 244 258 Z"
          fill="url(#champagneDarkJoint)"
          stroke="#C8A978"
          strokeWidth="1.5"
        />
        <rect
          x="156"
          y="250"
          width="80"
          height="58"
          rx="10"
          fill="url(#champagneGold)"
          stroke="#F7EBD7"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Articulated wrist seam */}
        <line x1="164" y1="268" x2="228" y2="268" stroke="#6E5533" strokeWidth="1.4" />

        {/* 2) Thin Antique Heirloom Bracelet with Small Sapphires & Rubies */}
        <g transform="translate(0, 276)">
          <path
            d="M 152 6 C 176 16 216 16 240 6"
            fill="none"
            stroke="#D6B57E"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M 153 7 C 176 16 216 16 239 7"
            fill="none"
            stroke="#FFF2DC"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
          {/* Tiny antique sapphires (blue) & rubies (crimson) */}
          <ellipse cx="168" cy="11" rx="3.2" ry="2.4" fill="#1F4094" stroke="#E5C896" strokeWidth="0.7" />
          <ellipse cx="183" cy="13.5" rx="3.0" ry="2.2" fill="#941E32" stroke="#E5C896" strokeWidth="0.7" />
          <ellipse cx="198" cy="14" rx="3.2" ry="2.4" fill="#1F4094" stroke="#E5C896" strokeWidth="0.7" />
          <ellipse cx="213" cy="13" rx="3.0" ry="2.2" fill="#941E32" stroke="#E5C896" strokeWidth="0.7" />
          <ellipse cx="227" cy="10.5" rx="2.8" ry="2.1" fill="#1F4094" stroke="#E5C896" strokeWidth="0.7" />
        </g>

        {/* Palm Carapace */}
        <path
          d="M 134 152 C 136 130 158 122 196 122 C 234 122 252 134 256 156 L 246 242 C 236 254 158 254 148 242 Z"
          fill="url(#champagneGold)"
          stroke="#F8EEDB"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <path
          d="M 164 150 C 180 144 212 144 228 150 L 222 216 C 206 222 184 222 170 216 Z"
          fill="none"
          stroke="#6A5233"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Thumb */}
        <g transform="rotate(-18 136 184)">
          <rect x="106" y="138" width="22" height="58" rx="9" fill="url(#champagneGold)" stroke="#745A37" strokeWidth="1" />
          <circle cx="117" cy="164" r="5.5" fill="url(#champagneDarkJoint)" />
        </g>

        {/* Index Finger */}
        <g>
          <rect x="140" y="54" width="21" height="72" rx="9.5" fill="url(#champagneGold)" stroke="#745A37" strokeWidth="1" />
          <circle cx="150.5" cy="82" r="4.5" fill="url(#champagneDarkJoint)" />
          <circle cx="150.5" cy="108" r="5" fill="url(#champagneDarkJoint)" />
        </g>

        {/* Middle Finger */}
        <g>
          <rect x="171" y="38" width="22" height="86" rx="10" fill="url(#champagneGold)" stroke="#745A37" strokeWidth="1" />
          <circle cx="182" cy="70" r="4.5" fill="url(#champagneDarkJoint)" />
          <circle cx="182" cy="100" r="5" fill="url(#champagneDarkJoint)" />
        </g>

        {/* Ring Finger + 1) Single Delicate Pink Pearl Ring */}
        <g>
          <rect x="203" y="48" width="21" height="78" rx="9.5" fill="url(#champagneGold)" stroke="#745A37" strokeWidth="1" />
          <circle cx="213.5" cy="78" r="4.5" fill="url(#champagneDarkJoint)" />
          <circle cx="213.5" cy="106" r="5" fill="url(#champagneDarkJoint)" />

          {/* Understated fine gold setting + single delicate pink pearl */}
          <rect x="201" y="92" width="25" height="4.2" rx="2" fill="#E9CFA0" stroke="#7A5F38" strokeWidth="0.7" />
          <circle cx="213.5" cy="91.5" r="5.6" fill="url(#pinkPearl)" stroke="#E9CFA0" strokeWidth="0.9" />
          <circle cx="211.7" cy="89.6" r="1.4" fill="#FFFFFF" opacity="0.85" />
        </g>

        {/* Pinky Finger */}
        <g>
          <rect x="234" y="68" width="19" height="66" rx="9" fill="url(#champagneGold)" stroke="#745A37" strokeWidth="1" />
          <circle cx="243.5" cy="94" r="4" fill="url(#champagneDarkJoint)" />
        </g>
      </g>
    </svg>
  );
}

export function CinematicOpening({
  t,
  soundOn,
  onToggleSound,
  onComplete,
}: CinematicOpeningProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [montageIdx, setMontageIdx] = useState(0);
  const dingPlayedRef = useRef(false);

  // Director-paced narrative timeline:
  // 0: Mist & Light -> 1: Champagne gold hand approach & bracelet chime ->
  // 2: Retrieving Clay + Glass EN Sculpture + BY EDA -> 3: Multidisciplinary reel -> 4: Enter studio
  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = setTimeout(() => setScene(2), 300);
      const finishTimer = setTimeout(() => onComplete(), 1900);
      return () => {
        clearTimeout(quickTimer);
        clearTimeout(finishTimer);
      };
    }

    const t1 = setTimeout(() => setScene(1), 1050);
    const t2 = setTimeout(() => setScene(2), 3000);
    const t3 = setTimeout(() => setScene(3), 5600);
    const t4 = setTimeout(() => setScene(4), 7900);
    const t5 = setTimeout(() => onComplete(), 8700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete, prefersReducedMotion]);

  // Delicate DING sound on heirloom bracelet reveal when sound is active
  useEffect(() => {
    if (scene === 1 && soundOn && !dingPlayedRef.current) {
      dingPlayedRef.current = true;
      const timer = setTimeout(() => {
        jazzAudio.playDelicateDing();
      }, 650);
      return () => clearTimeout(timer);
    }
  }, [scene, soundOn]);

  // Rapid editorial cadence during Scene 04
  useEffect(() => {
    if (scene !== 3 || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setMontageIdx((prev) => (prev + 1) % SCENE_4_MONTAGE.length);
    }, 310);
    return () => clearInterval(interval);
  }, [scene, prefersReducedMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onComplete]);

  return (
    <div
      role="region"
      aria-label="EN EDITIONS Cinematic Opening Sequence"
      className="fixed inset-0 z-50 bg-[#050507] text-[#F6F5F1] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Film grain & architectural mist */}
      <div aria-hidden="true" className="absolute inset-0 film-grain opacity-30 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(165,148,125,0.12)_0%,rgba(5,5,7,0.96)_72%)] pointer-events-none"
      />

      {/* Top Controls */}
      <div className="relative z-20 flex items-center justify-between gap-4 px-5 sm:px-10 pt-5 sm:pt-7 text-[11px] tracking-[0.2em]">
        <span className="font-mono-code text-white/55 truncate">
          {t.opening.scenes[scene]}
        </span>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            className="inline-flex items-center gap-2 px-3 py-2 border border-white/20 bg-black/50 text-white/85 hover:bg-white hover:text-black transition-colors cursor-pointer whitespace-nowrap"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
          </button>

          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F6F5F1] text-[#050507] font-semibold hover:bg-[#5B4AE3] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{t.opening.skip}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Center Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {scene === 0 && (
            <motion.div
              key="scene-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/40 to-transparent mx-auto mb-6" />
              <p className="text-xs tracking-[0.34em] text-white/55 uppercase">
                {t.opening.soundPrompt}
              </p>
            </motion.div>
          )}

          {scene === 1 && (
            <motion.div
              key="scene-1"
              initial={{ opacity: 0, scale: 0.9, y: 36 }}
              animate={{ opacity: 1, scale: 1.03, y: 0 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center"
            >
              <ChampagneGoldRoboticHand phase="approach" />
            </motion.div>
          )}

          {scene === 2 && (
            <motion.div
              key="scene-2"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Soft subtle champagne robotic silhouette retreating beneath the lifted sculpture */}
              <motion.div
                initial={{ opacity: 0.8, y: 12 }}
                animate={{ opacity: 0.14, y: 68 }}
                transition={{ duration: 2.1, ease: "easeOut" }}
                className="pointer-events-none absolute -bottom-16"
              >
                <ChampagneGoldRoboticHand phase="retreat" />
              </motion.div>

              <div className="relative z-10">
                <SculpturalClayGlassEN />
              </div>

              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.28em" }}
                animate={{ opacity: 0.88, letterSpacing: "0.46em" }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="relative z-10 mt-6 text-xs sm:text-sm text-[#EAE6DC] uppercase"
              >
                {t.opening.signature}
              </motion.span>
            </motion.div>
          )}

          {scene === 3 && (
            <motion.div
              key="scene-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="w-full max-w-4xl grid grid-cols-12 gap-4 items-center"
            >
              <div className="col-span-12 sm:col-span-8 aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={SCENE_4_MONTAGE[montageIdx]}
                  alt="EN EDITIONS creative production"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block col-span-4 aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={SCENE_4_MONTAGE[(montageIdx + 3) % SCENE_4_MONTAGE.length]}
                  alt="EN EDITIONS visual frame"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          )}

          {scene === 4 && (
            <motion.div
              key="scene-4"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <span className="font-editorial text-4xl sm:text-5xl tracking-wide text-white">
                EN EDITIONS
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Rail */}
      <div className="relative z-20 px-6 sm:px-10 pb-6 flex items-center justify-between gap-6">
        <div className="flex-1 grid grid-cols-5 gap-2 max-w-md">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className={`h-0.5 transition-colors duration-300 ${
                idx <= scene ? "bg-[#F6F5F1]" : "bg-white/20"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="text-[11px] tracking-[0.2em] text-white/65 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          {t.opening.enterStudio}
        </button>
      </div>
    </div>
  );
}
