import React from 'react';
import { Cpu, Shield, Sparkles, Radio } from 'lucide-react';
import { Language } from '../types';

interface TechnicalSpecsProps {
  currentLang: Language;
}

export const TechnicalSpecs: React.FC<TechnicalSpecsProps> = ({ currentLang }) => {
  const specs = [
    {
      title: 'Video Encoding',
      titleAr: 'ترميز وجودة الفيديو',
      value: 'H.264 / MP4 (up to 1080p)',
      sub: currentLang === 'ar' ? 'يدعم دقات متعددة 1080p, 720p, 480p حسب المصدر' : 'Native high-definition streams up to 1080p Full HD',
      icon: Cpu,
    },
    {
      title: 'Audio Bitrate',
      titleAr: 'معدل بت الصوت',
      value: 'High-Bitrate Stereo MP3',
      sub: currentLang === 'ar' ? 'صوت ستيريو نقي عالي الجودة يصل إلى 320kbps' : 'Crystal-clear stereo audio extraction up to 320kbps',
      icon: Radio,
    },
    {
      title: 'Watermark Policy',
      titleAr: 'سياسة العلامة المائية',
      value: 'Watermark-Free Clean Media',
      sub: currentLang === 'ar' ? 'تنزيل نظيف بدون شعارات إضافية للمنصات المدعومة' : 'Direct original media streams without injected overlays',
      icon: Sparkles,
    },
    {
      title: 'Data & Privacy',
      titleAr: 'الخصوصية والأمان',
      value: 'Zero Logs & SSL Encrypted',
      sub: currentLang === 'ar' ? 'لا يتم حفظ أو تتبع مقاطع الفيديو المحملة إطلاقاً' : 'No user tracking, no media storage, end-to-end HTTPS',
      icon: Shield,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto my-12 px-4">
      <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl overflow-hidden shadow-xs transition-colors">
        <div className="p-4 sm:p-5 border-b border-[#eff3f4] dark:border-[#2f3336] bg-[#f7f9f9] dark:bg-[#1e2732] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#1d9bf0]" />
            <span className="font-extrabold text-xs sm:text-sm text-[#0f1419] dark:text-white tracking-tight">
              {currentLang === 'ar' ? 'المواصفات الفنية ومعايير الترميز' : 'Technical Specifications & Encoding Engine'}
            </span>
          </div>
          <span className="text-[11px] font-mono font-semibold text-[#00ba7c] bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
            HD Output Verified
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x dark:divide-[#2f3336] divide-[#eff3f4]">
          {specs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#536471] dark:text-[#8b98a5] mb-1">
                    <Icon className="w-3.5 h-3.5 text-[#1d9bf0]" />
                    <span>{currentLang === 'ar' ? item.titleAr : item.title}</span>
                  </div>
                  <div className="text-base font-extrabold text-[#0f1419] dark:text-white font-mono tracking-tight mb-1">
                    {item.value}
                  </div>
                </div>
                <div className="text-xs text-[#536471] dark:text-[#8b98a5] leading-normal mt-2">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
