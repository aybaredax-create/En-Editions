export const WHATSAPP_NUMBER_DISPLAY = "+90 543 933 69 16";
export const WHATSAPP_BASE_URL = "https://wa.me/905439336916";
export const INSTAGRAM_URL = "https://www.instagram.com/eneditions/";

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const STUDIO_ASSETS = {
  logoWordmark: "/assets/aistudio/IMG_7227_c5995fbd.jpeg",
  logoMonogramSource: "/assets/aistudio/IMG_7187_fa70e3ca.jpeg",
  heroSculpture: "/src/assets/images/hero_surreal_stopmotion_1796747992997.jpg",
  stopMotion: {
    idea: "/src/assets/images/stopmotion_01_storyboard_1796747993498.jpg",
    setDesign: "/src/assets/images/stopmotion_02_setdesign_1796747994285.jpg",
    shooting: "/src/assets/images/stopmotion_03_shooting_1796747995272.jpg",
    frameByFrame: "/src/assets/images/stopmotion_04_frame_motion_1796747995179.jpg",
    finalFilm: "/src/assets/images/stopmotion_05_final_film_1796747996152.jpg",
  },
  phones: {
    mnaRealEstate: "/assets/aistudio/IMG_7329_98c1ecbd.jpeg",
    marlonKurucesme: "/assets/aistudio/IMG_7345_e151a4c3.jpeg",
    istanbulDevren: "/assets/aistudio/IMG_7321_f48951ae.jpeg",
  },
  // Newly uploaded AI Fashion & Model Photography collection (identity & features preserved verbatim)
  aiModels: {
    emeraldWindowPortrait: "/assets/aistudio/IMG_7355_4258eca1.jpeg",
    monochromeCloseBeauty: "/assets/aistudio/IMG_7350_0cd583de.jpeg",
    monochromeBoucleEditorial: "/assets/aistudio/IMG_7352_ba10b3c6.jpeg",
    crimsonHairMotion: "/assets/aistudio/IMG_7353_72aef663.jpeg",
    monochromeSeatedCoat: "/assets/aistudio/IMG_7354_9b6c4c7c.jpeg",
    crimsonWideBeauty: "/assets/aistudio/IMG_7351_0d2dc038.jpeg",
  },
  editorial: {
    knitSkiers: "/assets/aistudio/d6f97a19-1350-4632-99dc-ee47997aaa48_43e350bc.png",
    seasidePerfume: "/assets/aistudio/IMG_7309_4f03f4ca.jpeg",
    ceramicsTravertine: "/assets/aistudio/IMG_7308_0bd2a3c6.jpeg",
    coutureTableau: "/assets/aistudio/IMG_7307_583615d2.jpeg",
    faubourgDoor: "/assets/aistudio/IMG_7291_9fac9d1d.jpeg",
    faubourgTrolley: "/assets/aistudio/IMG_7290_c8e550f5.jpeg",
    faubourgCabrio: "/assets/aistudio/IMG_7289_871d202e.jpeg",
  },
} as const;

export interface StopMotionFrame {
  frameNumber: number;
  timecode: string;
  image: string;
  caption: string;
  offsetX: number;
  offsetY: number;
  rotateDeg: number;
  scale: number;
}

export const FRAME_BY_FRAME_SEQUENCE: StopMotionFrame[] = [
  {
    frameNumber: 1,
    timecode: "00:00:01",
    image: STUDIO_ASSETS.editorial.knitSkiers,
    caption: "01",
    offsetX: -8,
    offsetY: -5,
    rotateDeg: -1.6,
    scale: 1.01,
  },
  {
    frameNumber: 2,
    timecode: "00:00:02",
    image: STUDIO_ASSETS.editorial.knitSkiers,
    caption: "02",
    offsetX: -4,
    offsetY: -2,
    rotateDeg: -0.8,
    scale: 1.02,
  },
  {
    frameNumber: 3,
    timecode: "00:00:03",
    image: STUDIO_ASSETS.editorial.knitSkiers,
    caption: "03",
    offsetX: 0,
    offsetY: 0,
    rotateDeg: 0,
    scale: 1.03,
  },
  {
    frameNumber: 4,
    timecode: "00:00:04",
    image: STUDIO_ASSETS.stopMotion.frameByFrame,
    caption: "04",
    offsetX: -6,
    offsetY: 2,
    rotateDeg: -1.2,
    scale: 1.02,
  },
  {
    frameNumber: 5,
    timecode: "00:00:05",
    image: STUDIO_ASSETS.stopMotion.frameByFrame,
    caption: "05",
    offsetX: 0,
    offsetY: 0,
    rotateDeg: 0,
    scale: 1.04,
  },
  {
    frameNumber: 6,
    timecode: "00:00:06",
    image: STUDIO_ASSETS.editorial.seasidePerfume,
    caption: "06",
    offsetX: 5,
    offsetY: -3,
    rotateDeg: 1.0,
    scale: 1.02,
  },
  {
    frameNumber: 7,
    timecode: "00:00:07",
    image: STUDIO_ASSETS.editorial.seasidePerfume,
    caption: "07",
    offsetX: -3,
    offsetY: 0,
    rotateDeg: -0.6,
    scale: 1.04,
  },
  {
    frameNumber: 8,
    timecode: "00:00:08",
    image: STUDIO_ASSETS.stopMotion.finalFilm,
    caption: "08",
    offsetX: -4,
    offsetY: 2,
    rotateDeg: -0.4,
    scale: 1.02,
  },
  {
    frameNumber: 9,
    timecode: "00:00:09",
    image: STUDIO_ASSETS.stopMotion.finalFilm,
    caption: "09",
    offsetX: 0,
    offsetY: 0,
    rotateDeg: 0,
    scale: 1.04,
  },
  {
    frameNumber: 10,
    timecode: "00:00:10",
    image: STUDIO_ASSETS.editorial.faubourgTrolley,
    caption: "10",
    offsetX: 4,
    offsetY: -2,
    rotateDeg: 0.7,
    scale: 1.02,
  },
  {
    frameNumber: 11,
    timecode: "00:00:11",
    image: STUDIO_ASSETS.editorial.faubourgTrolley,
    caption: "11",
    offsetX: 0,
    offsetY: 0,
    rotateDeg: 0,
    scale: 1.04,
  },
  {
    frameNumber: 12,
    timecode: "00:00:12",
    image: STUDIO_ASSETS.heroSculpture,
    caption: "12",
    offsetX: 0,
    offsetY: -4,
    rotateDeg: 0.3,
    scale: 1.03,
  },
];

export interface LiveWebsiteExample {
  id: "yoga-mat-turkiye" | "poimio";
  title: string;
  url: string;
  themeBg: string;
  themeSurface: string;
  themeText: string;
  themeAccent: string;
  themeBorder: string;
  previewImageUrl?: string;
}

export const LIVE_WEBSITES: LiveWebsiteExample[] = [
  {
    id: "yoga-mat-turkiye",
    title: "YOGA MAT TÜRKİYE",
    url: "https://yoga-mat-turkiye-byeda.vercel.app/",
    themeBg: "#F3EFE8",
    themeSurface: "#FAF8F4",
    themeText: "#1C241E",
    themeAccent: "#3E5F4B",
    themeBorder: "#DDD6C8",
    previewImageUrl:
      "https://yoga-mat-turkiye-byeda.vercel.app/assets/seo/kurumsal-yoga-pilates-ekipman-seckisi.webp",
  },
  {
    id: "poimio",
    title: "POİMİO",
    url: "https://poimio-website.vercel.app/",
    themeBg: "#F2F8F9",
    themeSurface: "#FFFFFF",
    themeText: "#2E383B",
    themeAccent: "#04B3BF",
    themeBorder: "#D6E6E8",
  },
];
