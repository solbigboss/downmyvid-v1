import React from 'react';
import { Cpu, Shield, Sparkles, Radio } from 'lucide-react';
import { Language } from '../types';

interface TechnicalSpecsProps {
  currentLang: Language;
}

const LABELS = {
  headerTitle: {
    en: 'Technical Specifications & Encoding Engine',
    fr: 'Spécifications Techniques & Moteur d\'Encodage',
    es: 'Especificaciones Técnicas y Motor de Codificación',
    ar: 'المواصفات الفنية ومعايير الترميز',
  },
  verifiedBadge: {
    en: 'HD Output Verified',
    fr: 'Sortie HD Vérifiée',
    es: 'Salida HD Verificada',
    ar: 'تم التحقق من جودة HD',
  },
};

export const TechnicalSpecs: React.FC<TechnicalSpecsProps> = ({ currentLang }) => {
  const specs = [
    {
      title: {
        en: 'Video Encoding',
        fr: 'Encodage Vidéo',
        es: 'Codificación de Video',
        ar: 'ترميز وجودة الفيديو',
      },
      value: {
        en: 'H.264 / MP4 (up to 1080p)',
        fr: 'H.264 / MP4 (jusqu\'à 1080p)',
        es: 'H.264 / MP4 (hasta 1080p)',
        ar: 'H.264 / MP4 (حتى 1080p)',
      },
      sub: {
        en: 'Native high-definition streams up to 1080p Full HD',
        fr: 'Flux haute définition d\'origine jusqu\'à Full HD 1080p',
        es: 'Transmisiones nativas de alta definición hasta 1080p Full HD',
        ar: 'يدعم دقات متعددة 1080p, 720p, 480p حسب المصدر',
      },
      icon: Cpu,
    },
    {
      title: {
        en: 'Audio Bitrate',
        fr: 'Débit Audio',
        es: 'Tasa de Bits de Audio',
        ar: 'معدل بت الصوت',
      },
      value: {
        en: 'High-Bitrate Stereo MP3',
        fr: 'Audio Stéréo MP3 Haut Débit',
        es: 'MP3 Estéreo de Alta Calidad',
        ar: 'MP3 ستيريو عالي الجودة',
      },
      sub: {
        en: 'Crystal-clear stereo audio extraction up to 320kbps',
        fr: 'Extraction audio stéréo d\'une clarté cristalline jusqu\'à 320 kbps',
        es: 'Extracción de audio estéreo nítido de hasta 320 kbps',
        ar: 'صوت ستيريو نقي عالي الجودة يصل إلى 320kbps',
      },
      icon: Radio,
    },
    {
      title: {
        en: 'Watermark Policy',
        fr: 'Politique de Filigrane',
        es: 'Política de Marca de Agua',
        ar: 'سياسة العلامة المائية',
      },
      value: {
        en: 'Watermark-Free Clean Media',
        fr: 'Médias Propres Sans Filigrane',
        es: 'Archivos Limpios Sin Marca de Agua',
        ar: 'وسائط نقية بدون علامة مائية',
      },
      sub: {
        en: 'Direct original media streams without injected overlays',
        fr: 'Flux médias originaux directs sans logos ni superpositions ajoutés',
        es: 'Flujos de medios originales directos sin marcas superpuestas',
        ar: 'تنزيل نظيف بدون شعارات إضافية للمنصات المدعومة',
      },
      icon: Sparkles,
    },
    {
      title: {
        en: 'Data & Privacy',
        fr: 'Données & Confidentialité',
        es: 'Datos y Privacidad',
        ar: 'الخصوصية والأمان',
      },
      value: {
        en: 'Zero Logs & SSL Encrypted',
        fr: 'Zéro Journal & Chiffrement SSL',
        es: 'Sin Registros y Cifrado SSL',
        ar: 'سجلات صفرية وتشفير SSL',
      },
      sub: {
        en: 'No user tracking, no media storage, end-to-end HTTPS',
        fr: 'Aucun suivi utilisateur, aucun stockage de médias, HTTPS de bout en bout',
        es: 'Sin seguimiento de usuarios, sin almacenamiento, HTTPS de extremo a extremo',
        ar: 'لا يتم حفظ أو تتبع مقاطع الفيديو المحملة إطلاقاً',
      },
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
              {LABELS.headerTitle[currentLang]}
            </span>
          </div>
          <span className="text-[11px] font-mono font-semibold text-[#00ba7c] bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
            {LABELS.verifiedBadge[currentLang]}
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
                    <span>{item.title[currentLang]}</span>
                  </div>
                  <div className="text-base font-extrabold text-[#0f1419] dark:text-white font-mono tracking-tight mb-1">
                    {item.value[currentLang]}
                  </div>
                </div>
                <div className="text-xs text-[#536471] dark:text-[#8b98a5] leading-normal mt-2">
                  {item.sub[currentLang]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
