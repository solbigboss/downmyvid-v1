import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Clipboard,
  Download,
  X,
  Sparkles,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Share2,
  HelpCircle,
  ChevronDown,
  Layers,
  Smartphone,
} from 'lucide-react';
import { Language, TweetMediaData, MediaFormat } from '../types';
import { translations } from '../data/translations';
import { PLATFORMS_CONFIG, PlatformSlug } from '../data/platforms';
import { MediaResultCard } from './MediaResultCard';
import { extractMedia, normalizeUrlInput } from '../services/mediaExtractor';

interface PlatformDownloaderViewProps {
  platformSlug: PlatformSlug;
  currentLang: Language;
  onOpenQr: (url: string, title: string) => void;
  onSaveDownload: (media: TweetMediaData, format: MediaFormat) => void;
  onSelectPlatform: (slug: PlatformSlug | 'home') => void;
  initialRoute?: { url: string; nonce: number } | null;
}

const BACK_LABELS: Record<Language, string> = {
  en: 'Back to DownMyVid Main',
  fr: 'Retour à l\'accueil DownMyVid',
  es: 'Volver al inicio de DownMyVid',
  ar: 'العودة إلى DownMyVid الرئيسي',
};

const SAMPLE_PROMPT_LABELS: Record<Language, string> = {
  en: 'Try instant sample link:',
  fr: 'Essayer un lien d\'exemple en 1 clic :',
  es: 'Probar enlace de ejemplo:',
  ar: 'جرّب رابط نموذج بنقرة واحدة:',
};

const OTHER_PLATFORMS_LABELS: Record<Language, string> = {
  en: 'Explore Other Downloader Tools:',
  fr: 'Explorer les autres outils de téléchargement :',
  es: 'Explorar otras herramientas de descarga:',
  ar: 'منصات التحميل الأخرى المتاحة:',
};

const ALL_PLATFORMS: PlatformSlug[] = ['x', 'tiktok', 'instagram', 'facebook', 'youtube', 'threads'];

export const PlatformDownloaderView: React.FC<PlatformDownloaderViewProps> = ({
  platformSlug,
  currentLang,
  onOpenQr,
  onSaveDownload,
  onSelectPlatform,
  initialRoute,
}) => {
  const config = PLATFORMS_CONFIG[platformSlug] || PLATFORMS_CONFIG.x;
  const t = translations[currentLang];

  const [url, setUrl] = useState(initialRoute?.url || '');
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [pasteSuccess, setPasteSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [analyzedMedia, setAnalyzedMedia] = useState<TweetMediaData | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestCounterRef = useRef(0);

  const cancelInFlight = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    requestCounterRef.current += 1;
  }, []);

  const executeAnalyze = useCallback(
    async (targetUrl: string) => {
      cancelInFlight();
      setErrorNotice(null);
      setAnalyzedMedia(null);

      const trimmed = normalizeUrlInput(targetUrl);
      if (!trimmed) {
        setIsLoading(false);
        setErrorNotice(`Please enter a valid ${config.name} video link.`);
        return;
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      const requestId = ++requestCounterRef.current;

      setIsLoading(true);

      try {
        const result = await extractMedia(trimmed, currentLang, controller.signal, platformSlug);
        if (controller.signal.aborted || requestId !== requestCounterRef.current) {
          return;
        }
        setAnalyzedMedia(result);
        setTimeout(() => {
          const previewElement = document.getElementById('platform-media-preview');
          if (previewElement) {
            previewElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 50);
      } catch (err: any) {
        if (controller.signal.aborted || requestId !== requestCounterRef.current) {
          return;
        }
        setAnalyzedMedia(null);
        setErrorNotice(err?.message || `Failed to extract video from ${config.name}.`);
      } finally {
        if (requestId === requestCounterRef.current) {
          setIsLoading(false);
        }
      }
    },
    [cancelInFlight, config.name, currentLang, platformSlug]
  );

  useEffect(() => {
    cancelInFlight();
    setAnalyzedMedia(null);
    setErrorNotice(null);
    setIsLoading(false);
    setOpenFaqIndex(0);

    if (initialRoute && initialRoute.url.trim()) {
      const clean = initialRoute.url.trim();
      setUrl(clean);
      executeAnalyze(clean);
    } else {
      setUrl('');
    }

    return () => {
      cancelInFlight();
    };
  }, [platformSlug, initialRoute, cancelInFlight, executeAnalyze]);

  const handlePaste = async () => {
    setErrorNotice(null);
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          setUrl(text.trim());
          setPasteSuccess(true);
          setTimeout(() => setPasteSuccess(false), 2000);
          if (navigator.vibrate) navigator.vibrate(20);
          return;
        }
      }
      setErrorNotice('Clipboard is empty or access was not granted. Please paste manually.');
    } catch {
      setErrorNotice('Please paste link manually into the box.');
    }
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    executeAnalyze(url);
  };

  const handleSampleClick = () => {
    setUrl(config.sampleUrl);
    executeAnalyze(config.sampleUrl);
  };

  const renderPlatformIcon = () => {
    switch (platformSlug) {
      case 'x':
        return (
          <div className="w-12 h-12 rounded-2xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-black text-2xl shadow-md">
            𝕏
          </div>
        );
      case 'facebook':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center font-extrabold text-2xl shadow-md">
            f
          </div>
        );
      case 'instagram':
        return (
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </div>
        );
      case 'tiktok':
        return (
          <div className="w-12 h-12 rounded-2xl bg-black text-[#00F2FE] border border-[#00F2FE]/40 flex items-center justify-center shadow-md">
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.068-.102a2.895 2.895 0 0 1 2.373-4.512c.28 0 .553.04.812.116V9.324a6.34 6.34 0 0 0-.812-.053 6.341 6.341 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.341 6.341 0 0 0 6.34-6.34V8.718a8.214 8.214 0 0 0 4.771 1.516v-3.48a4.817 4.817 0 0 1-1-.068z" />
            </svg>
          </div>
        );
      case 'threads':
        return (
          <div className="w-12 h-12 rounded-2xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-extrabold text-2xl shadow-md">
            @
          </div>
        );
      case 'youtube':
        return (
          <div className="w-12 h-12 rounded-2xl bg-[#FF0000] text-white flex items-center justify-center shadow-md">
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen py-8 sm:py-12">
      {/* Platform Branded Hero */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        {/* Back Link to Home */}
        <div className="flex items-center justify-center sm:justify-start mb-6">
          <button
            onClick={() => onSelectPlatform('home')}
            className="touch-target px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] text-[#536471] dark:text-[#8b98a5] hover:text-[#0f1419] dark:hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <ArrowRight className="w-3.5 h-3.5 rotate-180 rtl:rotate-0" />
            <span>{BACK_LABELS[currentLang]}</span>
          </button>
        </div>

        {/* Platform Identity */}
        <div className="flex items-center justify-center gap-3 mb-4">
          {renderPlatformIcon()}
          <div className="text-left rtl:text-right">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${config.themeClass.badgeBg} ${config.themeClass.badgeText}`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{config.badge[currentLang]}</span>
            </div>
            <h2 className="text-lg font-black text-[#0f1419] dark:text-white leading-tight">
              {config.name} Downloader
            </h2>
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0f1419] dark:text-white tracking-tight leading-tight mb-4 max-w-3xl mx-auto">
          {config.title[currentLang]}
        </h1>

        <p className="text-[#536471] dark:text-[#8b98a5] text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
          {config.subtitle[currentLang]}
        </p>

        {/* Form Input Box */}
        <form onSubmit={handleAnalyze} className="relative max-w-2xl mx-auto mb-6">
          <div className={`flex flex-col sm:flex-row items-stretch bg-white dark:bg-[#1e2732] rounded-2xl border-2 ${config.themeClass.cardBorder} focus-within:ring-4 focus-within:ring-[#1877F2]/15 transition-all shadow-md p-1.5 gap-1.5`}>
            <div className="relative flex-1 flex items-center min-h-[48px]">
              <input
                type="url"
                inputMode="url"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck="false"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setErrorNotice(null);
                }}
                placeholder={config.placeholder[currentLang]}
                className="w-full bg-transparent px-4 py-3 text-sm sm:text-base text-[#0f1419] dark:text-white placeholder-[#8b98a5] focus:outline-none"
                aria-label={`${config.name} video link`}
              />

              {url && (
                <button
                  type="button"
                  onClick={() => {
                    setUrl('');
                    setErrorNotice(null);
                  }}
                  className="touch-target p-2 text-[#8b98a5] hover:text-[#0f1419] dark:hover:text-white transition-colors"
                  aria-label="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={handlePaste}
                className="touch-target px-3.5 py-1.5 bg-[#f0f2f5] dark:bg-white/10 hover:bg-[#e4e6eb] dark:hover:bg-white/15 text-[#0f1419] dark:text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors shrink-0 mx-1 active:scale-95"
                title="Paste from clipboard"
              >
                <Clipboard className="w-3.5 h-3.5" />
                <span>{pasteSuccess ? 'Pasted!' : t.pasteBtn}</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`touch-target min-h-[48px] ${config.themeClass.buttonBg} ${config.themeClass.buttonText || 'text-white'} font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm sm:text-base transition-all shadow-sm shrink-0 active:scale-95 disabled:opacity-70`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t.analyzingBtn}</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>{t.downloadBtn}</span>
                </>
              )}
            </button>
          </div>

          {errorNotice && (
            <div className="mt-3 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-xl text-xs text-red-600 dark:text-red-400 font-medium flex items-center gap-2 text-left rtl:text-right">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorNotice}</span>
            </div>
          )}
        </form>

        {/* 1-Click Sample Test */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#536471] dark:text-[#8b98a5] mb-8">
          <span>{SAMPLE_PROMPT_LABELS[currentLang]}</span>
          <button
            type="button"
            onClick={handleSampleClick}
            className="hover:underline font-bold px-3 py-1 rounded-lg bg-white dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] transition-colors"
            style={{ color: config.primaryColor }}
          >
            {config.sampleLabel} ⚡
          </button>
        </div>

        {/* Key Features Pill Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-semibold max-w-3xl mx-auto mb-10">
          {config.features[currentLang].map((feat, idx) => (
            <div
              key={idx}
              className="p-3 bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-xl flex items-center gap-2 text-[#0f1419] dark:text-white shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4 text-[#00ba7c] shrink-0" />
              <span className="text-[11px] leading-tight text-left rtl:text-right">{feat}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Media Result Container */}
      <div id="platform-media-preview" className="w-full px-2 sm:px-4">
        {analyzedMedia && (
          <MediaResultCard
            key={`${analyzedMedia.id}::${analyzedMedia.originalUrl}`}
            media={analyzedMedia}
            currentLang={currentLang}
            onOpenQr={onOpenQr}
            onSaveDownload={onSaveDownload}
          />
        )}
      </div>

      {/* 1. Platform-Specific 3-Step Guidance */}
      <section className="max-w-4xl mx-auto px-4 my-10">
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg sm:text-2xl font-black text-[#0f1419] dark:text-white mb-6 flex items-center gap-2.5">
            <Share2 className="w-6 h-6" style={{ color: config.primaryColor }} />
            <span>{config.stepGuidanceTitle[currentLang]}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
            {config.stepGuidance[currentLang].map((step, idx) => (
              <div key={idx} className="p-4 bg-[#f7f9f9] dark:bg-[#1e2732] rounded-2xl border border-[#eff3f4] dark:border-[#2f3336] text-left rtl:text-right">
                <span className="font-bold text-[#0f1419] dark:text-white block text-sm mb-1">
                  {idx + 1}. {step.title.replace(/^\d+\.\s*/, '')}
                </span>
                <p className="leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Supported Media Formats & Types */}
      <section className="max-w-4xl mx-auto px-4 my-10">
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg sm:text-2xl font-black text-[#0f1419] dark:text-white mb-6 flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-[#1d9bf0]" />
            <span>{config.supportedMediaTitle[currentLang]}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
            {config.supportedMedia[currentLang].map((item, idx) => (
              <div key={idx} className="p-4 bg-[#f7f9f9] dark:bg-[#1e2732] rounded-2xl border border-[#eff3f4] dark:border-[#2f3336] text-left rtl:text-right">
                <h3 className="font-bold text-[#0f1419] dark:text-white text-sm mb-1.5 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00ba7c] shrink-0" />
                  <span>{item.title}</span>
                </h3>
                <p className="leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Device Saving Instructions (iOS Safari vs Android vs Desktop) */}
      <section className="max-w-4xl mx-auto px-4 my-10">
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg sm:text-2xl font-black text-[#0f1419] dark:text-white mb-6 flex items-center gap-2.5">
            <Smartphone className="w-6 h-6 text-[#7856ff]" />
            <span>{config.deviceSavingTitle[currentLang]}</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
            {config.deviceSaving[currentLang].map((device, idx) => (
              <div key={idx} className="p-4 bg-[#f7f9f9] dark:bg-[#1e2732] rounded-2xl border border-[#eff3f4] dark:border-[#2f3336] text-left rtl:text-right">
                <h3 className="font-bold text-[#0f1419] dark:text-white text-sm mb-1.5">
                  {device.title}
                </h3>
                <p className="leading-relaxed">{device.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Unique Platform FAQs */}
      <section className="max-w-4xl mx-auto px-4 my-10">
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg sm:text-2xl font-black text-[#0f1419] dark:text-white mb-6 flex items-center gap-2.5">
            <HelpCircle className="w-6 h-6 text-[#f59e0b]" />
            <span>{config.faqsTitle[currentLang]}</span>
          </h2>

          <div className="space-y-3">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#cfd9de] dark:border-[#2f3336] overflow-hidden transition-all text-left rtl:text-right"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 bg-white dark:bg-[#1e2732] hover:bg-neutral-50 dark:hover:bg-[#253341] flex items-center justify-between gap-4 text-left rtl:text-right font-bold text-sm sm:text-base text-[#0f1419] dark:text-white"
                  >
                    <span>{faq.question[currentLang]}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#536471] dark:text-[#8b98a5] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-[#f7f9f9] dark:bg-[#15202b] border-t border-[#cfd9de] dark:border-[#2f3336] text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5] leading-relaxed">
                      {faq.answer[currentLang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Downloader Switcher Strip */}
      <section className="max-w-4xl mx-auto px-4 my-8">
        <div className="bg-[#f7f9f9] dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0f1419] dark:text-white">
            <ShieldCheck className="w-4 h-4 text-[#00ba7c]" />
            <span>{OTHER_PLATFORMS_LABELS[currentLang]}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ALL_PLATFORMS.map((slug) => {
              const p = PLATFORMS_CONFIG[slug];
              const isCurrent = slug === platformSlug;
              return (
                <button
                  key={slug}
                  onClick={() => onSelectPlatform(slug)}
                  disabled={isCurrent}
                  className={`touch-target px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    isCurrent
                      ? 'bg-black text-white dark:bg-white dark:text-black opacity-100'
                      : 'bg-white dark:bg-[#1e2732] hover:bg-neutral-100 dark:hover:bg-[#273340] text-[#0f1419] dark:text-white border border-[#cfd9de] dark:border-[#2f3336]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: p.themeClass.dotColor }}
                  />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
