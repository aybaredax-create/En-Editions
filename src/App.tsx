import { Component, useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { LOCALE_META, TRANSLATIONS, type Locale } from "./i18n";
import { buildLocalizedRoute, parseStudioRoute } from "./seo/routes";
import { buildSchemaOrgGraph, resolveRouteMetadata } from "./seo/structuredData";
import type { ParsedStudioRoute } from "./seo/types";
import { trackEvent } from "./utils/analytics";
import { jazzAudio } from "./utils/jazzAudio";
import { TopBar } from "./components/TopBar";
import { HeroAndManifesto } from "./components/HeroAndManifesto";
import { ManifestoMediaStrip } from "./components/ManifestoMediaStrip";
import { CreativeWorldSection } from "./components/CreativeWorldSection";
import { WorkshopResearchSection } from "./components/WorkshopResearchSection";
import { SelectedWorkSection } from "./components/SelectedWorkSection";
import { SignaturePhoneGallery } from "./components/SignaturePhoneGallery";
import { OurWorkSection } from "./components/OurWorkSection";
import { AboutPackagesSection } from "./components/AboutPackagesSection";
import { StatsStripSection } from "./components/StatsStripSection";
import { GlobalDiscoveryBand } from "./components/GlobalDiscoveryBand";
import { ServiceDetailView } from "./components/ServiceDetailView";
import { InsightsView } from "./components/InsightsView";
import { WorkCaseView } from "./components/WorkCaseView";
import { MarketPageView } from "./components/MarketPageView";
import { LanguageSuggestionBanner } from "./components/LanguageSuggestionBanner";
import { ProjectStartModal } from "./components/ProjectStartModal";
import { ElinAssistant } from "./components/ElinAssistant";
import { VisualWorldAndContact } from "./components/VisualWorldAndContact";
import { NotFoundView } from "./components/NotFoundView";

class StudioErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#161621] text-[#FAF6EE] flex flex-col items-center justify-center p-6 text-center space-y-4">
          <h1 className="font-editorial text-4xl">EN EDITIONS</h1>
          <p className="text-sm text-[#D4CFC6]/75">
            Sayfayı yenileyin veya WhatsApp üzerinden (+90 543 933 69 16) bize ulaşın.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const SOUND_SESSION_KEY = "en_editions_sound_on";

export default function App() {
  const [route, setRoute] = useState<ParsedStudioRoute>(() =>
    parseStudioRoute(typeof window !== "undefined" ? window.location.pathname : "/tr/")
  );
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [projectModalOpen, setProjectModalOpen] = useState<boolean>(false);
  const [selectedPackageNote, setSelectedPackageNote] = useState<string | null>(
    null
  );
  const [activeServiceId, setActiveServiceId] = useState<string>(
    "marka-kimligi-gorsel-sistem"
  );

  const locale = route.locale;
  const t = TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseStudioRoute(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const origin = window.location.origin;
    const routeMeta = resolveRouteMetadata(origin, route);

    document.documentElement.lang = meta.hreflang;
    document.documentElement.dir = meta.dir;
    document.title = routeMeta.title;

    const setMetaTag = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMetaTag('meta[name="description"]', "content", routeMeta.description);
    setMetaTag('meta[property="og:title"]', "content", routeMeta.ogTitle);
    setMetaTag('meta[property="og:description"]', "content", routeMeta.ogDescription);
    setMetaTag('meta[property="og:url"]', "content", routeMeta.canonicalUrl);
    setMetaTag('meta[property="og:locale"]', "content", meta.hreflang);
    setMetaTag('meta[property="og:site_name"]', "content", "EN EDITIONS");
    setMetaTag('meta[name="twitter:title"]', "content", routeMeta.ogTitle);
    setMetaTag('meta[name="twitter:description"]', "content", routeMeta.ogDescription);
    setMetaTag('link[rel="canonical"]', "href", routeMeta.canonicalUrl);

    const schemaScriptId = "en-editions-jsonld";
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = schemaScriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildSchemaOrgGraph(origin, locale, route));

    if (route.kind === "service" && route.slug) {
      trackEvent("service_page_view", { slug: route.slug, locale });
    } else if (route.kind === "insight" && route.slug) {
      trackEvent("insight_read", { slug: route.slug, locale });
    } else if (route.kind === "work" && route.slug) {
      trackEvent("work_case_view", { slug: route.slug, locale });
    } else if (route.kind === "market" && route.slug) {
      trackEvent("market_page_view", { slug: route.slug, locale });
    }
  }, [route, locale, meta]);

  useEffect(() => {
    return () => {
      jazzAudio.stop();
    };
  }, []);

  const navigateToPath = (fullPathWithOptionalHash: string) => {
    const [rawPath, hashPart] = fullPathWithOptionalHash.split("#");
    const parsed = parseStudioRoute(rawPath || "/");
    setRoute(parsed);

    const targetUrl = hashPart ? `${rawPath}#${hashPart}` : rawPath;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, "", targetUrl);
    }

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectLocale = (next: Locale) => {
    trackEvent("language_select", { locale: next, sub_path: route.subPath || "home" });
    const targetPath = buildLocalizedRoute(next, route.subPath);
    navigateToPath(targetPath);
  };

  const handleToggleSound = () => {
    if (soundOn) {
      jazzAudio.stop();
      setSoundOn(false);
      trackEvent("sound_toggle", { enabled: false });
      try {
        sessionStorage.setItem(SOUND_SESSION_KEY, "0");
      } catch {
        // ignore
      }
    } else {
      const started = jazzAudio.start();
      setSoundOn(started);
      trackEvent("sound_toggle", { enabled: started });
      try {
        sessionStorage.setItem(SOUND_SESSION_KEY, started ? "1" : "0");
      } catch {
        // ignore
      }
    }
  };

  const handleSelectPackageForContact = (summary: string) => {
    setSelectedPackageNote(summary);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    } else {
      navigateToPath(`${buildLocalizedRoute(locale)}#contact`);
    }
  };

  const handleSelectDisciplineFromMarquee = (serviceId: string) => {
    setActiveServiceId(serviceId);
    if (route.kind !== "home") {
      navigateToPath(`${buildLocalizedRoute(locale)}#creative-world`);
      return;
    }
    const section = document.getElementById("creative-world");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderPrimaryView = () => {
    if (!route.isKnownRoute || route.kind === "not-found") {
      return (
        <NotFoundView
          t={t}
          locale={locale}
          onGoHome={() => navigateToPath(buildLocalizedRoute(locale))}
        />
      );
    }

    if (route.kind === "services-hub" || route.kind === "service") {
      return (
        <>
          <ServiceDetailView
            locale={locale}
            t={t}
            slug={route.slug}
            onNavigate={navigateToPath}
            onOpenInquiry={handleSelectPackageForContact}
          />
          <VisualWorldAndContact
            t={t}
            locale={locale}
            currentSubPath={route.subPath}
            onSelectLocale={handleSelectLocale}
            onNavigate={navigateToPath}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            selectedPackageNote={selectedPackageNote}
          />
        </>
      );
    }

    if (route.kind === "insights-hub" || route.kind === "insight") {
      return (
        <>
          <InsightsView
            locale={locale}
            slug={route.slug}
            onNavigate={navigateToPath}
            onOpenInquiry={handleSelectPackageForContact}
          />
          <VisualWorldAndContact
            t={t}
            locale={locale}
            currentSubPath={route.subPath}
            onSelectLocale={handleSelectLocale}
            onNavigate={navigateToPath}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            selectedPackageNote={selectedPackageNote}
          />
        </>
      );
    }

    if (route.kind === "work-hub" || route.kind === "work") {
      return (
        <>
          <WorkCaseView
            locale={locale}
            slug={route.slug}
            onNavigate={navigateToPath}
            onOpenInquiry={handleSelectPackageForContact}
          />
          <VisualWorldAndContact
            t={t}
            locale={locale}
            currentSubPath={route.subPath}
            onSelectLocale={handleSelectLocale}
            onNavigate={navigateToPath}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            selectedPackageNote={selectedPackageNote}
          />
        </>
      );
    }

    if (route.kind === "markets-hub" || route.kind === "market") {
      return (
        <>
          <MarketPageView
            locale={locale}
            slug={route.slug}
            onNavigate={navigateToPath}
            onOpenInquiry={handleSelectPackageForContact}
          />
          <VisualWorldAndContact
            t={t}
            locale={locale}
            currentSubPath={route.subPath}
            onSelectLocale={handleSelectLocale}
            onNavigate={navigateToPath}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            selectedPackageNote={selectedPackageNote}
          />
        </>
      );
    }

    return (
      <main className="flex-1">
        <HeroAndManifesto t={t} />
        <ManifestoMediaStrip
          t={t}
          locale={locale}
          onPauseAmbientSound={() => {
            if (soundOn) {
              jazzAudio.stop();
              setSoundOn(false);
            }
          }}
        />
        <CreativeWorldSection
          t={t}
          locale={locale}
          activeServiceId={activeServiceId}
          onSelectService={setActiveServiceId}
          onInquireDiscipline={(discipline) =>
            handleSelectPackageForContact(discipline)
          }
          onNavigate={navigateToPath}
        />
        <WorkshopResearchSection
          t={t}
          locale={locale}
          onInquire={(topic) => handleSelectPackageForContact(topic)}
          onNavigate={navigateToPath}
        />
        <SelectedWorkSection
          t={t}
          locale={locale}
          onNavigate={navigateToPath}
        />
        <SignaturePhoneGallery t={t} />
        <OurWorkSection t={t} />
        <AboutPackagesSection
          t={t}
          onSelectForContact={handleSelectPackageForContact}
        />
        <StatsStripSection t={t} locale={locale} />
        <GlobalDiscoveryBand locale={locale} onNavigate={navigateToPath} />
        <VisualWorldAndContact
          t={t}
          locale={locale}
          currentSubPath={route.subPath}
          onSelectLocale={handleSelectLocale}
          onNavigate={navigateToPath}
          soundOn={soundOn}
          onToggleSound={handleToggleSound}
          selectedPackageNote={selectedPackageNote}
        />
      </main>
    );
  };

  return (
    <StudioErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div
          dir={meta.dir}
          className="min-h-screen flex flex-col bg-[#161621] text-[#FAF6EE] overflow-x-clip"
        >
          <TopBar
            t={t}
            locale={locale}
            currentSubPath={route.subPath}
            onSelectLocale={handleSelectLocale}
            onNavigate={navigateToPath}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            onOpenProjectStart={() => setProjectModalOpen(true)}
            onSelectDiscipline={handleSelectDisciplineFromMarquee}
          />

          {renderPrimaryView()}

          <ProjectStartModal
            open={projectModalOpen}
            t={t}
            onClose={() => setProjectModalOpen(false)}
            onSelectForContact={handleSelectPackageForContact}
          />

          <LanguageSuggestionBanner
            currentLocale={locale}
            onAcceptLocale={handleSelectLocale}
          />

          <ElinAssistant t={t} locale={locale} />
        </div>
      </MotionConfig>
    </StudioErrorBoundary>
  );
}
