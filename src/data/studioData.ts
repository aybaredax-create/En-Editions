export const WHATSAPP_NUMBER_DISPLAY = "+90 543 933 69 16";
export const WHATSAPP_BASE_URL = "https://wa.me/905439336916";
export const INSTAGRAM_URL = "https://www.instagram.com/eneditions/";

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * STRICT IMAGE UNIQUENESS INVENTORY
 * Every visible editorial visual slot across Services (9), Selected Work (4),
 * Social Media Phone Archive (5), and Web Previews (2) maps to distinct assets
 * with ZERO image repetition across different sections.
 */
export const STUDIO_ASSETS = {
  // Exact Reference 1 & Reference 2 brand uploads
  wordmarkReference: "/assets/aistudio/IMG_7276_10b2a6be.jpeg",
  logoMonogramSource: "/assets/aistudio/IMG_7187_fa70e3ca.jpeg",

  // 01 Creative Direction (Storyboard & Spatial Staging)
  creativeDirection: {
    storyboard: "/src/assets/images/stopmotion_01_storyboard_1796747993498.jpg",
    conceptStaging: "/src/assets/images/stopmotion_02_setdesign_1796747994285.jpg",
  },

  // 02 Sosyal Medya Yönetimi (Unique flatlay visual cadence — never overlaps 5 phones below)
  socialManagement: {
    strategyFlatlay: "/src/assets/images/social_media_strategy_flatlay_1796817004790.jpg",
  },

  // 03 Yapay Zekâ Destekli Fotoğrafçılık (All 6 authentic uploaded portraits)
  aiModels: {
    emeraldWindowPortrait: "/assets/aistudio/IMG_7355_4258eca1.jpeg",
    monochromeCloseBeauty: "/assets/aistudio/IMG_7350_0cd583de.jpeg",
    monochromeBoucleEditorial: "/assets/aistudio/IMG_7352_ba10b3c6.jpeg",
    crimsonHairMotion: "/assets/aistudio/IMG_7353_72aef663.jpeg",
    monochromeSeatedCoat: "/assets/aistudio/IMG_7354_9b6c4c7c.jpeg",
    crimsonWideBeauty: "/assets/aistudio/IMG_7351_0d2dc038.jpeg",
  },

  // 04 Profesyonel Fotoğrafçılık (Real documentary camera photographer shoot + architecture)
  proPhoto: {
    cameraPhotographer: "/src/assets/images/pro_photo_camera_shoot_1796817004085.jpg",
    architecture: "/src/assets/images/pro_photo_architecture_1796815034171.jpg",
  },

  // 05 2D & 3D Animasyon ve CGI (Keeps signature CGI amber perfume bottle on sculpted clay waves)
  animationCgi: {
    cgiPerfumeWaves: "/src/assets/images/stopmotion_05_final_film_1796747996152.jpg",
    streetTrolley2D: "/assets/aistudio/IMG_7290_c8e550f5.jpeg",
    cabrio2D: "/assets/aistudio/IMG_7289_871d202e.jpeg",
  },

  // 06 Art Direction (Features Couture Chiaroscuro portrait + Moodboard)
  artDirection: {
    coutureTableau: "/assets/aistudio/IMG_7307_583615d2.jpeg",
    moodboard: "/src/assets/images/art_direction_moodboard_1796815035412.jpg",
  },

  // 07 Marka Kimliği
  brandIdentity: {
    conceptSystem: "/src/assets/images/brand_identity_concept_1796815034796.jpg",
  },

  // 08 Stop Motion (Real tabletop animation rig, crew & miniature diorama — NO knitwear)
  stopMotion: {
    tabletopCrewSet: "/src/assets/images/stopmotion_tabletop_set_1796817003992.jpg",
    behindScenesRig: "/src/assets/images/stopmotion_03_shooting_1796747995272.jpg",
    frameMotionStudy: "/src/assets/images/stopmotion_04_frame_motion_1796747995179.jpg",
  },

  // 09 Web Tasarımı ve Dijital Deneyimler (Unique dark studio web design monitor)
  webDesign: {
    darkShowcaseMonitor: "/src/assets/images/web_design_showcase_dark_1796817004336.jpg",
  },

  // Seçili İşler (4 Exclusive visual plates never repeated elsewhere)
  selectedWork: {
    trikoAlpine: "/assets/aistudio/d6f97a19-1350-4632-99dc-ee47997aaa48_43e350bc.png",
    trikoSpruce: "/assets/aistudio/443de349-2304-4c50-b27a-587e19a242cd_12bb1978.png",
    parisianConcierge: "/assets/aistudio/IMG_7291_9fac9d1d.jpeg",
    seasideBotanicals: "/assets/aistudio/IMG_7309_4f03f4ca.jpeg",
    ceramicsTravertine: "/assets/aistudio/IMG_7308_0bd2a3c6.jpeg",
  },

  // Sosyal Medya Arşivi — Strictly the 5 Privacy-Masked Phone Screens
  phones: {
    realEstateGrid: "/assets/aistudio/IMG_7329_98c1ecbd.jpeg",
    vinylClubGrid: "/assets/aistudio/IMG_7345_e151a4c3.jpeg",
    businessPlatformGrid: "/assets/aistudio/IMG_7321_f48951ae.jpeg",
    aviationFlightGrid: "/assets/aistudio/IMG_7400_824192c6.jpeg",
    wellnessMatGrid: "/assets/aistudio/IMG_7370_7fe25af4.jpeg",
  },
} as const;

export interface LiveWebsitePreview {
  id: "poimio" | "yoga-mat-turkiye";
  embedSource: string;
  themeBg: string;
  themeAccent: string;
  themeBorder: string;
  backdropPalette: "calm-teal" | "warm-sage";
}

// Non-navigable opening-screen visual previews only (no titles, no URL labels, no platform branding)
export const LIVE_WEBSITES: LiveWebsitePreview[] = [
  {
    id: "poimio",
    embedSource: "https://poimio-website.vercel.app/",
    themeBg: "#1A2226",
    themeAccent: "#04B3BF",
    themeBorder: "rgba(255,255,255,0.12)",
    backdropPalette: "calm-teal",
  },
  {
    id: "yoga-mat-turkiye",
    embedSource: "https://yoga-mat-turkiye-byeda.vercel.app/",
    themeBg: "#1F221C",
    themeAccent: "#7A9E86",
    themeBorder: "rgba(255,255,255,0.12)",
    backdropPalette: "warm-sage",
  },
];
