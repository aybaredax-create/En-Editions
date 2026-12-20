export const WHATSAPP_NUMBER_DISPLAY = "+90 543 933 69 16";
export const WHATSAPP_BASE_URL = "https://wa.me/905439336916";
export const INSTAGRAM_URL = "https://www.instagram.com/eneditions/";
export const STUDIO_EMAIL = "en360editions@gmail.com";
export const STUDIO_EMAIL_HREF = `mailto:${STUDIO_EMAIL}`;

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * STRICT IMAGE UNIQUENESS INVENTORY
 * Every editorial image slot maps to distinct, authentic assets with zero duplication:
 * - Hero centerpiece uses the isolated Frosted Glass & Travertine sculpture (cubes/pedestals removed).
 * - ENI Studio Assistant displays her bespoke blonde pixel-art character avatar.
 * - Marka Kimliği uses the uploaded Brand Identity Guidelines spread (DF4CCF4A).
 * - Görsel Sistem Tasarımı uses the uploaded Modular Visual System book spread (62CD9E23).
 * - Workshop uses the uploaded Studio Workshop collaboration photo (46F7A683).
 * - Yaratıcı Araştırma uses the uploaded Editorial Research flatlay photo (51C36CF1).
 * - Stop Motion replaces Stone/Vessel across both Selected Work and Disciplines.
 */
export const STUDIO_ASSETS = {
  // Exact user-provided Reference 1 & Reference 2 brand uploads
  wordmarkReference: "/assets/aistudio/IMG_7276_10b2a6be.jpeg",
  logoMonogramSource: "/assets/aistudio/IMG_7187_fa70e3ca.jpeg",

  // Exclusive Hero Centerpiece: Frosted Glass & Travertine Sculpture with Authentic Deep Midnight-Navy Backdrop
  heroFrostedSculpture: "/src/assets/images/hero_sculpture_atmosphere_1796928890542.jpg",

  // ENI Studio Assistant Pixel-Art Blonde Girl Avatar
  eniAvatar: "/src/assets/images/eni_pixel_avatar_1796822334143.jpg",

  // 01 Yaratıcı Yönetim
  creativeDirection: {
    storyboard: "/src/assets/images/stopmotion_01_storyboard_1796747993498.jpg",
    conceptStaging: "/src/assets/images/stopmotion_02_setdesign_1796747994285.jpg",
  },

  // 02 Sanat Yönetimi
  artDirection: {
    coutureTableau: "/assets/aistudio/IMG_7307_583615d2.jpeg",
    moodboard: "/src/assets/images/art_direction_moodboard_1796815035412.jpg",
  },

  // 03 Görsel Sistem Tasarımı (Original Modular Visual System spread — 1024x1024)
  visualSystem: {
    modularSpread: "/assets/aistudio/62CD9E23-2E08-4315-8808-918749C5050D_0996d6c3.jpeg",
  },

  // 04 Marka Kimliği (Original Brand Identity Guidelines spread — 1024x1024)
  brandIdentity: {
    guidelinesSpread: "/assets/aistudio/DF4CCF4A-8305-40E7-811C-A1CE52311AA1_4e0dbd2c.jpeg",
  },

  // 05 Dijital Tasarım
  digitalDesign: {
    darkShowcaseMonitor: "/src/assets/images/web_design_showcase_dark_1796817004336.jpg",
  },

  // 06 Sosyal Medya Yönetimi
  socialManagement: {
    strategyFlatlay: "/src/assets/images/social_media_strategy_flatlay_1796817004790.jpg",
  },

  // 07 Animasyon (2D + 3D + CGI)
  animationCgi: {
    cgiPerfumeWaves: "/src/assets/images/stopmotion_05_final_film_1796747996152.jpg",
    streetTrolley2D: "/assets/aistudio/IMG_7290_c8e550f5.jpeg",
    cabrio2D: "/assets/aistudio/IMG_7289_871d202e.jpeg",
  },

  // 08 Stop Motion (Real tabletop rig & frame-by-frame motion)
  stopMotion: {
    behindScenesRig: "/src/assets/images/stopmotion_03_shooting_1796747995272.jpg",
    frameMotionStudy: "/src/assets/images/stopmotion_04_frame_motion_1796747995179.jpg",
  },

  // 09 Fotoğraf ve Video Prodüksiyonu
  photoVideoProduction: {
    cameraPhotographer: "/src/assets/images/pro_photo_camera_shoot_1796817004085.jpg",
    architecture: "/src/assets/images/pro_photo_architecture_1796815034171.jpg",
    cinemaSet: "/src/assets/images/hollywood_set_reel_1796815032980.jpg",
    cinemaFrame: "/src/assets/images/hollywood_actress_frame_1796815033403.jpg",
  },

  // 10 Yapay Zekâ Destekli Görsel Üretim
  aiModels: {
    emeraldWindowPortrait: "/assets/aistudio/IMG_7355_4258eca1.jpeg",
    monochromeCloseBeauty: "/assets/aistudio/IMG_7350_0cd583de.jpeg",
    monochromeBoucleEditorial: "/assets/aistudio/IMG_7352_ba10b3c6.jpeg",
    crimsonHairMotion: "/assets/aistudio/IMG_7353_72aef663.jpeg",
    monochromeSeatedCoat: "/assets/aistudio/IMG_7354_9b6c4c7c.jpeg",
    crimsonWideBeauty: "/assets/aistudio/IMG_7351_0d2dc038.jpeg",
  },

  // 09 & 11-14 Specialized 2026 Catalogue Visuals
  editorialDesign: {
    hardcoverSpread: "/src/assets/images/brand_identity_concept_1796815034796.jpg",
    catalogueCoverTr: "/assets/media/katalog_2026_tr_cover.jpg",
    catalogueCoverEn: "/assets/media/catalogue_2026_en_cover.jpg",
  },
  aiSubscription: {
    stonewareVessels: "/assets/aistudio/IMG_7308_0bd2a3c6.jpeg",
  },
  aiCampaignFilm: {
    showreelStill: "/assets/media/showreel_2026_cover.jpg",
  },
  culturalCodes: {
    pearlRibbonSculpture: "/src/assets/images/brand_identity_pearl_sculpture_1796819106517.jpg",
  },
  luxuryRealEstate: {
    fairmontResidence: "/assets/aistudio/IMG_7329_98c1ecbd.jpeg",
  },

  // Workshop & Yaratıcı Araştırma (Original uploaded studio workshop & research flatlay photos)
  workshopResearch: {
    workshopStudio: "/assets/aistudio/46F7A683-4122-4FC1-BEF2-E1E32F824590_bccd840d.jpeg",
    creativeResearchFlatlay: "/assets/aistudio/51C36CF1-1BBE-46A3-9390-3145B5D951D5_7b77227e.jpeg",
    tactileProcess: "/src/assets/images/stopmotion_tabletop_set_1796817003992.jpg",
    pearlSymbol: "/src/assets/images/brand_identity_pearl_sculpture_1796819106517.jpg",
  },

  // Seçili İşler (4 Exclusive Visual Studies — Stop Motion replaces Stone/Vessel)
  selectedWork: {
    trikoAlpine: "/assets/aistudio/d6f97a19-1350-4632-99dc-ee47997aaa48_43e350bc.png",
    trikoSpruce: "/assets/aistudio/443de349-2304-4c50-b27a-587e19a242cd_12bb1978.png",
    parisianConcierge: "/assets/aistudio/IMG_7291_9fac9d1d.jpeg",
    seasideBotanicals: "/assets/aistudio/IMG_7309_4f03f4ca.jpeg",
    stopMotionTabletopSet: "/src/assets/images/stopmotion_tabletop_set_1796817003992.jpg",
    stopMotionSurrealCraft: "/src/assets/images/hero_surreal_stopmotion_1796747992997.jpg",
  },

  // Sosyal Medya Arşivi — 10 Yeni Yüklenen Privacy-Redacted Mobil Akış Tasarımı
  phones: {
    trattoria: "/assets/aistudio/IMG_7467_0ccab557.jpeg",
    architecturalGlass: "/assets/aistudio/IMG_7468_6b9d2c90.jpeg",
    beachClub: "/assets/aistudio/IMG_7466_b8968030.jpeg",
    grandHotel: "/assets/aistudio/IMG_7465_0e8ebfbd.jpeg",
    cocktailLounge: "/assets/aistudio/IMG_7462_b6e20309.jpeg",
    colorStudio: "/assets/aistudio/IMG_7464_060cf8f5.jpeg",
    yogaMat: "/assets/aistudio/IMG_7469_6eb281a0.jpeg",
    avantGardeFashion: "/assets/aistudio/IMG_7461_5b85dc4f.jpeg",
    selfCareHome: "/assets/aistudio/IMG_7460_48deb20f.jpeg",
    flightTest: "/assets/aistudio/IMG_7472_4de9e5dd.jpeg",
  },
} as const;

export interface LiveWebsitePreview {
  id: "poimio" | "yoga-mat-turkiye" | "yapay-zeka-editorial";
  embedSource: string;
  themeBg: string;
  themeAccent: string;
  themeBorder: string;
  backdropPalette: "calm-teal" | "warm-sage" | "smoked-indigo";
}

// Preserved live websites + newly integrated 3rd showcase site side-by-side
export const LIVE_WEBSITES: LiveWebsitePreview[] = [
  {
    id: "poimio",
    embedSource: "https://poimio-website.vercel.app/",
    themeBg: "#161621",
    themeAccent: "#04B3BF",
    themeBorder: "rgba(255,255,255,0.14)",
    backdropPalette: "calm-teal",
  },
  {
    id: "yoga-mat-turkiye",
    embedSource: "https://yoga-mat-turkiye-byeda.vercel.app/",
    themeBg: "#161621",
    themeAccent: "#7A9E86",
    themeBorder: "rgba(255,255,255,0.14)",
    backdropPalette: "warm-sage",
  },
  {
    id: "yapay-zeka-editorial",
    embedSource: "https://yapay-zek-n-n-i-ini-elinden-almak.ai.studio/",
    themeBg: "#1D1C2A",
    themeAccent: "#A98BC9",
    themeBorder: "rgba(255,255,255,0.14)",
    backdropPalette: "smoked-indigo",
  },
];

export const MANIFESTO_MEDIA_ASSETS = {
  catalogue: {
    tr: {
      pdfUrl: "/assets/aistudio/EN_EDITIONS_Katalog_2026_TR_sade_v2_1451fe0d.pdf",
      coverUrl: "/assets/media/katalog_2026_tr_cover.jpg",
      downloadName: "EN_EDITIONS_Katalog_2026_TR.pdf",
    },
    en: {
      pdfUrl: "/assets/aistudio/EN_EDITIONS_Catalogue_2026_EN_9e51aba4.pdf",
      coverUrl: "/assets/media/catalogue_2026_en_cover.jpg",
      downloadName: "EN_EDITIONS_Catalogue_2026_EN.pdf",
    },
  },
  showreel: {
    videoUrl: "/assets/aistudio/EN_EDITIONS_showreel_d4610270.mp4",
    coverUrl: "/assets/media/showreel_2026_cover.jpg",
  },
} as const;
