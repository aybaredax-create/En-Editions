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
    <main className="min-h-[70vh] bg-[#0B0B0D] text-[#F6F5F1] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center space-y-6">
        <span className="font-mono-code text-xs tracking-[0.3em] text-[#8E86F5] block">
          {t.notFound.code}
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl font-normal">
          {t.notFound.title}
        </h1>
        <p className="text-sm sm:text-base text-[#EAE6DC]/75">
          {t.notFound.description}
        </p>
        <div className="pt-4">
          <a
            href={`/${locale}/`}
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F6F5F1] text-[#0B0B0D] text-xs tracking-[0.16em] font-semibold hover:bg-[#5B4AE3] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            <span>{t.notFound.backHome}</span>
          </a>
        </div>
      </div>
    </main>
  );
}
