import React from 'react';
import { ArrowRight, Film, Tv, Youtube, Smartphone } from 'lucide-react';
import { Language, ActiveTab } from '../types';

interface ToolsNetworkProps {
  currentLang: Language;
  onSelectTool: (tab: ActiveTab) => void;
}

export const ToolsNetwork: React.FC<ToolsNetworkProps> = ({ currentLang, onSelectTool }) => {
  const titles = {
    header: {
      en: 'Specialized Media Extractors & Tools',
      fr: 'Outils & Extracteurs Médias Spécialisés',
      es: 'Extractores de Medios y Herramientas Especializadas',
      ar: 'شبكة الأدوات المتخصصة والمستخرجات',
    },
    subtitle: {
      en: 'Choose the dedicated extraction pipeline tailored to your preferred social media platform',
      fr: 'Choisissez l\'outil d\'extraction dédié et optimisé pour votre plateforme sociale préférée',
      es: 'Elige la herramienta de extracción dedicada y optimizada para tu plataforma favorita',
      ar: 'اختر الأداة المخصصة لمنصتك المفضلة لتحميل الفيديوهات بأعلى جودة',
    },
  };

  const tools = [
    {
      title: {
        en: 'X (Twitter) Downloader',
        fr: 'Téléchargeur X (Twitter)',
        es: 'Descargador de X (Twitter)',
        ar: 'محمل فيديو X (تويتر)',
      },
      desc: {
        en: 'Original HD MP4, Looping GIFs & voice clips',
        fr: 'Vidéos HD MP4 d\'origine, GIF en boucle & audios',
        es: 'Videos HD MP4 originales, GIF en bucle y audios',
        ar: 'فيديوهات ومتحركات X بجودة HD MP4',
      },
      icon: () => <span className="font-black text-lg">𝕏</span>,
      tab: 'x' as ActiveTab,
      color: 'text-black dark:text-white',
    },
    {
      title: {
        en: 'TikTok Video Downloader',
        fr: 'Téléchargeur de Vidéos TikTok',
        es: 'Descargador de Videos de TikTok',
        ar: 'محمل فيديو تيك توك',
      },
      desc: {
        en: 'Watermark-free HD MP4 and sound extractor',
        fr: 'MP4 HD sans filigrane et extraction de son MP3',
        es: 'MP4 HD sin marca de agua y extractor de audio MP3',
        ar: 'تنزيل بدون علامة مائية بصيغة HD MP4 و MP3',
      },
      icon: Tv,
      tab: 'tiktok' as ActiveTab,
      color: 'text-[#00F2FE]',
    },
    {
      title: {
        en: 'YouTube Downloader',
        fr: 'Téléchargeur YouTube',
        es: 'Descargador de YouTube',
        ar: 'محمل يوتيوب وشورتس',
      },
      desc: {
        en: '1080p Full HD Videos, Shorts & MP3 audio',
        fr: 'Vidéos Full HD 1080p, Shorts & audio MP3',
        es: 'Videos Full HD 1080p, Shorts y audio MP3',
        ar: 'فيديوهات وشورتس بدقة 1080p وصوت عالي الجودة',
      },
      icon: Youtube,
      tab: 'youtube' as ActiveTab,
      color: 'text-[#FF0000]',
    },
    {
      title: {
        en: 'Instagram Downloader',
        fr: 'Téléchargeur Instagram',
        es: 'Descargador de Instagram',
        ar: 'محمل فيديو إنستغرام وريلز',
      },
      desc: {
        en: 'Reels, Stories, and Video Carousels in HD',
        fr: 'Reels, Stories et carrousels vidéo en HD',
        es: 'Reels, Stories y carruseles de video en HD',
        ar: 'ريلز وستوريات وبوستات بجودة عالية',
      },
      icon: Film,
      tab: 'instagram' as ActiveTab,
      color: 'text-[#E1306C]',
    },
    {
      title: {
        en: 'Facebook Downloader',
        fr: 'Téléchargeur Facebook',
        es: 'Descargador de Facebook',
        ar: 'محمل مقاطع فيسبوك',
      },
      desc: {
        en: 'Watch videos and Reels in 1080p Full HD',
        fr: 'Vidéos Watch et Reels en Full HD 1080p',
        es: 'Videos de Watch y Reels en Full HD 1080p',
        ar: 'مقاطع وريلز فيسبوك بدقة 1080p',
      },
      icon: Film,
      tab: 'facebook' as ActiveTab,
      color: 'text-[#1877F2]',
    },
    {
      title: {
        en: 'Threads Downloader',
        fr: 'Téléchargeur Threads',
        es: 'Descargador de Threads',
        ar: 'محمل وسائط ثريدز',
      },
      desc: {
        en: 'Clean MP4 videos & media from Threads posts',
        fr: 'Vidéos MP4 propres et médias de publications Threads',
        es: 'Videos MP4 limpios y medios de publicaciones de Threads',
        ar: 'فيديوهات وتسجيلات ثريدز الأصلية',
      },
      icon: Smartphone,
      tab: 'threads' as ActiveTab,
      color: 'text-[#A855F7]',
    },
  ];

  return (
    <section className="py-12 sm:py-16 px-4 bg-white dark:bg-[#15202b] border-t border-[#cfd9de] dark:border-[#2f3336] transition-colors">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f1419] dark:text-white tracking-tight mb-2">
            {titles.header[currentLang]}
          </h2>
          <p className="text-sm text-[#536471] dark:text-[#8b98a5]">
            {titles.subtitle[currentLang]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <button
                key={idx}
                onClick={() => onSelectTool(tool.tab)}
                className="bg-[#f7f9f9] dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336] hover:border-[#1d9bf0] dark:hover:border-[#1d9bf0] hover:bg-white dark:hover:bg-[#15202b] p-5 rounded-2xl flex items-center justify-between text-left rtl:text-right transition-all group shadow-xs touch-target"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#15202b] border border-[#eff3f4] dark:border-[#2f3336] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                    {typeof Icon === 'function' && !(Icon.prototype && Icon.prototype.isReactComponent) ? (
                      <Icon />
                    ) : (
                      <Icon className={`w-5 h-5 ${tool.color}`} />
                    )}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-[#0f1419] dark:text-white group-hover:text-[#1d9bf0] transition-colors">
                      {tool.title[currentLang]}
                    </h3>
                    <p className="text-xs text-[#536471] dark:text-[#8b98a5] mt-0.5">
                      {tool.desc[currentLang]}
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-[#8b98a5] group-hover:text-[#1d9bf0] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-all shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
