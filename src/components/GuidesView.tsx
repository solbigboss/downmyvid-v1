import React from 'react';
import { Smartphone, Monitor, Music, ArrowRight, Layers, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface GuidesViewProps {
  currentLang: Language;
  onBackToHome: () => void;
}

const GUIDES_COPY = {
  title: {
    en: 'How to Download Social Media Videos on iPhone, Android & PC',
    fr: 'Comment télécharger des vidéos sur iPhone, Android et PC',
    es: 'Cómo descargar videos de redes sociales en iPhone, Android y PC',
    ar: 'كيفية تحميل مقاطع الفيديو من مواقع التواصل على آيفون وأندرويد والكمبيوتر',
  },
  subtitle: {
    en: 'Complete step-by-step instructions to save public videos from TikTok, YouTube, Instagram, X, Facebook, and Threads without software.',
    fr: 'Instructions complètes étape par étape pour enregistrer des vidéos publiques depuis TikTok, YouTube, Instagram, X, Facebook et Threads sans logiciel.',
    es: 'Instrucciones paso a paso para guardar videos públicos de TikTok, YouTube, Instagram, X, Facebook y Threads sin instalar programas.',
    ar: 'دليل شامل خطوة بخطوة لحفظ الفيديوهات العامة من تيك توك، يوتيوب، إنستغرام، إكس، فيسبوك وثريدز بدون أي برامج.',
  },
  supportedPlatformsTitle: {
    en: 'Supported Platforms & Formats',
    fr: 'Plateformes et formats pris en charge',
    es: 'Plataformas y formatos soportados',
    ar: 'المنصات والصيغ المدعومة',
  },
  platforms: [
    { name: 'TikTok', formats: 'HD MP4 (Watermark-free) & Original Audio MP3' },
    { name: 'YouTube', formats: 'Shorts & Videos up to 1080p Full HD' },
    { name: 'Instagram', formats: 'Reels, Stories, Carousels & Video Posts' },
    { name: 'X (Twitter)', formats: 'HD MP4, Looping GIFs & Voice Spaces' },
    { name: 'Facebook', formats: 'Watch Videos, Public Group Clips & Reels' },
    { name: 'Threads', formats: '1080p MP4 Videos & Voice Clips' },
  ],
  iosTitle: {
    en: 'How to Download on iPhone & iPad (iOS Safari)',
    fr: 'Comment télécharger sur iPhone et iPad (Safari iOS)',
    es: 'Cómo descargar en iPhone y iPad (Safari iOS)',
    ar: 'طريقة التحميل على آيفون وآيباد (Safari iOS)',
  },
  iosSubtitle: {
    en: 'Save directly into Apple Photos Camera Roll without third-party apps',
    fr: 'Enregistrez directement dans la pellicule Photos sans application tierce',
    es: 'Guarda directamente en el Carrete de Fotos sin aplicaciones adicionales',
    ar: 'الحفظ المباشر في ألبوم الكاميرا (Photos) بدون تطبيقات خارجية',
  },
  iosSteps: {
    en: [
      { title: 'Copy Video Link', desc: 'Open TikTok, YouTube, Instagram, X, Facebook, or Threads. Tap the Share button and select "Copy Link".' },
      { title: 'Fetch in Safari', desc: 'Open Safari, visit DownMyVid, paste your link into the search box, and tap Download.' },
      { title: 'Save to Camera Roll', desc: 'Tap the blue Download arrow in Safari\'s address bar, open the video, tap Share (box with arrow), and choose "Save Video".' },
    ],
    fr: [
      { title: 'Copier le lien vidéo', desc: 'Ouvrez TikTok, YouTube, Instagram, X, Facebook ou Threads, appuyez sur Partager et sélectionnez "Copier le lien".' },
      { title: 'Analyser dans Safari', desc: 'Ouvrez Safari, accédez à DownMyVid, collez votre lien et cliquez sur Télécharger.' },
      { title: 'Enregistrer dans Photos', desc: 'Appuyez sur la flèche bleue de téléchargement de Safari, ouvrez la vidéo, appuyez sur Partager puis "Enregistrer la vidéo".' },
    ],
    es: [
      { title: 'Copiar enlace del video', desc: 'Abre TikTok, YouTube, Instagram, X, Facebook o Threads, toca Compartir y selecciona "Copiar enlace".' },
      { title: 'Pegar en Safari', desc: 'Abre Safari, entra a DownMyVid, pega el enlace y presiona Descargar.' },
      { title: 'Guardar en Fotos', desc: 'Toca la flecha azul de descargas en Safari, abre el video, toca Compartir y elige "Guardar video".' },
    ],
    ar: [
      { title: 'نسخ رابط الفيديو', desc: 'افتح تيك توك، يوتيوب، إنستغرام، إكس، فيسبوك أو ثريدز، اضغط على مشاركة واختر "نسخ الرابط".' },
      { title: 'التحليل في سفاري', desc: 'افتح متصفح سفاري، ادخل إلى DownMyVid، الصق الرابط واضغط على تحميل.' },
      { title: 'الحفظ في ألبوم الكاميرا', desc: 'اضغط على سهم التنزيل الأزرق في سفاري، وافتح الفيديو واضغط على مشاركة ثم "حفظ الفيديو".' },
    ],
  },
  androidTitle: {
    en: 'How to Download on Android Devices',
    fr: 'Comment télécharger sur les appareils Android',
    es: 'Cómo descargar en dispositivos Android',
    ar: 'طريقة التحميل على هواتف وأجهزة أندرويد',
  },
  androidSubtitle: {
    en: 'Samsung, Google Pixel, Xiaomi, OnePlus & all Android browsers',
    fr: 'Samsung, Google Pixel, Xiaomi, OnePlus et tous les navigateurs Android',
    es: 'Samsung, Google Pixel, Xiaomi, OnePlus y todos los navegadores Android',
    ar: 'متوافق مع سامسونج، جوجل بكسل، شاومي، ون بلس وجميع متصفحات أندرويد',
  },
  androidSteps: {
    en: [
      { title: 'Copy Link', desc: 'Tap Share on any public video in your favorite app and select "Copy Link".' },
      { title: 'Paste & Download', desc: 'Open Chrome or Firefox, paste the URL on DownMyVid, and select your preferred HD resolution.' },
      { title: 'Direct Access', desc: 'The MP4 file downloads straight into your device "Downloads" folder and appears immediately in your Gallery app.' },
    ],
    fr: [
      { title: 'Copier le lien', desc: 'Appuyez sur Partager sur n\'importe quelle vidéo publique et sélectionnez "Copier le lien".' },
      { title: 'Coller et télécharger', desc: 'Ouvrez Chrome ou votre navigateur, collez l\'URL sur DownMyVid et choisissez la résolution souhaitée.' },
      { title: 'Accès direct', desc: 'Le fichier MP4 est enregistré directement dans votre dossier Téléchargements et apparaît dans votre Galerie.' },
    ],
    es: [
      { title: 'Copiar enlace', desc: 'Toca Compartir en cualquier video público y selecciona "Copiar enlace".' },
      { title: 'Pegar y descargar', desc: 'Abre Chrome, pega la URL en DownMyVid y elige la calidad deseada.' },
      { title: 'Acceso directo', desc: 'El archivo MP4 se descarga directo en tu carpeta Descargas y se muestra al instante en la Galería.' },
    ],
    ar: [
      { title: 'نسخ الرابط', desc: 'اضغط على زر المشاركة أسفل الفيديو في تطبيقك المفضل واختر "نسخ الرابط".' },
      { title: 'اللصق والتحميل', desc: 'افتح متصفح كروم، الصق الرابط في DownMyVid واختر جودة الفيديو المناسبة.' },
      { title: 'المعاينة والحفظ', desc: 'يتم حفظ ملف MP4 مباشرة في مجلد التنزيلات ويظهر فوراً في معرض الصور بجهازك.' },
    ],
  },
  pcTitle: {
    en: 'How to Download on PC & Mac',
    fr: 'Comment télécharger sur PC et Mac',
    es: 'Cómo descargar en PC y Mac',
    ar: 'طريقة التحميل على أجهزة الكمبيوتر وماك',
  },
  pcSubtitle: {
    en: 'High-speed browser downloads on Windows, macOS, and Linux',
    fr: 'Téléchargements ultra-rapides sur Windows, macOS et Linux',
    es: 'Descargas de alta velocidad en Windows, macOS y Linux',
    ar: 'تنزيل فائق السرعة عبر متصفحات ويندوز، ماك ولينكس',
  },
  pcSteps: {
    en: [
      { title: 'Copy URL', desc: 'Copy the URL from the browser address bar or by right-clicking the video.' },
      { title: 'Extract Media', desc: 'Paste the link into DownMyVid and click Download to inspect all resolutions.' },
      { title: 'Save File', desc: 'Click Download next to 1080p Full HD or MP3 to save the file directly to your disk.' },
    ],
    fr: [
      { title: 'Copier l\'URL', desc: 'Copiez l\'URL depuis la barre d\'adresse ou via un clic droit sur la vidéo.' },
      { title: 'Extraire le média', desc: 'Collez le lien dans DownMyVid et cliquez sur Télécharger pour afficher les formats.' },
      { title: 'Enregistrer le fichier', desc: 'Cliquez sur Télécharger à côté de 1080p ou MP3 pour sauvegarder le fichier sur votre disque.' },
    ],
    es: [
      { title: 'Copiar URL', desc: 'Copia la URL de la barra del navegador o haz clic derecho sobre el video.' },
      { title: 'Extraer medios', desc: 'Pega el enlace en DownMyVid y haz clic en Descargar para ver los formatos disponibles.' },
      { title: 'Guardar archivo', desc: 'Haz clic en Descargar junto a 1080p Full HD o MP3 para guardar el archivo en tu equipo.' },
    ],
    ar: [
      { title: 'نسخ الرابط', desc: 'انسخ رابط الفيديو من شريط عنوان المتصفح أو بالنقر بزر الفأرة الأيمن على الفيديو.' },
      { title: 'استخراج الصيغ', desc: 'الصق الرابط في DownMyVid واضغط تحميل لعرض جميع الجودات المتاحة.' },
      { title: 'حفظ الملف', desc: 'اضغط على زر التحميل بجوار دقة 1080p أو صيغة MP3 لحفظ الملف على القرص فوراً.' },
    ],
  },
  audioTitle: {
    en: 'Extracting MP3 Audio from Social Videos',
    fr: 'Extraire l\'audio MP3 depuis des vidéos sociales',
    es: 'Extracción de audio MP3 desde videos sociales',
    ar: 'استخراج صوت MP3 عالي الدقة من مقاطع الفيديو',
  },
  audioDesc: {
    en: 'DownMyVid provides high-fidelity audio stream extraction, allowing you to convert public video streams, podcasts, and interviews into standalone MP3 audio files with high bitrate stereo quality.',
    fr: 'DownMyVid permet d\'extraire directement la piste audio des vidéos publiques, podcasts et interviews pour les enregistrer au format MP3 stéréo haute fidélité.',
    es: 'DownMyVid permite extraer la pista de audio de videos públicos, podcasts y entrevistas para guardarlos como archivos MP3 estéreo de alta calidad.',
    ar: 'توفر تقنية DownMyVid إمكانية استخراج المسار الصوتي عالي الدقة من مقاطع الفيديو العامة والبودكاست والمقابلات وحفظها كملفات MP3 ستيريو بنقاء صوتي ممتاز.',
  },
  backBtn: {
    en: 'Back to Downloader Tool',
    fr: 'Retour à l\'outil de téléchargement',
    es: 'Volver a la herramienta de descarga',
    ar: 'العودة إلى أداة التحميل',
  },
};

export const GuidesView: React.FC<GuidesViewProps> = ({ currentLang, onBackToHome }) => {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-2xl sm:text-4xl font-black text-[#0f1419] dark:text-white tracking-tight mb-3">
          {GUIDES_COPY.title[currentLang]}
        </h1>
        <p className="text-sm sm:text-base text-[#536471] dark:text-[#8b98a5]">
          {GUIDES_COPY.subtitle[currentLang]}
        </p>
      </div>

      <div className="space-y-8">
        {/* Supported Platforms Strip */}
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#1d9bf0] flex items-center justify-center font-bold">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#0f1419] dark:text-white">
                {GUIDES_COPY.supportedPlatformsTitle[currentLang]}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {GUIDES_COPY.platforms.map((p, idx) => (
              <div key={idx} className="p-3 bg-[#f7f9f9] dark:bg-[#1e2732] rounded-xl border border-[#eff3f4] dark:border-[#2f3336] text-left rtl:text-right">
                <span className="font-bold text-sm text-[#0f1419] dark:text-white block mb-0.5">
                  {p.name}
                </span>
                <span className="text-xs text-[#536471] dark:text-[#8b98a5]">{p.formats}</span>
              </div>
            ))}
          </div>
        </div>

        {/* iPhone Guide Card */}
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#e8f5fe] dark:bg-[#1d9bf0]/20 text-[#1d9bf0] flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#0f1419] dark:text-white">
                {GUIDES_COPY.iosTitle[currentLang]}
              </h2>
              <p className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {GUIDES_COPY.iosSubtitle[currentLang]}
              </p>
            </div>
          </div>

          <ol className="space-y-4 text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
            {GUIDES_COPY.iosSteps[currentLang].map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#0f1419] dark:bg-[#1d9bf0] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <strong className="text-[#0f1419] dark:text-white">{step.title}:</strong>{' '}
                  {step.desc}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Android Guide Card */}
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-[#00ba7c] flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#0f1419] dark:text-white">
                {GUIDES_COPY.androidTitle[currentLang]}
              </h2>
              <p className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {GUIDES_COPY.androidSubtitle[currentLang]}
              </p>
            </div>
          </div>

          <ol className="space-y-4 text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
            {GUIDES_COPY.androidSteps[currentLang].map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#00ba7c] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <strong className="text-[#0f1419] dark:text-white">{step.title}:</strong>{' '}
                  {step.desc}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Desktop PC & Mac Guide Card */}
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-[#7856ff] flex items-center justify-center font-bold">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#0f1419] dark:text-white">
                {GUIDES_COPY.pcTitle[currentLang]}
              </h2>
              <p className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {GUIDES_COPY.pcSubtitle[currentLang]}
              </p>
            </div>
          </div>

          <ol className="space-y-4 text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
            {GUIDES_COPY.pcSteps[currentLang].map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#7856ff] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <strong className="text-[#0f1419] dark:text-white">{step.title}:</strong>{' '}
                  {step.desc}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* High-Fidelity Audio Guide Card */}
        <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#ffad1f]/15 dark:bg-[#ffad1f]/20 text-[#ffad1f] flex items-center justify-center font-bold">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#0f1419] dark:text-white">
                {GUIDES_COPY.audioTitle[currentLang]}
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5] leading-relaxed">
            {GUIDES_COPY.audioDesc[currentLang]}
          </p>
        </div>

        {/* Back to Home Button */}
        <div className="text-center pt-4">
          <button
            onClick={onBackToHome}
            className="touch-target px-8 py-3.5 bg-[#0f1419] hover:bg-[#272c30] dark:bg-[#1d9bf0] dark:hover:bg-[#1a8cd8] text-white text-sm font-bold rounded-2xl inline-flex items-center gap-2 transition-transform active:scale-95 shadow-md"
          >
            <ArrowRight className="w-4 h-4 rotate-180 rtl:rotate-0" />
            <span>{GUIDES_COPY.backBtn[currentLang]}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
