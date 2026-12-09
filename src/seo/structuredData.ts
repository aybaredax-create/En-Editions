import { LOCALE_META, SUPPORTED_LOCALES, TRANSLATIONS, type Locale } from "../i18n";

export function buildSchemaOrgGraph(origin: string, locale: Locale) {
  const t = TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];
  const cleanOrigin = origin.replace(/\/+$/, "");
  const pageUrl = `${cleanOrigin}/${locale}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${cleanOrigin}/#organization`,
        name: "EN EDITIONS",
        alternateName: "EN EDITIONS BY EDA",
        url: `${cleanOrigin}/tr/`,
        founder: {
          "@type": "Person",
          name: "Eda",
          jobTitle: "Founder & Creative Director",
          description: t.studioIntro.biography,
        },
        sameAs: ["https://www.instagram.com/eneditions/"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+905439336916",
          contactType: "customer service",
          availableLanguage: [
            "Turkish",
            "English",
            "Arabic",
            "French",
            "German",
            "Spanish",
            "Italian",
          ],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${cleanOrigin}/#service`,
        name: "EN EDITIONS BY EDA",
        description: t.seo.description,
        url: pageUrl,
        provider: { "@id": `${cleanOrigin}/#organization` },
        areaServed: "Worldwide",
        serviceType: t.creativeWorld.services.map((s) => s.title),
      },
      {
        "@type": "WebSite",
        "@id": `${cleanOrigin}/#website`,
        url: `${cleanOrigin}/tr/`,
        name: "EN EDITIONS BY EDA",
        inLanguage: SUPPORTED_LOCALES.map((l) => LOCALE_META[l].hreflang),
        publisher: { "@id": `${cleanOrigin}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.seo.title,
        description: t.seo.description,
        inLanguage: meta.hreflang,
        isPartOf: { "@id": `${cleanOrigin}/#website` },
        about: { "@id": `${cleanOrigin}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "EN EDITIONS",
            item: `${cleanOrigin}/tr/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: meta.nativeName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        name: "YOGA MAT TÜRKİYE",
        url: "https://yoga-mat-turkiye-byeda.vercel.app/",
        creator: { "@id": `${cleanOrigin}/#organization` },
      },
      {
        "@type": "CreativeWork",
        name: "POİMİO",
        url: "https://poimio-website.vercel.app/",
        creator: { "@id": `${cleanOrigin}/#organization` },
      },
    ],
  };
}
