import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Language, ActiveTab } from '../types';
import { translations } from '../data/translations';
import { ViralXLogo } from './ViralXLogo';
import { FlagIcon } from './FlagIcon';
import { getLocalizedPath, LANGUAGES } from './Navbar';

const PLATFORM_FOOTER_LINKS: { tab: ActiveTab; label: Record<Language, string>; dotColor: string }[] = [
  {
    tab: 'x',
    label: {
      en: 'X / Twitter Video Downloader',
      fr: 'Téléchargeur Vidéo X / Twitter',
      es: 'Descargador de Videos de X / Twitter',
      ar: 'تحميل فيديو X (تويتر)',
    },
    dotColor: '#000000',
  },
  {
    tab: 'tiktok',
    label: {
      en: 'TikTok Video Downloader',
      fr: 'Téléchargeur Vidéo TikTok',
      es: 'Descargador de Videos de TikTok',
      ar: 'تحميل فيديو تيك توك',
    },
    dotColor: '#00F2FE',
  },
  {
    tab: 'youtube',
    label: {
      en: 'YouTube Video Downloader',
      fr: 'Téléchargeur Vidéo YouTube',
      es: 'Descargador de Videos de YouTube',
      ar: 'تحميل فيديو يوتيوب',
    },
    dotColor: '#FF0000',
  },
  {
    tab: 'instagram',
    label: {
      en: 'Instagram Video Downloader',
      fr: 'Téléchargeur Vidéo Instagram',
      es: 'Descargador de Videos de Instagram',
      ar: 'تحميل فيديو إنستغرام',
    },
    dotColor: '#E1306C',
  },
  {
    tab: 'facebook',
    label: {
      en: 'Facebook Video Downloader',
      fr: 'Téléchargeur Vidéo Facebook',
      es: 'Descargador de Videos de Facebook',
      ar: 'تحميل فيديو فيسبوك',
    },
    dotColor: '#1877F2',
  },
  {
    tab: 'threads',
    label: {
      en: 'Threads Video Downloader',
      fr: 'Téléchargeur Vidéo Threads',
      es: 'Descargador de Videos de Threads',
      ar: 'تحميل فيديو ثريدز',
    },
    dotColor: '#A855F7',
  },
];

interface FooterPropsWithCookies {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenCookiePreferences: () => void;
}

export const Footer: React.FC<FooterPropsWithCookies> = ({
  currentLang,
  onLanguageChange,
  onSelectTab,
  onOpenCookiePreferences,
}) => {
  const t = translations[currentLang];

  const handleLinkClick = (e: React.MouseEvent, tab: ActiveTab) => {
    e.preventDefault();
    onSelectTab(tab);
    const targetUrl = getLocalizedPath(tab, currentLang);
    window.history.pushState(null, '', targetUrl);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleLangClick = (e: React.MouseEvent, code: Language) => {
    e.preventDefault();
    onLanguageChange(code);
    const targetUrl = getLocalizedPath('home', code);
    window.history.pushState(null, '', targetUrl);
  };

  return (
    <footer className="bg-white dark:bg-black text-[#0f1419] dark:text-white pt-12 pb-24 md:pb-12 border-t border-[#cfd9de] dark:border-[#2f3336] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
          {/* Left Column: Brand & Disclaimer */}
          <div className="md:col-span-5">
            <a
              href={getLocalizedPath('home', currentLang)}
              onClick={(e) => handleLinkClick(e, 'home')}
              className="flex items-center gap-2.5 mb-3 group text-left rtl:text-right inline-flex"
            >
              <ViralXLogo size="md" />
              <span className="text-xl font-black tracking-tight text-[#0f1419] dark:text-white">
                DownMy<span className="text-[#1d9bf0]">Vid</span>
              </span>
            </a>

            <p className="text-xs text-[#536471] dark:text-[#8b98a5] leading-relaxed max-w-sm mb-4">
              {t.footerDisclaimer}
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#00ba7c]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t.footerSsl}</span>
            </div>
          </div>

          {/* Middle Column: Other Downloader Tools */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold text-[#0f1419] dark:text-white uppercase tracking-wider mb-3.5">
              {t.otherTools}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {PLATFORM_FOOTER_LINKS.map((item) => (
                <li key={item.tab}>
                  <a
                    href={getLocalizedPath(item.tab, currentLang)}
                    onClick={(e) => handleLinkClick(e, item.tab)}
                    className="flex items-center gap-2.5 text-[#536471] dark:text-[#cfd9de] hover:text-[#1d9bf0] dark:hover:text-[#1d9bf0] transition-colors group text-left rtl:text-right"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 group-hover:scale-125 transition-transform"
                      style={{ backgroundColor: item.dotColor }}
                    />
                    <span className="font-medium group-hover:underline">{item.label[currentLang]}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Regional Sites (Languages) with Flag & Visible Text Labels */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-[#0f1419] dark:text-white uppercase tracking-wider mb-3.5">
              {t.languages || 'REGIONAL SITES (LANGUAGES)'}
            </h4>

            <div className="grid grid-cols-2 gap-2 mb-4">
              {LANGUAGES.map((l) => {
                const isActive = currentLang === l.code;
                const path = getLocalizedPath('home', l.code);
                return (
                  <a
                    key={l.code}
                    href={path}
                    onClick={(e) => handleLangClick(e, l.code)}
                    aria-label={l.label}
                    title={l.label}
                    className={`px-3 py-2 rounded-xl transition-all flex items-center gap-2 text-xs font-bold active:scale-95 ${
                      isActive
                        ? 'bg-[#1d9bf0]/15 ring-2 ring-[#1d9bf0] text-[#1d9bf0] shadow-sm'
                        : 'bg-[#f0f2f5] dark:bg-[#1e2732] hover:bg-[#e4e6eb] dark:hover:bg-[#273340] border border-[#cfd9de] dark:border-[#2f3336] text-[#0f1419] dark:text-white'
                    }`}
                  >
                    <FlagIcon code={l.code} label={l.label} className="w-5 h-3.5 shrink-0" />
                    <span>{l.native}</span>
                  </a>
                );
              })}
            </div>

            <div>
              <a
                href={getLocalizedPath('guides', currentLang)}
                onClick={(e) => handleLinkClick(e, 'guides')}
                className="text-xs text-[#536471] dark:text-[#8b98a5] hover:text-[#0f1419] dark:hover:text-white hover:underline transition-colors font-medium"
              >
                {t.guidesTutorials}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright and legal/trust navigation line */}
        <div className="pt-6 border-t border-[#eff3f4] dark:border-[#2f3336] flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#536471] dark:text-[#8b98a5]">
          <div>
            © {new Date().getFullYear()} DownMyVid. {t.allRightsReserved}
          </div>
          <nav aria-label="Footer Legal & Trust Links" className="flex flex-wrap items-center justify-center lg:justify-end gap-x-3 gap-y-2">
            <a
              href={getLocalizedPath('about', currentLang)}
              onClick={(e) => handleLinkClick(e, 'about')}
              className="hover:text-[#0f1419] dark:hover:text-white hover:underline transition-colors cursor-pointer"
            >
              {t.about}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getLocalizedPath('contact', currentLang)}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-[#0f1419] dark:hover:text-white hover:underline transition-colors cursor-pointer"
            >
              {t.contact}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getLocalizedPath('disclaimer', currentLang)}
              onClick={(e) => handleLinkClick(e, 'disclaimer')}
              className="hover:text-[#0f1419] dark:hover:text-white hover:underline transition-colors cursor-pointer"
            >
              {t.disclaimerDmca}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getLocalizedPath('terms', currentLang)}
              onClick={(e) => handleLinkClick(e, 'terms')}
              className="hover:text-[#0f1419] dark:hover:text-white hover:underline transition-colors cursor-pointer"
            >
              {t.terms}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getLocalizedPath('privacy', currentLang)}
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="hover:text-[#0f1419] dark:hover:text-white hover:underline transition-colors cursor-pointer"
            >
              {t.privacy}
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="hover:text-[#1d9bf0] dark:hover:text-[#1d9bf0] hover:underline transition-colors cursor-pointer font-medium"
            >
              {t.cookiePreferences}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
