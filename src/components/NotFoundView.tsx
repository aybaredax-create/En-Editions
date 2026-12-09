import { ArrowLeft } from "lucide-react";
import type { Locale, StudioTranslations } from "../i18n";

export function NotFoundView({
  t,
  locale,
  onGoHome,
}: {
  t: StudioTranslations;
  locale: Locale;
  onGoHome: () => void;
}) {
  return (
    <main className="min-h-[70vh] bg-[#292929] text-[#FAF6EE] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center space-y-6">
        <span className="font-mono-code text-xs tracking-[0.3em] text-[#B81D2B] block">
          {t.notFound.code}
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl font-normal">
          {t.notFound.title}
        </h1>
        <p className="text-sm sm:text-base text-[#D4CFC6]/80">
          {t.notFound.description}
        </p>
        <div className="pt-4">
          <a
            href={`/${locale}/`}
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FAF6EE] text-[#292929] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#B81D2B] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t.notFound.backHome}</span>
          </a>
        </div>
      </div>
    </main>
  );
}
