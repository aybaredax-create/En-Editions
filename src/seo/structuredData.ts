import { LOCALE_META, SUPPORTED_LOCALES, TRANSLATIONS, type Locale } from "../i18n";
import { LIVE_WEBSITES } from "../data/studioData";

export function buildSchemaOrgGraph(origin: string, locale: Locale) {
  const t = TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];
  const cleanOrigin = origin.replace(/\/+$/, "");
  const pageUrl = `${cleanOrigin}/${locale}/`;

  const serviceEntities = t.creativeWorld.services.map((service) => ({
    "@type": "Service",
    "@id": `${pageUrl}#service-${service.id}`,
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    provider: { "@id": `${cleanOrigin}/#organization` },
    areaServed: "Worldwide",
  }));

  const selectedCreativeWorks = t.selectedWork.cases.map((item) => ({
    "@type": "CreativeWork",
    "@id": `${pageUrl}#work-${item.id}`,
    name: item.title,
    description: item.description,
    genre: item.category,
    creator: { "@id": `${cleanOrigin}/#organization` },
    inLanguage: meta.hreflang,
  }));

  const websiteCreativeWorks = LIVE_WEBSITES.map((site, idx) => ({
    "@type": "CreativeWork",
    "@id": `${pageUrl}#web-${site.id}`,
    name: `${t.liveWebsites.title} 0${idx + 1}`,
    url: site.embedSource,
    creator: { "@id": `${cleanOrigin}/#organization` },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${cleanOrigin}/#organization`,
        name: "EN EDITIONS",
        alternateName: "EN EDITIONS by Eda",
        url: `${cleanOrigin}/tr/`,
        description: t.hero.servicesLine,
        founder: {
          "@type": "Person",
          name: "Eda Nur",
          description: t.footer.shortBio,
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
        name: "EN EDITIONS by Eda",
        description: t.seo.description,
        url: pageUrl,
        provider: { "@id": `${cleanOrigin}/#organization` },
        areaServed: "Worldwide",
        serviceType: t.creativeWorld.services.map((s) => s.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.packages.title,
          itemListElement: t.packages.tiers.map((pkg, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            name: `${pkg.editorialTitle} — ${pkg.name}`,
            description: `${pkg.subtitle} (${pkg.deliverables.join(", ")})`,
          })),
        },
      },
      ...serviceEntities,
      ...selectedCreativeWorks,
      ...websiteCreativeWorks,
      {
        "@type": "WebSite",
        "@id": `${cleanOrigin}/#website`,
        url: `${cleanOrigin}/tr/`,
        name: "EN EDITIONS by Eda",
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
    ],
  };
}
