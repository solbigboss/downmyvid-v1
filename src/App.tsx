/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { Navbar, getLocalizedPath } from './components/Navbar';
import { HeroInput } from './components/HeroInput';
import { MediaResultCard } from './components/MediaResultCard';
import { HowItWorksSteps } from './components/HowItWorksSteps';
import { TechnicalSpecs } from './components/TechnicalSpecs';
import { FaqSection } from './components/FaqSection';
import { ToolsNetwork } from './components/ToolsNetwork';
import { RecentDownloads } from './components/RecentDownloads';
import { GuidesView } from './components/GuidesView';
import { PlatformDownloaderView } from './components/PlatformDownloaderView';
import { QrCodeModal } from './components/QrCodeModal';
import { Footer } from './components/Footer';
import { BlogView } from './components/BlogView';
import { TermsView } from './components/TermsView';
import { PrivacyView } from './components/PrivacyView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { DisclaimerView } from './components/DisclaimerView';
import { CookieConsentBanner } from './components/CookieConsentBanner';

const BlogAdminView = lazy(() =>
  import('./components/BlogAdminView').then((m) => ({ default: m.BlogAdminView }))
);
import { Language, ActiveTab, TweetMediaData, MediaFormat, DownloadHistoryItem, ThemeMode } from './types';
import { extractMedia } from './services/mediaExtractor';
import { updatePageSeo } from './utils/seo';
import { PlatformSlug } from './data/platforms';

export function parseRoute(pathname: string): { lang: Language; tab: ActiveTab; blogSlug?: string } {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  const langMatch = trimmed.match(/^\/(fr|es|ar)(\/.*)?$/i);

  let lang: Language = 'en';
  let cleanPath = trimmed;

  if (langMatch) {
    lang = langMatch[1].toLowerCase() as Language;
    cleanPath = (langMatch[2] || '/').replace(/\/+$/, '') || '/';
  }

  // Blog slug match
  const blogMatch = cleanPath.match(/^\/blog\/([^/]+)\/?$/i);
  if (blogMatch) {
    let slug = blogMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // fallback
    }
    return { lang, tab: 'blog', blogSlug: slug };
  }

  if (cleanPath === '/blog') return { lang, tab: 'blog' };
  if (cleanPath === '/x-video-downloader') return { lang, tab: 'x' };
  if (cleanPath === '/tiktok-video-downloader' || cleanPath === '/tiktok-downloader' || cleanPath === '/tiktok') return { lang, tab: 'tiktok' };
  if (cleanPath === '/threads-video-downloader' || cleanPath === '/threads-downloader' || cleanPath === '/threads') return { lang, tab: 'threads' };
  if (cleanPath === '/instagram-video-downloader' || cleanPath === '/instagram') return { lang, tab: 'instagram' };
  if (cleanPath === '/facebook-video-downloader' || cleanPath === '/facebook') return { lang, tab: 'facebook' };
  if (cleanPath === '/youtube-video-downloader' || cleanPath === '/youtube') return { lang, tab: 'youtube' };
  if (cleanPath === '/guides') return { lang, tab: 'guides' };
  if (cleanPath === '/privacy' || cleanPath === '/privacy-policy') return { lang, tab: 'privacy' };
  if (cleanPath === '/terms' || cleanPath === '/terms-of-service') return { lang, tab: 'terms' };
  if (cleanPath === '/about') return { lang, tab: 'about' };
  if (cleanPath === '/contact') return { lang, tab: 'contact' };
  if (cleanPath === '/disclaimer') return { lang, tab: 'disclaimer' };
  if (cleanPath === '/history') return { lang, tab: 'history' };
  if (cleanPath === '/admin' || cleanPath.startsWith('/admin/')) return { lang, tab: 'admin' };
  if (cleanPath === '/mp3') return { lang, tab: 'mp3' };

  return { lang, tab: 'home' };
}

export default function App() {
  const initialRoute = parseRoute(window.location.pathname);

  const [currentLang, setCurrentLang] = useState<Language>(() => {
    if (initialRoute.lang !== 'en') return initialRoute.lang;
    const saved = localStorage.getItem('viralx_lang');
    if (saved === 'en' || saved === 'fr' || saved === 'es' || saved === 'ar') {
      return saved;
    }
    return 'en';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.tab);
  const [blogSlug, setBlogSlug] = useState<string | undefined>(initialRoute.blogSlug);

  // Theme mode: 'system' | 'dark' | 'light'
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('viralx_theme_mode');
    if (saved === 'dark' || saved === 'light' || saved === 'system') {
      return saved;
    }
    const legacyDark = localStorage.getItem('viralx_dark_mode');
    if (legacyDark !== null) {
      return legacyDark === 'true' ? 'dark' : 'light';
    }
    return 'system';
  });

  // Track system preference in real time
  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemIsDark(mediaQuery.matches);

    const handleSystemChange = (e: MediaQueryListEvent) => {
      setSystemIsDark(e.matches);
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const isDark = themeMode === 'system' ? systemIsDark : themeMode === 'dark';

  const [analyzedMedia, setAnalyzedMedia] = useState<TweetMediaData | null>(null);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const requestCounterRef = useRef(0);
  const routeNonceRef = useRef(0);

  // QR Modal State
  const [qrModal, setQrModal] = useState<{ isOpen: boolean; url: string; title: string }>({
    isOpen: false,
    url: '',
    title: '',
  });

  // Recent Downloads Local State
  const [localHistory, setLocalHistory] = useState<DownloadHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('viralx_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const history = localHistory;
  const [platformRoute, setPlatformRoute] = useState<{ url: string; nonce: number } | null>(null);
  const [cookieConsentOpenNonce, setCookieConsentOpenNonce] = useState(0);

  // Navigate path helper
  const navigateToPath = useCallback((path: string, replace = false) => {
    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentPath !== path) {
      window.history[replace ? 'replaceState' : 'pushState']({}, '', path);
    }
    const route = parseRoute(path);
    setActiveTab(route.tab);
    setBlogSlug(route.blogSlug);
    setCurrentLang(route.lang);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Navigate tab helper
  const navigateToTab = useCallback((tab: ActiveTab, replace = false) => {
    const targetPath = getLocalizedPath(tab, currentLang);
    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentPath !== targetPath) {
      window.history[replace ? 'replaceState' : 'pushState']({ tab }, '', targetPath);
    }
    setActiveTab(tab);
    setBlogSlug(undefined);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentLang]);

  // Handle language change
  const handleLanguageChange = useCallback((newLang: Language) => {
    setCurrentLang(newLang);
    const targetPath = getLocalizedPath(activeTab, newLang);
    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (currentPath !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab]);

  // Instant scroll-to-top on ALL route changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab, blogSlug]);

  // Handle Popstate (Back/Forward in browser)
  useEffect(() => {
    const handlePopState = () => {
      cancelInFlight();
      setAnalyzedMedia(null);
      setExtractError(null);
      const route = parseRoute(window.location.pathname);
      setActiveTab(route.tab);
      setBlogSlug(route.blogSlug);
      setCurrentLang(route.lang);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO tags & Structured Data (BlogView manages its own blog/article SEO & JSON-LD)
  useEffect(() => {
    if (activeTab === 'blog') return;

    const isPlatform = (activeTab === 'x' || activeTab === 'tiktok' || activeTab === 'instagram' || activeTab === 'facebook' || activeTab === 'youtube' || activeTab === 'threads')
      ? (activeTab as PlatformSlug)
      : undefined;

    updatePageSeo({
      activeTab,
      lang: currentLang,
      platformSlug: isPlatform,
    });
  }, [activeTab, currentLang, blogSlug]);

  const cancelInFlight = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    requestCounterRef.current += 1;
    setIsLoading(false);
  }, []);

  const resetExtractionState = useCallback(() => {
    cancelInFlight();
    setAnalyzedMedia(null);
    setExtractError(null);
    setPlatformRoute(null);
  }, [cancelInFlight]);

  const handlePlatformDetected = (platform: 'x' | 'tiktok' | 'instagram' | 'facebook' | 'threads' | 'youtube', detectedUrl: string) => {
    cancelInFlight();
    setAnalyzedMedia(null);
    setExtractError(null);
    const clean = detectedUrl.trim();
    setPlatformRoute(clean ? { url: clean, nonce: ++routeNonceRef.current } : null);
    navigateToTab(platform);
  };

  // Sync Dark Mode class and data attributes on html document root element
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      root.style.colorScheme = 'light';
    }
    localStorage.setItem('viralx_theme_mode', themeMode);
    localStorage.setItem('viralx_dark_mode', String(isDark));
  }, [isDark, themeMode]);

  // Sync RTL and language tag to html root element
  useEffect(() => {
    const root = document.documentElement;
    root.lang = currentLang;
    root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('viralx_lang', currentLang);
  }, [currentLang]);

  // Sync history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('viralx_history', JSON.stringify(history));
    } catch {
      // Storage quota
    }
  }, [history]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Handle URL analysis
  const handleAnalyze = async (url: string) => {
    cancelInFlight();
    setAnalyzedMedia(null);
    setExtractError(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const requestId = ++requestCounterRef.current;

    setIsLoading(true);

    try {
      const result = await extractMedia(url, currentLang, controller.signal);
      if (controller.signal.aborted || requestId !== requestCounterRef.current) {
        return;
      }
      setAnalyzedMedia(result);
      setTimeout(() => {
        const previewElement = document.getElementById('media-preview-anchor');
        if (previewElement) {
          previewElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 50);
    } catch (err: any) {
      if (controller.signal.aborted || requestId !== requestCounterRef.current) {
        return;
      }
      setAnalyzedMedia(null);
      setExtractError(err?.message || 'Failed to extract video from this URL.');
    } finally {
      if (requestId === requestCounterRef.current) {
        setIsLoading(false);
      }
    }
  };

  const handleSaveDownload = (media: TweetMediaData, format: MediaFormat) => {
    const newItem: DownloadHistoryItem = {
      id: `${media.id}_${format.id}_${Date.now()}`,
      title: media.tweetText.slice(0, 60) + (media.tweetText.length > 60 ? '...' : ''),
      authorHandle: media.author.handle,
      thumbnailUrl: media.thumbnailUrl,
      format: format.format,
      quality: format.quality,
      sizeMb: format.sizeMb,
      downloadedAt: Date.now(),
      originalUrl: media.originalUrl,
      mediaType: format.type === 'audio' ? 'audio' : 'video',
    };

    setLocalHistory((prev) => [newItem, ...prev.slice(0, 24)]);
  };

  const handleClearHistory = () => {
    setLocalHistory([]);
  };

  const handleSelectTool = (tab: ActiveTab) => {
    resetExtractionState();
    navigateToTab(tab);
  };

  const handleOpenQr = (url: string, title: string) => {
    setQrModal({ isOpen: true, url, title });
  };

  const handleCloseQr = () => {
    setQrModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9f9] dark:bg-[#000000] text-[#0f1419] dark:text-[#f7f9f9] selection:bg-[#1d9bf0] selection:text-white transition-colors duration-200">
      {/* Pinned Top Navigation Bar with Flag Icons & Accessible Text */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        activeTab={activeTab}
        onTabChange={(tab) => {
          resetExtractionState();
          navigateToTab(tab);
        }}
        savedCount={history.length}
        themeMode={themeMode}
        isDark={isDark}
        onSelectThemeMode={setThemeMode}
      />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        {activeTab === 'terms' ? (
          <TermsView
            currentLang={currentLang}
            onBackToHome={() => {
              resetExtractionState();
              navigateToTab('home');
            }}
          />
        ) : activeTab === 'privacy' ? (
          <PrivacyView
            currentLang={currentLang}
            onBackToHome={() => {
              resetExtractionState();
              navigateToTab('home');
            }}
          />
        ) : activeTab === 'about' ? (
          <AboutView
            currentLang={currentLang}
            onBackToHome={() => {
              resetExtractionState();
              navigateToTab('home');
            }}
            onNavigateTab={(tab) => {
              resetExtractionState();
              navigateToTab(tab);
            }}
          />
        ) : activeTab === 'contact' ? (
          <ContactView
            currentLang={currentLang}
            onBackToHome={() => {
              resetExtractionState();
              navigateToTab('home');
            }}
          />
        ) : activeTab === 'disclaimer' ? (
          <DisclaimerView
            currentLang={currentLang}
            onBackToHome={() => {
              resetExtractionState();
              navigateToTab('home');
            }}
            onNavigateTab={(tab) => {
              resetExtractionState();
              navigateToTab(tab);
            }}
          />
        ) : activeTab === 'blog' ? (
          <BlogView
            slug={blogSlug}
            currentLang={currentLang}
            onBack={() => navigateToPath(getLocalizedPath('blog', currentLang))}
            onOpenPost={(slug) => {
              const prefix = currentLang === 'en' ? '' : `/${currentLang}`;
              navigateToPath(`${prefix}/blog/${encodeURIComponent(slug)}`);
            }}
          />
        ) : activeTab === 'admin' ? (
          <Suspense fallback={<div className="max-w-xl mx-auto px-4 py-20 text-center text-sm font-bold text-[#536471]">Loading admin dashboard...</div>}>
            <BlogAdminView currentLang={currentLang} />
          </Suspense>
        ) : activeTab === 'guides' ? (
          <GuidesView
            currentLang={currentLang}
            onBackToHome={() => {
              resetExtractionState();
              navigateToTab('home');
            }}
          />
        ) : activeTab === 'history' ? (
          <RecentDownloads
            history={history}
            onClearHistory={handleClearHistory}
            onSelectUrl={(url) => {
              setPlatformRoute(null);
              navigateToTab('home');
              if (url) handleAnalyze(url);
            }}
            currentLang={currentLang}
          />
        ) : activeTab === 'x' || activeTab === 'instagram' || activeTab === 'tiktok' || activeTab === 'facebook' || activeTab === 'threads' || activeTab === 'youtube' ? (
          <PlatformDownloaderView
            platformSlug={activeTab}
            currentLang={currentLang}
            onOpenQr={handleOpenQr}
            onSaveDownload={handleSaveDownload}
            onSelectPlatform={(slug) => {
              resetExtractionState();
              if (slug === 'home') navigateToTab('home');
              else navigateToTab(slug);
            }}
            initialRoute={platformRoute}
          />
        ) : (
          <>
            {/* Universal Multi-Platform Hero Input Area */}
            <HeroInput
              currentLang={currentLang}
              activeTab={activeTab}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              extractError={extractError}
              onClearError={() => setExtractError(null)}
              onPlatformDetected={handlePlatformDetected}
            />

            {/* Extracted Media Result Card with Live Preview */}
            <div id="media-preview-anchor" className="w-full px-2 sm:px-4">
              {analyzedMedia && (
                <MediaResultCard
                  key={`${analyzedMedia.id}::${analyzedMedia.originalUrl}`}
                  media={analyzedMedia}
                  currentLang={currentLang}
                  onOpenQr={handleOpenQr}
                  onSaveDownload={handleSaveDownload}
                />
              )}
            </div>

            {/* Universal Step-by-Step Educational Guides */}
            <HowItWorksSteps currentLang={currentLang} />

            {/* Technical Specifications Engine */}
            <TechnicalSpecs currentLang={currentLang} />

            {/* Specialized Tools Network Switcher */}
            <ToolsNetwork
              currentLang={currentLang}
              onSelectTool={handleSelectTool}
            />

            {/* Interactive FAQs with Search */}
            <FaqSection currentLang={currentLang} />
          </>
        )}
      </main>

      {/* Footer with Regional Language Links and Canonical URLs */}
      <Footer
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onSelectTab={(tab) => {
          resetExtractionState();
          navigateToTab(tab);
        }}
        onOpenCookiePreferences={() => setCookieConsentOpenNonce((n) => n + 1)}
      />

      {/* Client-only Lightweight Cookie Consent Banner */}
      <CookieConsentBanner
        currentLang={currentLang}
        forceOpenNonce={cookieConsentOpenNonce}
        onOpenPrivacy={() => {
          resetExtractionState();
          navigateToTab('privacy');
        }}
      />

      {/* QR Code Modal for Instant Smartphone Transfer */}
      <QrCodeModal
        isOpen={qrModal.isOpen}
        onClose={handleCloseQr}
        url={qrModal.url}
        title={qrModal.title}
        currentLang={currentLang}
      />
    </div>
  );
}
