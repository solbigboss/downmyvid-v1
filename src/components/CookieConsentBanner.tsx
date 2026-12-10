import React, { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { getLocalizedPath } from './Navbar';

export const COOKIE_CONSENT_STORAGE_KEY = 'downmyvid_cookie_consent';

interface CookieConsentBannerProps {
  currentLang: Language;
  forceOpenNonce: number;
  onOpenPrivacy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  currentLang,
  forceOpenNonce,
  onOpenPrivacy,
}) => {
  const [visible, setVisible] = useState(false);
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  // Client-only check: never visible during build-time pre-rendering
  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
      if (!existing) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  // Reopen banner whenever user clicks Cookie Preferences in the footer
  useEffect(() => {
    if (forceOpenNonce > 0) {
      setVisible(true);
    }
  }, [forceOpenNonce]);

  const saveChoice = (adsEnabled: boolean) => {
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        JSON.stringify({
          essential: true,
          ads: adsEnabled,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage quota / private mode restrictions gracefully
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.cookieBannerTitle}
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed bottom-0 inset-x-0 z-50 px-3 pb-3 sm:px-6 sm:pb-4 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto pointer-events-auto rounded-2xl bg-white/95 dark:bg-[#15202b]/95 backdrop-blur-md border border-[#cfd9de] dark:border-[#2f3336] shadow-2xl px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3.5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#e8f5fe] dark:bg-[#1d9bf0]/15 text-[#1d9bf0] flex items-center justify-center shrink-0 mt-0.5">
            <Cookie className="w-4 h-4" />
          </div>
          <div className="text-xs sm:text-sm text-[#536471] dark:text-[#cfd9de] leading-relaxed">
            <span className="font-bold text-[#0f1419] dark:text-white block sm:inline sm:me-1.5">
              {t.cookieBannerTitle}:
            </span>
            <span>{t.cookieBannerDesc}</span>{' '}
            <a
              href={getLocalizedPath('privacy', currentLang)}
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy();
              }}
              className="text-[#1d9bf0] hover:underline font-bold whitespace-nowrap"
            >
              {t.privacy}
            </a>
            .
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 justify-end">
          <button
            type="button"
            onClick={() => saveChoice(false)}
            className="px-3.5 py-2 rounded-xl border border-[#cfd9de] dark:border-[#2f3336] bg-[#f7f9f9] dark:bg-[#192734] hover:bg-[#eff3f4] dark:hover:bg-[#22303c] text-xs font-bold text-[#0f1419] dark:text-white transition-colors cursor-pointer"
          >
            {t.cookieEssentialOnly}
          </button>
          <button
            type="button"
            onClick={() => saveChoice(true)}
            className="px-4 py-2 rounded-xl bg-[#1d9bf0] hover:bg-[#1a8cd8] text-xs font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            {t.cookieAcceptAll}
          </button>
        </div>
      </div>
    </div>
  );
};
