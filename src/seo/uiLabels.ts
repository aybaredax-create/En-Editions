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
    directoryKicker: "GLOBAL ARAMA & KEŞİF DİZİNİ",
    directoryTitle: "Uzmanlık Sayfaları, Editoryal Yayınlar ve Küresel Pazarlar",
    directorySubtitle:
      "Hizmet kapsamlarımızı, editoryal analizlerimizi, seçili vaka çalışmalarımızı ve uluslararası iş birliği yaklaşımımızı doğrudan inceleyin.",
    servicesLabel: "14 Uzmanlık Alanı",
    insightsLabel: "Editorial Journal",
    workLabel: "Vaka Çalışmaları",
    marketsLabel: "Global Pazarlar",
    viewAllServices: "Tüm Hizmet Sayfalarını Gör",
    viewAllInsights: "Tüm Yazıları Oku",
    viewAllWork: "Tüm Vaka Çalışmaları",
    viewAllMarkets: "Uluslararası Pazarlar",
    homeBreadcrumb: "Ana Sayfa",
    backToStudioHome: "Stüdyo Ana Sayfasına Dön",
    needSolvedFallback: "Marka İhtiyacı ve Çözüm",
    scopeHeading: "Çalışma Kapsamı",
    processHeading: "Üretim ve Süreç Adımları",
    faqHeading: "Sıkça Sorulan Sorular",
    relatedServicesHeading: "İlgili Uzmanlık Sayfaları",
    relatedWorkHeading: "Öne Çıkan Vaka Çalışmaları",
    relatedInsightsHeading: "Editorial Journal Okumaları",
    readingTimeSuffix: "dk okuma",
    keyTakeawaysTitle: "Öne Çıkan Çıkarımlar",
    objectiveLabel: "Proje Amacı",
    creativeApproachLabel: "Yaratıcı Yaklaşım",
    productionProcessLabel: "Üretim Süreci",
    disciplinesLabel: "Uygulanan Disiplinler",
    collaborationNoteTitle: "Uluslararası Çalışma Modeli",
    priorityServicesTitle: "Bu Pazar İçin Öncelikli Hizmetler",
    requestQuoteCta: "Proje ve Teklif Görüşmesi Başlat",
    openLiveInquiry: "WhatsApp Üzerinden Görüş",
    languageBannerTitle: "Bu sayfayı kendi dilinizde görüntülemek ister misiniz?",
    languageBannerSwitch: "Dile Geç",
    languageBannerDismiss: "Mevcut Dilde Kal",
    servicesHubTitle: "360° Yaratıcı Hizmetler ve Uzmanlık Alanları",
    servicesHubSubtitle:
      "Moda, güzellik, lüks yaşam ve yaratıcı markalar için strateji, sanat yönetimi, dijital tasarım, animasyon ve prodüksiyon çözümlerimizin her biri için ayrıntılı kapsam sayfaları.",
    insightsHubTitle: "Editorial Journal — Marka, Sanat Yönetimi ve Prodüksiyon",
    insightsHubSubtitle:
      "Markalaşma, sosyal medya görsel dili, lüks iletişim, stop motion zanaatı ve yaratıcı endüstri analizlerimiz.",
    workHubTitle: "Seçili Vaka Çalışmaları ve Görsel Etütler",
    workHubSubtitle:
      "EN EDITIONS yaratıcı yönetimi altında kurgulanan moda, otelcilik, parfümeri ve fiziksel stop motion prodüksiyonlarının arka planı.",
    marketsHubTitle: "Uluslararası Pazarlar ve Küresel İş Birliği",
    marketsHubSubtitle:
      "İstanbul merkezli bağımsız yaratıcı stüdyo yapımızla Londra, New York, Milano, Paris, Dubai ve Avrupa markalarıyla sınır ötesi ortaklık modeli.",
    readArticle: "Yazıyı Oku",
    exploreService: "Kapsamı İncele",
    exploreCase: "Vakayı İncele",
    exploreMarket: "Pazarı İncele",
  },
  en: {
    directoryKicker: "GLOBAL DIRECTORY & EDITORIAL INDEX",
    directoryTitle: "Dedicated Services, Insights, Case Studies & Global Markets",
    directorySubtitle:
      "Explore specialized creative service blueprints, editorial essays, selected work studies, and international collaboration hubs in one click.",
    servicesLabel: "14 Service Pages",
    insightsLabel: "Editorial Journal",
    workLabel: "Case Studies",
    marketsLabel: "Global Markets",
    viewAllServices: "View All Service Pages",
    viewAllInsights: "Explore Journal",
    viewAllWork: "Explore Case Studies",
    viewAllMarkets: "View International Markets",
    homeBreadcrumb: "Studio Home",
    backToStudioHome: "Back to Studio Home",
    needSolvedFallback: "Strategic Need & Solution",
    scopeHeading: "Scope of Deliverables",
    processHeading: "Creative Workflow",
    faqHeading: "Frequently Asked Questions",
    relatedServicesHeading: "Related Services",
    relatedWorkHeading: "Selected Case Studies",
    relatedInsightsHeading: "Further Reading from Insights",
    readingTimeSuffix: "min read",
    keyTakeawaysTitle: "Key Editorial Takeaways",
    objectiveLabel: "Project Objective",
    creativeApproachLabel: "Creative Direction & Craft",
    productionProcessLabel: "Production Workflow",
    disciplinesLabel: "Applied Disciplines",
    collaborationNoteTitle: "International Collaboration Standard",
    priorityServicesTitle: "Priority Services for This Market",
    requestQuoteCta: "Inquire About This Scope",
    openLiveInquiry: "Discuss via WhatsApp",
    languageBannerTitle: "Would you prefer viewing EN EDITIONS in your language?",
    languageBannerSwitch: "Switch Language",
    languageBannerDismiss: "Stay Here",
    servicesHubTitle: "14 Specialized 360° Creative Services",
    servicesHubSubtitle:
      "Deep-dive service pages covering brand strategy, luxury social media direction, visual identity, animation, tabletop stop motion, web engineering, and AI visual production.",
    insightsHubTitle: "Editorial Journal — Creative Direction, Luxury & Craft",
    insightsHubSubtitle:
      "In-depth essays on building enduring fashion, beauty, hospitality, and lifestyle brands globally.",
    workHubTitle: "Portfolio Case Studies & Visual Craft",
    workHubSubtitle:
      "Selected studies in seasonal fashion direction, hospitality illustration, fragrance staging, and tabletop stop motion.",
    marketsHubTitle: "Global Markets & International Studio Partnerships",
    marketsHubSubtitle:
      "How EN EDITIONS partners across Istanbul, London, New York, Milan, Paris, Dubai, and Europe seamlessly without local overhead.",
    readArticle: "Read Article",
    exploreService: "Explore Service",
    exploreCase: "View Case Study",
    exploreMarket: "Explore Market",
  },
  it: {
    directoryKicker: "INDICE GLOBALE & JOURNAL",
    directoryTitle: "Servizi Specializzati, Journal, Casi Studio e Mercati",
    directorySubtitle:
      "Approfondisci le discipline creative, i saggi editoriali, i progetti selezionati e le collaborazioni internazionali.",
    servicesLabel: "14 Pagine Servizi",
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
    servicesHubTitle: "14 Servizi Creativi 360° Specializzati",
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
    directoryKicker: "الدليل العالمي والمنشورات التحريرية",
    directoryTitle: "صفحات الخدمات والمقالات ودراسات الأعمال والأسواق الدولية",
    directorySubtitle:
      "استكشف تفاصيل تخصصاتنا الإبداعية، والمقالات التحريرية، ودراسات المشاريع، ونموذج التعاون الدولي عبر اللغات السبع.",
    servicesLabel: "14 خدمة متخصصة",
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
    servicesHubTitle: "14 خدمة إبداعية شاملة 360°",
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
    directoryKicker: "INDEX ÉDITORIAL & RÉPERTOIRE",
    directoryTitle: "Services Spécialisés, Journal, Études de Cas & Marchés",
    directorySubtitle:
      "Explorez nos expertises détaillées, analyses créatives, études de cas et pages dédiées aux marchés internationaux.",
    servicesLabel: "14 Services",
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
    servicesHubTitle: "14 Expertises Créatives 360°",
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
    directoryKicker: "GLOBALES VERZEICHNIS & JOURNAL",
    directoryTitle: "Spezialisierte Services, Insights, Case Studies & Märkte",
    directorySubtitle:
      "Entdecken Sie detaillierte Leistungsprofile, redaktionelle Essays, ausgewählte Case Studies und internationale Marktseiten.",
    servicesLabel: "14 Leistungen",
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
    servicesHubTitle: "14 Spezialisierte 360°-Kreativleistungen",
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
    directoryKicker: "ÍNDICE GLOBAL Y JOURNAL",
    directoryTitle: "Servicios Especializados, Artículos, Casos y Mercados",
    directorySubtitle:
      "Explora nuestras páginas de servicio detalladas, ensayos editoriales, casos de estudio y mercados internacionales.",
    servicesLabel: "14 Servicios",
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
    servicesHubTitle: "14 Servicios Creativos 360° Especializados",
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
