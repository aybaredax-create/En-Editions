import type { Locale } from "../i18n/types";

export interface SeoUiCopy {
  directoryKicker: string;
  directoryTitle: string;
  directorySubtitle: string;
  servicesLabel: string;
  insightsLabel: string;
  workLabel: string;
  marketsLabel: string;
  viewAllServices: string;
  viewAllInsights: string;
  viewAllWork: string;
  viewAllMarkets: string;
  homeBreadcrumb: string;
  backToStudioHome: string;
  needSolvedFallback: string;
  scopeHeading: string;
  processHeading: string;
  faqHeading: string;
  relatedServicesHeading: string;
  relatedWorkHeading: string;
  relatedInsightsHeading: string;
  readingTimeSuffix: string;
  keyTakeawaysTitle: string;
  objectiveLabel: string;
  creativeApproachLabel: string;
  productionProcessLabel: string;
  disciplinesLabel: string;
  collaborationNoteTitle: string;
  priorityServicesTitle: string;
  requestQuoteCta: string;
  openLiveInquiry: string;
  languageBannerTitle: string;
  languageBannerSwitch: string;
  languageBannerDismiss: string;
  servicesHubTitle: string;
  servicesHubSubtitle: string;
  insightsHubTitle: string;
  insightsHubSubtitle: string;
  workHubTitle: string;
  workHubSubtitle: string;
  marketsHubTitle: string;
  marketsHubSubtitle: string;
  readArticle: string;
  exploreService: string;
  exploreCase: string;
  exploreMarket: string;
}

export const SEO_UI_COPY: Record<Locale, SeoUiCopy> = {
  tr: {
    directoryKicker: "KEŞİF DİZİNİ",
    directoryTitle: "Hizmetler, Yayınlar ve Global Pazarlar",
    directorySubtitle:
      "Uzmanlık alanlarımızı, editoryal notlarımızı, seçili işleri ve uluslararası iş birliği sayfalarını keşfedin.",
    servicesLabel: "Uzmanlık Sayfaları",
    insightsLabel: "Editorial Journal",
    workLabel: "Vaka Çalışmaları",
    marketsLabel: "Global Pazarlar",
    viewAllServices: "Tüm Hizmetler",
    viewAllInsights: "Tüm Yazılar",
    viewAllWork: "Tüm İşler",
    viewAllMarkets: "Tüm Pazarlar",
    homeBreadcrumb: "Ana Sayfa",
    backToStudioHome: "Ana Sayfaya Dön",
    needSolvedFallback: "İhtiyaç ve Çözüm",
    scopeHeading: "Çalışma Kapsamı",
    processHeading: "Süreç",
    faqHeading: "Sıkça Sorulan Sorular",
    relatedServicesHeading: "İlgili Hizmetler",
    relatedWorkHeading: "İlgili Vaka Çalışmaları",
    relatedInsightsHeading: "İlgili Yazılar",
    readingTimeSuffix: "dk okuma",
    keyTakeawaysTitle: "Öne Çıkanlar",
    objectiveLabel: "Amaç",
    creativeApproachLabel: "Yaklaşım",
    productionProcessLabel: "Üretim",
    disciplinesLabel: "Disiplinler",
    collaborationNoteTitle: "Çalışma Modeli",
    priorityServicesTitle: "Öncelikli Hizmetler",
    requestQuoteCta: "Teklif Görüşmesi Başlat",
    openLiveInquiry: "WhatsApp ile Görüş",
    languageBannerTitle: "Bu sayfayı kendi dilinizde görüntülemek ister misiniz?",
    languageBannerSwitch: "Dile Geç",
    languageBannerDismiss: "Burada Kal",
    servicesHubTitle: "360° Yaratıcı Hizmetler",
    servicesHubSubtitle:
      "Reklam ajansı ve yaratıcı stüdyo disipliniyle marka tasarımı, görsel iletişim, illüstrasyon, animasyon, stop motion ve dijital yaratım.",
    insightsHubTitle: "Editorial Journal",
    insightsHubSubtitle:
      "Marka, sanat yönetimi, animasyon ve görsel iletişim üzerine kısa notlar.",
    workHubTitle: "Vaka Çalışmaları",
    workHubSubtitle:
      "Moda, otelcilik, parfüm ve stop motion prodüksiyonlarından seçili işler.",
    marketsHubTitle: "Uluslararası Pazarlar",
    marketsHubSubtitle:
      "İstanbul’dan dünyaya sınır ötesi kreatif ajans iş birlikleri.",
    readArticle: "Yazıyı Oku",
    exploreService: "Kapsamı İncele",
    exploreCase: "Vakayı İncele",
    exploreMarket: "Pazarı İncele",
  },
  en: {
    directoryKicker: "DIRECTORY",
    directoryTitle: "Services, Insights & Global Markets",
    directorySubtitle:
      "Explore specialized services, editorial essays, case studies, and international markets.",
    servicesLabel: "Services",
    insightsLabel: "Editorial Journal",
    workLabel: "Case Studies",
    marketsLabel: "Global Markets",
    viewAllServices: "All Services",
    viewAllInsights: "All Essays",
    viewAllWork: "All Work",
    viewAllMarkets: "All Markets",
    homeBreadcrumb: "Home",
    backToStudioHome: "Back to Home",
    needSolvedFallback: "Need & Solution",
    scopeHeading: "Deliverables",
    processHeading: "Workflow",
    faqHeading: "FAQ",
    relatedServicesHeading: "Related Services",
    relatedWorkHeading: "Selected Work",
    relatedInsightsHeading: "Further Reading",
    readingTimeSuffix: "min read",
    keyTakeawaysTitle: "Key Takeaways",
    objectiveLabel: "Objective",
    creativeApproachLabel: "Approach",
    productionProcessLabel: "Production",
    disciplinesLabel: "Disciplines",
    collaborationNoteTitle: "Collaboration Model",
    priorityServicesTitle: "Priority Services",
    requestQuoteCta: "Inquire About Scope",
    openLiveInquiry: "Discuss via WhatsApp",
    languageBannerTitle: "View EN EDITIONS in your language?",
    languageBannerSwitch: "Switch Language",
    languageBannerDismiss: "Stay Here",
    servicesHubTitle: "360° Creative Services",
    servicesHubSubtitle:
      "Brand design, creative direction, illustration, animation, stop motion, digital production, and research.",
    insightsHubTitle: "Editorial Journal",
    insightsHubSubtitle:
      "Short essays on visual communication, brand systems, and creative production.",
    workHubTitle: "Case Studies",
    workHubSubtitle:
      "Editorial fashion, hospitality illustration, fragrance staging, and stop motion.",
    marketsHubTitle: "Global Markets",
    marketsHubSubtitle:
      "Cross-border creative collaboration from Istanbul to global capitals.",
    readArticle: "Read Article",
    exploreService: "Explore Service",
    exploreCase: "View Case Study",
    exploreMarket: "Explore Market",
  },
  it: {
    directoryKicker: "INDICE GLOBALE",
    directoryTitle: "Servizi, Journal e Mercati",
    directorySubtitle:
      "Discipline creative, saggi editoriali, casi studio e mercati internazionali.",
    servicesLabel: "Pagine Servizi",
    insightsLabel: "Editorial Journal",
    workLabel: "Casi Studio",
    marketsLabel: "Mercati Globali",
    viewAllServices: "Tutti i Servizi",
    viewAllInsights: "Leggi il Journal",
    viewAllWork: "Vedi Casi Studio",
    viewAllMarkets: "Mercati Internazionali",
    homeBreadcrumb: "Home Studio",
    backToStudioHome: "Torna alla Home",
    needSolvedFallback: "Esigenza Strategica",
    scopeHeading: "Ambito e Deliverable",
    processHeading: "Flusso Creativo",
    faqHeading: "Domande Frequenti",
    relatedServicesHeading: "Servizi Correlati",
    relatedWorkHeading: "Casi Studio Collegati",
    relatedInsightsHeading: "Letture dal Journal",
    readingTimeSuffix: "min lettura",
    keyTakeawaysTitle: "Punti Chiave",
    objectiveLabel: "Obiettivo del Progetto",
    creativeApproachLabel: "Approccio Creativo",
    productionProcessLabel: "Processo Produttivo",
    disciplinesLabel: "Discipline Applicate",
    collaborationNoteTitle: "Modello di Collaborazione Internazionale",
    priorityServicesTitle: "Servizi Prioritari per Questo Mercato",
    requestQuoteCta: "Richiedi Preventivo per Questo Ambito",
    openLiveInquiry: "Scrivi su WhatsApp",
    languageBannerTitle: "Desideri visualizzare EN EDITIONS nella tua lingua?",
    languageBannerSwitch: "Cambia Lingua",
    languageBannerDismiss: "Resta Qui",
    servicesHubTitle: "Servizi Creativi 360° Specializzati",
    servicesHubSubtitle:
      "Pagine dedicate a strategia di marca, direzione artistica, social media, animazione, stop motion e design digitale.",
    insightsHubTitle: "Editorial Journal — Direzione Artistica e Lusso",
    insightsHubSubtitle:
      "Approfondimenti su moda, bellezza, ospitalità e costruzione di identità visive durature.",
    workHubTitle: "Casi Studio & Studi Visivi",
    workHubSubtitle:
      "Progetti selezionati di direzione moda, illustrazione 2D, profumeria e stop motion tattile.",
    marketsHubTitle: "Mercati Internazionali",
    marketsHubSubtitle:
      "Come collaboriamo con brand a Milano, Parigi, Londra, New York, Dubai e in tutta Europa.",
    readArticle: "Leggi l’Articolo",
    exploreService: "Scopri il Servizio",
    exploreCase: "Apri Caso Studio",
    exploreMarket: "Esplora Mercato",
  },
  ar: {
    directoryKicker: "الدليل العالمي",
    directoryTitle: "الخدمات والمقالات والأسواق",
    directorySubtitle:
      "استكشف تخصصاتنا ومقالاتنا ودراسات الأعمال والتعاون الدولي.",
    servicesLabel: "صفحات الخدمات",
    insightsLabel: "المجلة التحريرية",
    workLabel: "دراسات الأعمال",
    marketsLabel: "الأسواق الدولية",
    viewAllServices: "عرض كافة الخدمات",
    viewAllInsights: "قراءة المقالات",
    viewAllWork: "عرض دراسات الأعمال",
    viewAllMarkets: "استكشاف الأسواق الدولية",
    homeBreadcrumb: "الرئيسية",
    backToStudioHome: "العودة إلى الرئيسية",
    needSolvedFallback: "التحدي والحل الإبداعي",
    scopeHeading: "نطاق التسليمات",
    processHeading: "خطوات العمل",
    faqHeading: "الأسئلة الشائعة",
    relatedServicesHeading: "خدمات ذات صلة",
    relatedWorkHeading: "أعمال مختارة",
    relatedInsightsHeading: "مقالات مقترحة",
    readingTimeSuffix: "دقائق قراءة",
    keyTakeawaysTitle: "أبرز النقاط",
    objectiveLabel: "هدف المشروع",
    creativeApproachLabel: "المنهج الإبداعي",
    productionProcessLabel: "مسار الإنتاج",
    disciplinesLabel: "التخصصات المطبقة",
    collaborationNoteTitle: "آلية التعاون الدولي عن بُعد",
    priorityServicesTitle: "الخدمات ذات الأولوية لهذا السوق",
    requestQuoteCta: "اطلب عرض سعر لهذا النطاق",
    openLiveInquiry: "تواصل عبر واتساب",
    languageBannerTitle: "هل تفضل تصفح الموقع بلغتك؟",
    languageBannerSwitch: "تبديل اللغة",
    languageBannerDismiss: "البقاء هنا",
    servicesHubTitle: "الخدمات الإبداعية الشاملة 360°",
    servicesHubSubtitle:
      "صفحات تفصيلية للاستراتيجية، الهوية البصرية، إدارة التواصل الاجتماعي، التصميم الرقمي، الرسوم المتحركة والـStop Motion.",
    insightsHubTitle: "المجلة التحريرية — الإبداع والفخامة",
    insightsHubSubtitle:
      "مقالات متخصصة حول بناء علامات الأزياء والجمال والضيافة بمعايير عالمية.",
    workHubTitle: "دراسات الأعمال والمشاريع المختارة",
    workHubSubtitle:
      "تحليل تفصيلي لمشاريع الأزياء، الرسوم التوضيحية للضيافة، العطور وإنتاج Stop Motion.",
    marketsHubTitle: "الأسواق العالمية والتعاون الدولي",
    marketsHubSubtitle:
      "كيف يتعاون استوديو EN EDITIONS مع العلامات في دبي وإسطنبول ولندن ونيويورك وميلانو وباريس وأوروبا.",
    readArticle: "اقرأ المقال",
    exploreService: "تفاصيل الخدمة",
    exploreCase: "عرض الدراسة",
    exploreMarket: "استكشف السوق",
  },
  fr: {
    directoryKicker: "INDEX ÉDITORIAL",
    directoryTitle: "Services, Journal & Marchés",
    directorySubtitle:
      "Expertises créatives, essais, études de cas et marchés internationaux.",
    servicesLabel: "Services",
    insightsLabel: "Editorial Journal",
    workLabel: "Études de Cas",
    marketsLabel: "Marchés Mondiaux",
    viewAllServices: "Tous les Services",
    viewAllInsights: "Lire le Journal",
    viewAllWork: "Voir les Projets",
    viewAllMarkets: "Marchés Internationaux",
    homeBreadcrumb: "Accueil Studio",
    backToStudioHome: "Retour à l’Accueil",
    needSolvedFallback: "Enjeu Stratégique",
    scopeHeading: "Périmètre des Livrables",
    processHeading: "Méthodologie",
    faqHeading: "Questions Fréquentes",
    relatedServicesHeading: "Services Associés",
    relatedWorkHeading: "Études de Cas Sélectionnées",
    relatedInsightsHeading: "Lectures Complémentaires",
    readingTimeSuffix: "min de lecture",
    keyTakeawaysTitle: "Points Essentiels",
    objectiveLabel: "Objectif du Projet",
    creativeApproachLabel: "Approche Créative",
    productionProcessLabel: "Processus de Production",
    disciplinesLabel: "Disciplines Mobilisées",
    collaborationNoteTitle: "Modèle de Collaboration Internationale",
    priorityServicesTitle: "Expertises Prioritaires pour ce Marché",
    requestQuoteCta: "Demander un Devis sur ce Périmètre",
    openLiveInquiry: "Échanger sur WhatsApp",
    languageBannerTitle: "Souhaitez-vous consulter EN EDITIONS dans votre langue ?",
    languageBannerSwitch: "Changer de Langue",
    languageBannerDismiss: "Rester Ici",
    servicesHubTitle: "Expertises Créatives 360°",
    servicesHubSubtitle:
      "Stratégie de marque, identité visuelle, direction artistique, réseaux sociaux, animation, stop motion et web.",
    insightsHubTitle: "Editorial Journal — Direction Artistique & Luxe",
    insightsHubSubtitle:
      "Essais et méthodes pour bâtir des marques durables en mode, beauté, parfumerie et hôtellerie.",
    workHubTitle: "Études de Cas & Savoir-Faire",
    workHubSubtitle:
      "Plongée dans nos directions artistiques mode, hôtellerie illustrée, parfums et stop motion.",
    marketsHubTitle: "Marchés Internationaux",
    marketsHubSubtitle:
      "Notre modèle de collaboration internationale entre Istanbul, Paris, Milan, Londres, New York et Dubaï.",
    readArticle: "Lire l’Article",
    exploreService: "Explorer le Service",
    exploreCase: "Voir l’Étude",
    exploreMarket: "Explorer le Marché",
  },
  de: {
    directoryKicker: "VERZEICHNIS",
    directoryTitle: "Leistungen, Journal & Märkte",
    directorySubtitle:
      "Kreativleistungen, Essays, Case Studies und internationale Märkte.",
    servicesLabel: "Leistungen",
    insightsLabel: "Editorial Journal",
    workLabel: "Case Studies",
    marketsLabel: "Internationale Märkte",
    viewAllServices: "Alle Leistungsseiten",
    viewAllInsights: "Zum Journal",
    viewAllWork: "Alle Case Studies",
    viewAllMarkets: "Internationale Märkte",
    homeBreadcrumb: "Studio Startseite",
    backToStudioHome: "Zurück zur Startseite",
    needSolvedFallback: "Strategischer Mehrwert",
    scopeHeading: "Leistungsumfang",
    processHeading: "Kreativer Ablauf",
    faqHeading: "Häufige Fragen",
    relatedServicesHeading: "Verwandte Leistungen",
    relatedWorkHeading: "Passende Case Studies",
    relatedInsightsHeading: "Weitere Journal-Beiträge",
    readingTimeSuffix: "Min. Lesezeit",
    keyTakeawaysTitle: "Zentrale Erkenntnisse",
    objectiveLabel: "Projektziel",
    creativeApproachLabel: "Kreativer Ansatz",
    productionProcessLabel: "Produktionsprozess",
    disciplinesLabel: "Eingesetzte Disziplinen",
    collaborationNoteTitle: "Internationale Zusammenarbeit",
    priorityServicesTitle: "Priorisierte Leistungen für Diesen Markt",
    requestQuoteCta: "Individuelles Angebot Anfragen",
    openLiveInquiry: "Direkt per WhatsApp",
    languageBannerTitle: "Möchten Sie EN EDITIONS in Ihrer Sprache lesen?",
    languageBannerSwitch: "Sprache Wechseln",
    languageBannerDismiss: "Hier Bleiben",
    servicesHubTitle: "Spezialisierte 360°-Kreativleistungen",
    servicesHubSubtitle:
      "Detailseiten zu Markenstrategie, visueller Identität, Art Direction, Social Media, Animation, Stop Motion und Webdesign.",
    insightsHubTitle: "Editorial Journal — Art Direction & Markenführung",
    insightsHubSubtitle:
      "Fachbeiträge über Mode-, Beauty-, Hospitality- und Luxus-Kommunikation im internationalen Vergleich.",
    workHubTitle: "Ausgewählte Case Studies",
    workHubSubtitle:
      "Hintergründe zu Modekampagnen, 2D-Hospitality-Illustration, Duftinszenierung und Tabletop Stop Motion.",
    marketsHubTitle: "Globale Märkte",
    marketsHubSubtitle:
      "Grenzüberschreitende Zusammenarbeit mit Marken in DACH, Europa, London, New York, Mailand, Paris und Dubai.",
    readArticle: "Beitrag Lesen",
    exploreService: "Leistung Ansehen",
    exploreCase: "Case Study Öffnen",
    exploreMarket: "Markt Entdecken",
  },
  es: {
    directoryKicker: "ÍNDICE GLOBAL",
    directoryTitle: "Servicios, Journal y Mercados",
    directorySubtitle:
      "Disciplinas creativas, ensayos editoriales, casos y mercados internacionales.",
    servicesLabel: "Servicios",
    insightsLabel: "Editorial Journal",
    workLabel: "Casos de Estudio",
    marketsLabel: "Mercados Globales",
    viewAllServices: "Ver Todos los Servicios",
    viewAllInsights: "Leer Journal",
    viewAllWork: "Ver Casos de Estudio",
    viewAllMarkets: "Mercados Internacionales",
    homeBreadcrumb: "Inicio",
    backToStudioHome: "Volver al Inicio",
    needSolvedFallback: "Necesidad Estratégica",
    scopeHeading: "Alcance de Entregables",
    processHeading: "Flujo Creativo",
    faqHeading: "Preguntas Frecuentes",
    relatedServicesHeading: "Servicios Relacionados",
    relatedWorkHeading: "Casos de Estudio Relacionados",
    relatedInsightsHeading: "Lecturas del Journal",
    readingTimeSuffix: "min lectura",
    keyTakeawaysTitle: "Claves Editoriales",
    objectiveLabel: "Objetivo del Proyecto",
    creativeApproachLabel: "Enfoque Creativo",
    productionProcessLabel: "Proceso de Producción",
    disciplinesLabel: "Disciplinas Aplicadas",
    collaborationNoteTitle: "Modelo de Colaboración Internacional",
    priorityServicesTitle: "Servicios Prioritarios para Este Mercado",
    requestQuoteCta: "Solicitar Propuesta para Este Alcance",
    openLiveInquiry: "Hablar por WhatsApp",
    languageBannerTitle: "¿Prefieres ver EN EDITIONS en tu idioma?",
    languageBannerSwitch: "Cambiar Idioma",
    languageBannerDismiss: "Seguir Aquí",
    servicesHubTitle: "Servicios Creativos 360° Especializados",
    servicesHubSubtitle:
      "Estrategia de marca, identidad visual, redes sociales, dirección artística, animación, stop motion y diseño web.",
    insightsHubTitle: "Editorial Journal — Dirección Creativa y Lujo",
    insightsHubSubtitle:
      "Ensayos prácticos sobre identidad de lujo, redes editoriales, stop motion y producción visual.",
    workHubTitle: "Casos de Estudio Seleccionados",
    workHubSubtitle:
      "Recorrido por nuestras direcciones de moda, ilustración hotelera, perfumería y stop motion físico.",
    marketsHubTitle: "Mercados Internacionales",
    marketsHubSubtitle:
      "Colaboración creativa remota con marcas de Europa, Estambul, Londres, Nueva York, Milán, París y Dubái.",
    readArticle: "Leer Artículo",
    exploreService: "Ver Servicio",
    exploreCase: "Ver Caso",
    exploreMarket: "Explorar Mercado",
  },
};
