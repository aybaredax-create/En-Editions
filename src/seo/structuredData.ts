import { LOCALE_META, SUPPORTED_LOCALES, TRANSLATIONS, type Locale } from "../i18n";
import { LIVE_WEBSITES, STUDIO_EMAIL } from "../data/studioData";
import { findInsightBySlug } from "./data/insightsData";
import { findServiceBySlug, SEO_SERVICES } from "./data/servicesData";
import { findMarketBySlug, findWorkBySlug } from "./data/workAndMarketsData";
import { buildLocalizedRoute } from "./routes";
import type { ParsedStudioRoute } from "./types";

export interface RouteSeoMetadata {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  canonicalUrl: string;
  ogImage?: string;
}

export function resolveRouteMetadata(
  origin: string,
  route: ParsedStudioRoute
): RouteSeoMetadata {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const locale = route.locale;
  const t = TRANSLATIONS[locale];
  const canonicalUrl = `${cleanOrigin}${buildLocalizedRoute(locale, route.subPath)}`;

  if (!route.isKnownRoute || route.kind === "not-found") {
    return {
      title: t.seo.notFoundTitle,
      description: t.seo.notFoundDescription,
      ogTitle: t.seo.notFoundTitle,
      ogDescription: t.seo.notFoundDescription,
      canonicalUrl,
    };
  }

  if (route.kind === "service" && route.slug) {
    const svc = findServiceBySlug(route.slug);
    if (svc) {
      return {
        title: svc.seoTitle[locale],
        description: svc.seoDescription[locale],
        ogTitle: svc.seoTitle[locale],
        ogDescription: svc.seoDescription[locale],
        canonicalUrl,
        ogImage: `${cleanOrigin}${svc.previewImage}`,
      };
    }
  }

  if (route.kind === "insight" && route.slug) {
    const art = findInsightBySlug(route.slug);
    if (art) {
      return {
        title: art.seoTitle[locale],
        description: art.seoDescription[locale],
        ogTitle: art.seoTitle[locale],
        ogDescription: art.seoDescription[locale],
        canonicalUrl,
        ogImage: `${cleanOrigin}${art.coverImage}`,
      };
    }
  }

  if (route.kind === "work" && route.slug) {
    const work = findWorkBySlug(route.slug);
    if (work) {
      return {
        title: work.seoTitle[locale],
        description: work.seoDescription[locale],
        ogTitle: work.seoTitle[locale],
        ogDescription: work.seoDescription[locale],
        canonicalUrl,
        ogImage: `${cleanOrigin}${work.images[0]}`,
      };
    }
  }

  if (route.kind === "market" && route.slug) {
    const mkt = findMarketBySlug(route.slug);
    if (mkt) {
      return {
        title: mkt.seoTitle[locale],
        description: mkt.seoDescription[locale],
        ogTitle: mkt.seoTitle[locale],
        ogDescription: mkt.seoDescription[locale],
        canonicalUrl,
      };
    }
  }

  if (route.kind === "services-hub") {
    const title = `${t.creativeWorld.title} | EN EDITIONS`;
    return {
      title,
      description: t.creativeWorld.subtitle,
      ogTitle: title,
      ogDescription: t.creativeWorld.subtitle,
      canonicalUrl,
    };
  }

  if (route.kind === "insights-hub") {
    const title = `Editorial Journal | EN EDITIONS`;
    return {
      title,
      description: t.seo.description,
      ogTitle: title,
      ogDescription: t.seo.description,
      canonicalUrl,
    };
  }

  if (route.kind === "work-hub") {
    const title = `${t.selectedWork.title} | EN EDITIONS`;
    return {
      title,
      description: t.selectedWork.subtitle,
      ogTitle: title,
      ogDescription: t.selectedWork.subtitle,
      canonicalUrl,
    };
  }

  if (route.kind === "markets-hub") {
    const title = `Global Creative Markets | EN EDITIONS`;
    return {
      title,
      description: t.seo.description,
      ogTitle: title,
      ogDescription: t.seo.description,
      canonicalUrl,
    };
  }

  return {
    title: t.seo.title,
    description: t.seo.description,
    ogTitle: t.seo.ogTitle,
    ogDescription: t.seo.ogDescription,
    canonicalUrl,
  };
}

export function buildSchemaOrgGraph(
  origin: string,
  locale: Locale,
  route?: ParsedStudioRoute
) {
  const t = TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];
  const cleanOrigin = origin.replace(/\/+$/, "");
  const activeRoute: ParsedStudioRoute = route ?? {
    locale,
    kind: "home",
    isRoot: false,
    isKnownRoute: true,
    subPath: "",
  };

  const pageUrl = `${cleanOrigin}${buildLocalizedRoute(locale, activeRoute.subPath)}`;
  const routeMeta = resolveRouteMetadata(cleanOrigin, activeRoute);

  const organizationEntity = {
    "@type": "Organization",
    "@id": `${cleanOrigin}/#organization`,
    name: "EN EDITIONS",
    alternateName: ["EN EDITIONS by Eda", "EN EDITION"],
    url: `${cleanOrigin}/${locale}/`,
    description: t.seo.description,
    founder: {
      "@type": "Person",
      name: "Eda Aybar",
      alternateName: "Eda Nur Aybar",
      description: t.footer.shortBio,
    },
    knowsAbout: [
      "Advertising & Campaigns",
      "Creative Direction",
      "Art Direction",
      "Visual Communication",
      "Brand Identity",
      "Visual System Design",
      "Graphic Design",
      "Illustration",
      "2D & 3D Animation",
      "Motion Graphics",
      "Stop Motion",
      "Photography & Cinematography",
      "Digital Production",
      "Creative Research",
      "Workshops",
      "Digital Experiences",
    ],
    sameAs: ["https://www.instagram.com/eneditions/"],
    email: STUDIO_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+905439336916",
      email: STUDIO_EMAIL,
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
  };

  const professionalServiceEntity = {
    "@type": "ProfessionalService",
    "@id": `${cleanOrigin}/#service`,
    additionalType: "https://schema.org/AdvertisingAgency",
    name: "EN EDITIONS",
    alternateName: ["EN EDITIONS by Eda", "EN EDITION"],
    description: t.seo.description,
    url: `${cleanOrigin}/${locale}/`,
    provider: { "@id": `${cleanOrigin}/#organization` },
    areaServed: "Worldwide",
    serviceType: SEO_SERVICES.map((s) => s.title[locale]),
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
  };

  const websiteEntity = {
    "@type": "WebSite",
    "@id": `${cleanOrigin}/#website`,
    url: `${cleanOrigin}/tr/`,
    name: "EN EDITIONS",
    alternateName: ["EN EDITIONS by Eda", "EN EDITION"],
    inLanguage: SUPPORTED_LOCALES.map((l) => LOCALE_META[l].hreflang),
    publisher: { "@id": `${cleanOrigin}/#organization` },
  };

  const breadcrumbs: Array<{ name: string; item: string }> = [
    { name: "EN EDITIONS", item: `${cleanOrigin}/${locale}/` },
  ];

  const extraNodes: Array<Record<string, unknown>> = [];

  if (activeRoute.kind === "home") {
    for (const service of t.creativeWorld.services) {
      extraNodes.push({
        "@type": "Service",
        "@id": `${pageUrl}#service-${service.id}`,
        name: service.title,
        description: service.summary,
        serviceType: service.title,
        provider: { "@id": `${cleanOrigin}/#organization` },
        areaServed: "Worldwide",
      });
    }
    for (const item of t.selectedWork.cases) {
      extraNodes.push({
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work-${item.id}`,
        name: item.title,
        description: item.description,
        genre: item.category,
        creator: { "@id": `${cleanOrigin}/#organization` },
        inLanguage: meta.hreflang,
      });
    }
    LIVE_WEBSITES.forEach((site, idx) => {
      extraNodes.push({
        "@type": "CreativeWork",
        "@id": `${pageUrl}#web-${site.id}`,
        name: `${t.liveWebsites.title} 0${idx + 1}`,
        url: site.embedSource,
        creator: { "@id": `${cleanOrigin}/#organization` },
      });
    });
  } else if (activeRoute.kind === "services-hub") {
    breadcrumbs.push({
      name: t.creativeWorld.title,
      item: pageUrl,
    });
    extraNodes.push({
      "@type": "CollectionPage",
      "@id": `${pageUrl}#collection`,
      name: routeMeta.title,
      description: routeMeta.description,
      inLanguage: meta.hreflang,
    });
  } else if (activeRoute.kind === "service" && activeRoute.slug) {
    const svc = findServiceBySlug(activeRoute.slug);
    if (svc) {
      breadcrumbs.push({
        name: t.creativeWorld.title,
        item: `${cleanOrigin}/${locale}/services/`,
      });
      breadcrumbs.push({
        name: svc.title[locale],
        item: pageUrl,
      });
      extraNodes.push({
        "@type": "Service",
        "@id": `${pageUrl}#service-detail`,
        name: svc.h1[locale],
        serviceType: svc.title[locale],
        description: svc.seoDescription[locale],
        provider: { "@id": `${cleanOrigin}/#organization` },
        areaServed: "Worldwide",
        url: pageUrl,
      });
      if (svc.faqs.length > 0) {
        extraNodes.push({
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: svc.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question[locale],
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer[locale],
            },
          })),
        });
      }
    }
  } else if (activeRoute.kind === "insights-hub") {
    breadcrumbs.push({
      name: "Insights",
      item: pageUrl,
    });
    extraNodes.push({
      "@type": "CollectionPage",
      "@id": `${pageUrl}#collection`,
      name: routeMeta.title,
      description: routeMeta.description,
      inLanguage: meta.hreflang,
    });
  } else if (activeRoute.kind === "insight" && activeRoute.slug) {
    const art = findInsightBySlug(activeRoute.slug);
    if (art) {
      breadcrumbs.push({
        name: "Insights",
        item: `${cleanOrigin}/${locale}/insights/`,
      });
      breadcrumbs.push({
        name: art.title[locale],
        item: pageUrl,
      });
      extraNodes.push({
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: art.title[locale],
        description: art.seoDescription[locale],
        datePublished: art.publishDate,
        dateModified: art.publishDate,
        inLanguage: meta.hreflang,
        author: {
          "@type": "Person",
          name: "Eda Aybar",
          alternateName: "Eda Nur Aybar",
        },
        publisher: { "@id": `${cleanOrigin}/#organization` },
        mainEntityOfPage: pageUrl,
        image: `${cleanOrigin}${art.coverImage}`,
      });
    }
  } else if (activeRoute.kind === "work-hub") {
    breadcrumbs.push({
      name: t.selectedWork.title,
      item: pageUrl,
    });
  } else if (activeRoute.kind === "work" && activeRoute.slug) {
    const work = findWorkBySlug(activeRoute.slug);
    if (work) {
      breadcrumbs.push({
        name: t.selectedWork.title,
        item: `${cleanOrigin}/${locale}/work/`,
      });
      breadcrumbs.push({
        name: work.title[locale],
        item: pageUrl,
      });
      extraNodes.push({
        "@type": "CreativeWork",
        "@id": `${pageUrl}#creative-work`,
        name: work.title[locale],
        description: work.seoDescription[locale],
        genre: work.category[locale],
        creator: { "@id": `${cleanOrigin}/#organization` },
        inLanguage: meta.hreflang,
        image: work.images.map((img) => `${cleanOrigin}${img}`),
      });
    }
  } else if (activeRoute.kind === "markets-hub") {
    breadcrumbs.push({
      name: "Global Markets",
      item: pageUrl,
    });
  } else if (activeRoute.kind === "market" && activeRoute.slug) {
    const mkt = findMarketBySlug(activeRoute.slug);
    if (mkt) {
      breadcrumbs.push({
        name: "Global Markets",
        item: `${cleanOrigin}/${locale}/markets/`,
      });
      breadcrumbs.push({
        name: mkt.regionLabel[locale],
        item: pageUrl,
      });
      extraNodes.push({
        "@type": "WebPage",
        "@id": `${pageUrl}#market-webpage`,
        name: mkt.h1[locale],
        description: mkt.seoDescription[locale],
        inLanguage: meta.hreflang,
        about: { "@id": `${cleanOrigin}/#organization` },
      });
    }
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationEntity,
      professionalServiceEntity,
      websiteEntity,
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: routeMeta.title,
        description: routeMeta.description,
        inLanguage: meta.hreflang,
        isPartOf: { "@id": `${cleanOrigin}/#website` },
        about: { "@id": `${cleanOrigin}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: b.item,
        })),
      },
      ...extraNodes,
    ],
  };
}
