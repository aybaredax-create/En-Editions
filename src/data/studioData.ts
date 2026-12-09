export const WHATSAPP_NUMBER_DISPLAY = "+90 543 933 69 16";
export const WHATSAPP_BASE_URL = "https://wa.me/905439336916";
export const INSTAGRAM_URL = "https://www.instagram.com/eneditions/";

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const STUDIO_ASSETS = {
  logoWordmark: "/assets/aistudio/IMG_7227_c5995fbd.jpeg",
  logoMonogramSource: "/assets/aistudio/IMG_7187_fa70e3ca.jpeg",
  // Edited clay/travertine + frosted glass sculpture WITHOUT weighing scale ("adalet terazisi" removed)
  heroSculpture: "/src/assets/images/hero_sculpture_noscale_1796815031993.jpg",
  // Classic 35mm Hollywood soundstage motion frames (original fictional scenes)
  hollywoodSetWide: "/src/assets/images/hollywood_set_reel_1796815032980.jpg",
  hollywoodSetCamera: "/src/assets/images/hollywood_actress_frame_1796815033403.jpg",
  // Camera-captured & studio-directed photography (distinct from AI generation)
  proPhoto: {
    architecture: "/src/assets/images/pro_photo_architecture_1796815034171.jpg",
    ceramicsTravertine: "/assets/aistudio/IMG_7308_0bd2a3c6.jpeg",
    coutureTableau: "/assets/aistudio/IMG_7307_583615d2.jpeg",
    setShooting: "/src/assets/images/stopmotion_03_shooting_1796747995272.jpg",
  },
  // Art Direction & Brand Identity original studio concepts
  artDirection: {
    moodboard: "/src/assets/images/art_direction_moodboard_1796815035412.jpg",
    storyboard: "/src/assets/images/stopmotion_01_storyboard_1796747993498.jpg",
    setDesign: "/src/assets/images/stopmotion_02_setdesign_1796747994285.jpg",
  },
  brandIdentity: {
    conceptSystem: "/src/assets/images/brand_identity_concept_1796815034796.jpg",
  },
  // Stop-Motion & CGI / Animation production frames (CGI bottle with clay waves kept intact)
  motion: {
    cgiPerfumeWaves: "/src/assets/images/stopmotion_05_final_film_1796747996152.jpg",
    frameByFrame: "/src/assets/images/stopmotion_04_frame_motion_1796747995179.jpg",
    campaignBehindScenes: "/src/assets/images/stopmotion_03_shooting_1796747995272.jpg",
  },
  // Smartphone Social Archive — ONLY the 5 verified Instagram phone screenshots (all identities masked in UI)
  phones: {
    realEstateGrid: "/assets/aistudio/IMG_7329_98c1ecbd.jpeg",
    vinylClubGrid: "/assets/aistudio/IMG_7345_e151a4c3.jpeg",
    businessPlatformGrid: "/assets/aistudio/IMG_7321_f48951ae.jpeg",
    aviationFlightGrid: "/assets/aistudio/IMG_7400_824192c6.jpeg",
    wellnessMatGrid: "/assets/aistudio/IMG_7370_7fe25af4.jpeg",
  },
  // Uploaded AI Model & Fashion Photography collection (identity & features preserved verbatim)
  aiModels: {
    emeraldWindowPortrait: "/assets/aistudio/IMG_7355_4258eca1.jpeg",
    monochromeCloseBeauty: "/assets/aistudio/IMG_7350_0cd583de.jpeg",
    monochromeBoucleEditorial: "/assets/aistudio/IMG_7352_ba10b3c6.jpeg",
    crimsonHairMotion: "/assets/aistudio/IMG_7353_72aef663.jpeg",
    monochromeSeatedCoat: "/assets/aistudio/IMG_7354_9b6c4c7c.jpeg",
    crimsonWideBeauty: "/assets/aistudio/IMG_7351_0d2dc038.jpeg",
  },
  editorial: {
    trikoLeo: "/assets/aistudio/d6f97a19-1350-4632-99dc-ee47997aaa48_43e350bc.png",
    seasideBotanicals: "/assets/aistudio/IMG_7309_4f03f4ca.jpeg",
    parisianConcierge: "/assets/aistudio/IMG_7291_9fac9d1d.jpeg",
    parisianStreetTrolley: "/assets/aistudio/IMG_7290_c8e550f5.jpeg",
    parisianCabrio: "/assets/aistudio/IMG_7289_871d202e.jpeg",
  },
} as const;

export interface LiveWebsitePreview {
  id: "poimio" | "yoga-mat-turkiye";
  title: string;
  embedSource: string;
  themeBg: string;
  themeSurface: string;
  themeText: string;
  themeAccent: string;
  themeBorder: string;
  entryPreviewImage: string;
}

// Controlled entry-screen visual previews only (no external link-out, zero platform branding)
export const LIVE_WEBSITES: LiveWebsitePreview[] = [
  {
    id: "poimio",
    title: "POİMİO",
    embedSource: "https://poimio-website.vercel.app/",
    themeBg: "#F2F8F9",
    themeSurface: "#FFFFFF",
    themeText: "#2E383B",
    themeAccent: "#04B3BF",
    themeBorder: "#D6E6E8",
    entryPreviewImage: "/src/assets/images/stopmotion_02_setdesign_1796747994285.jpg",
  },
  {
    id: "yoga-mat-turkiye",
    title: "Yoga Mat Türkiye",
    embedSource: "https://yoga-mat-turkiye-byeda.vercel.app/",
    themeBg: "#F3EFE8",
    themeSurface: "#FAF8F4",
    themeText: "#1C241E",
    themeAccent: "#3E5F4B",
    themeBorder: "#DDD6C8",
    entryPreviewImage:
      "https://yogamatturkiye.com.tr/assets/seo/kurumsal-yoga-pilates-ekipman-seckisi.webp",
  },
];
