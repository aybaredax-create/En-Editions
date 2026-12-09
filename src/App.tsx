/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import {
  LOCALE_META,
  TRANSLATIONS,
  getLocaleFromPathname,
  type Locale,
} from "./i18n";
import { buildSchemaOrgGraph } from "./seo/structuredData";
import { trackEvent } from "./utils/analytics";
import { jazzAudio } from "./utils/jazzAudio";
import { TopBar } from "./components/TopBar";
import { HeroAndManifesto } from "./components/HeroAndManifesto";
import { CreativeWorldSection } from "./components/CreativeWorldSection";
import { SelectedWorkSection } from "./components/SelectedWorkSection";
import { SignaturePhoneGallery } from "./components/SignaturePhoneGallery";
import { OurWorkSection } from "./components/OurWorkSection";
import { AboutPackagesSection } from "./components/AboutPackagesSection";
import { ProjectStartModal } from "./components/ProjectStartModal";
import { EniAssistant } from "./components/EniAssistant";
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
        <div className="min-h-screen bg-[#0B0B0D] text-[#F6F5F1] flex flex-col items-center justify-center p-6 text-center space-y-4">
          <h1 className="font-editorial text-4xl">EN EDITIONS By Eda</h1>
          <p className="text-sm text-white/70">
            Please refresh the page or reach us directly on WhatsApp (+90 543 933 69 16).
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

const SOUND_SESSION_KEY = "en_editions_sound_on";

export default function App() {
  const initialRoute = getLocaleFromPathname(
    typeof window !== "undefined" ? window.location.pathname : "/tr/"
  );

  const [locale, setLocale] = useState<Locale>(initialRoute.locale);
  const [isNotFound, setIsNotFound] = useState<boolean>(!initialRoute.isKnownRoute);
  const [soundOn, setSoundOn] = useState<boolean>(false);
  const [projectModalOpen, setProjectModalOpen] = useState<boolean>(false);
  const [selectedPackageNote, setSelectedPackageNote] = useState<string | null>(
    null
  );

  const t = TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];

  // Sync browser back/forward navigation across localized URLs
  useEffect(() => {
    const onPopState = () => {
      const parsed = getLocaleFromPathname(window.location.pathname);
      setLocale(parsed.locale);
      setIsNotFound(!parsed.isKnownRoute);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Dynamically sync <html lang>, dir (RTL for Arabic), title, meta description, and Schema.org JSON-LD
  useEffect(() => {
    document.documentElement.lang = meta.hreflang;
    document.documentElement.dir = meta.dir;
    document.title = isNotFound ? t.seo.notFoundTitle : t.seo.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute(
        "content",
        isNotFound ? t.seo.notFoundDescription : t.seo.description
      );
    }

    const origin = window.location.origin;
    const schemaScriptId = "en-editions-jsonld";
    let scriptEl = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = schemaScriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildSchemaOrgGraph(origin, locale));
  }, [locale, meta, t, isNotFound]);

  useEffect(() => {
    return () => {
      jazzAudio.stop();
    };
  }, []);

  const handleSelectLocale = (next: Locale) => {
    setLocale(next);
    setIsNotFound(false);
    trackEvent("language_select", { locale: next });
    const targetPath = `/${next}/`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, "", targetPath);
    }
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
    }
  };

  return (
    <StudioErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div
          dir={meta.dir}
          className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#111115]"
        >
          <TopBar
            t={t}
            locale={locale}
            onSelectLocale={handleSelectLocale}
            soundOn={soundOn}
            onToggleSound={handleToggleSound}
            onOpenProjectStart={() => setProjectModalOpen(true)}
          />

          {isNotFound ? (
            <NotFoundView
              t={t}
              locale={locale}
              onGoHome={() => handleSelectLocale(locale)}
            />
          ) : (
            <main className="flex-1">
              <HeroAndManifesto
                t={t}
                soundOn={soundOn}
                onToggleSound={handleToggleSound}
                onOpenProjectStart={() => setProjectModalOpen(true)}
              />
              <CreativeWorldSection
                t={t}
                onInquireDiscipline={(discipline) =>
                  handleSelectPackageForContact(discipline)
                }
              />
              <SelectedWorkSection t={t} />
              <SignaturePhoneGallery t={t} />
              <OurWorkSection t={t} />
              <AboutPackagesSection
                t={t}
                onSelectForContact={handleSelectPackageForContact}
              />
              <VisualWorldAndContact
                t={t}
                locale={locale}
                onSelectLocale={handleSelectLocale}
                soundOn={soundOn}
                onToggleSound={handleToggleSound}
                selectedPackageNote={selectedPackageNote}
              />
            </main>
          )}

          <ProjectStartModal
            open={projectModalOpen}
            t={t}
            onClose={() => setProjectModalOpen(false)}
            onSelectForContact={handleSelectPackageForContact}
          />

          <EniAssistant t={t} locale={locale} />
        </div>
      </MotionConfig>
    </StudioErrorBoundary>
  );
}
