import { Language } from '../types';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  navHome: string;
  navMp3: string;
  navHowToUse: string;
  navBlog: string;
  navHistory: string;
  badgeLive: string;
  badgeMp3: string;
  heroTitle: string;
  heroSubtitle: string;
  heroTitleMp3: string;
  heroSubtitleMp3: string;
  categoryVideo: string;
  categoryStream: string;
  categorySpaces: string;
  placeholderVideo: string;
  placeholderStream: string;
  placeholderSpaces: string;
  redirectNotice: string;
  inputPlaceholder: string;
  inputPlaceholderMp3: string;
  pasteBtn: string;
  clearBtn: string;
  downloadBtn: string;
  analyzingBtn: string;
  sampleLinksLabel: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  previewTitle: string;
  formatSelection: string;
  trimmerTitle: string;
  trimmerStart: string;
  trimmerEnd: string;
  downloadingNotice: string;
  downloadComplete: string;
  shareTitle: string;
  qrModalTitle: string;
  qrModalDesc: string;
  close: string;
  copyLink: string;
  linkCopied: string;
  historyTitle: string;
  historyEmpty: string;
  clearHistory: string;
  faqTitle: string;
  faqSubtitle: string;
  supportedDevices: string;
  freeNoLimits: string;
  footerDisclaimer: string;
  footerSsl: string;
  otherTools: string;
  languages: string;
  privacy: string;
  terms: string;
  about: string;
  contact: string;
  disclaimerDmca: string;
  cookiePreferences: string;
  allRightsReserved: string;
  guidesTutorials: string;
  cookieBannerTitle: string;
  cookieBannerDesc: string;
  cookieAcceptAll: string;
  cookieEssentialOnly: string;
  dataSaver: string;
  bestQuality: string;
  speed: string;
  darkMode: string;
  lightMode: string;
  systemMode: string;
  signIn: string;
  signOut: string;
  cloudSync: string;
  syncedWithCloud: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    appName: 'DownMyVid',
    tagline: 'Save public social videos in seconds.',
    navHome: 'Home',
    navMp3: 'MP3 Audio',
    navHowToUse: 'How to Use',
    navBlog: 'Blog',
    navHistory: 'Saved',
    badgeLive: 'Universal Social Media Video Downloader',
    badgeMp3: 'High-Quality Audio Extractor',
    heroTitle: 'Download Public Social Videos in Seconds',
    heroSubtitle: 'Download public videos in HD MP4 from TikTok, YouTube, Instagram, X (Twitter), Facebook, and Threads. Free, fast, zero ad redirects, and no sign-up required.',
    heroTitleMp3: 'Social Media to MP3 Audio Downloader',
    heroSubtitleMp3: 'Extract high-bitrate audio and voice clips directly to your device without quality loss.',
    categoryVideo: 'Video & Media',
    categoryStream: 'Live Streams',
    categorySpaces: 'Audio & Spaces',
    placeholderVideo: 'Paste video link from TikTok, YouTube, Instagram, X, Facebook, Threads...',
    placeholderStream: 'Paste live stream link...',
    placeholderSpaces: 'Paste audio or podcast link...',
    redirectNotice: 'Processing link and extracting media streams...',
    inputPlaceholder: 'Paste any public video link from TikTok, YouTube, Instagram, X, Facebook, Threads...',
    inputPlaceholderMp3: 'Paste public video link to extract audio...',
    pasteBtn: 'Paste',
    clearBtn: 'Clear',
    downloadBtn: 'Download',
    analyzingBtn: 'Extracting...',
    sampleLinksLabel: 'Try instant sample links:',
    howItWorksTitle: 'How DownMyVid Works',
    howItWorksSubtitle: 'Download high-definition videos from any major social platform directly to your mobile device or desktop.',
    step1Title: 'Copy Media Link',
    step1Desc: 'Open TikTok, YouTube, Instagram, X, Facebook, or Threads, tap "Share", and copy the video URL.',
    step2Title: 'Paste Link Here',
    step2Desc: 'Paste the link into the search box above to fetch all available HD media streams instantly.',
    step3Title: 'Save HD Media',
    step3Desc: 'Choose your desired resolution (1080p, 720p, or MP3 audio) and download the file directly to your device.',
    previewTitle: 'Media Preview',
    formatSelection: 'Available Download Formats',
    trimmerTitle: 'Clip Trimmer (Optional)',
    trimmerStart: 'Start',
    trimmerEnd: 'End',
    downloadingNotice: 'Preparing & downloading file...',
    downloadComplete: 'Download started! Check your device downloads.',
    shareTitle: 'Share or Send to Mobile',
    qrModalTitle: 'Scan to Download on Phone',
    qrModalDesc: 'Point your iPhone or Android camera at this QR code to download directly on your phone.',
    close: 'Close',
    copyLink: 'Copy Media Link',
    linkCopied: 'Copied to clipboard!',
    historyTitle: 'Recent Downloads',
    historyEmpty: 'No downloads yet. Download videos from any supported platform to see them here!',
    clearHistory: 'Clear History',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about downloading videos and audio with DownMyVid.',
    supportedDevices: 'Compatible with iPhone iOS, Android, Windows, macOS, and Linux',
    freeNoLimits: 'Free to use · No registration · No limits',
    footerDisclaimer: 'DownMyVid is an independent utility and is not affiliated with ByteDance, Google, Meta, or X Corp. Media availability depends on public platform accessibility.',
    footerSsl: '🔒 SSL Encrypted · ⚡ High Speed CDN Tunnel',
    otherTools: 'Other Downloader Tools',
    languages: 'Languages & Regional Sites',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    about: 'About Us',
    contact: 'Contact Us',
    disclaimerDmca: 'Disclaimer & DMCA',
    cookiePreferences: 'Cookie Preferences',
    allRightsReserved: 'All rights reserved.',
    guidesTutorials: 'How to Use & Tutorials',
    cookieBannerTitle: 'Privacy & Cookie Preferences',
    cookieBannerDesc: 'We use essential local storage (theme, language, and saved download history) plus optional analytics and advertising cookies.',
    cookieAcceptAll: 'Accept All',
    cookieEssentialOnly: 'Essential Only',
    dataSaver: 'Data Saver',
    bestQuality: 'Best Quality',
    speed: 'Download Speed',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    systemMode: 'System (Auto)',
    signIn: 'Sign in with Google',
    signOut: 'Sign out',
    cloudSync: 'Cloud Sync',
    syncedWithCloud: 'Synced with Firebase',
  },
  fr: {
    appName: 'DownMyVid',
    tagline: 'Téléchargez vos vidéos en quelques secondes.',
    navHome: 'Accueil',
    navMp3: 'Audio MP3',
    navHowToUse: 'Comment utiliser',
    navBlog: 'Blog',
    navHistory: 'Enregistrés',
    badgeLive: 'Téléchargeur vidéo multi-plateformes',
    badgeMp3: 'Extraction audio haute qualité',
    heroTitle: 'Téléchargez des vidéos publiques en quelques secondes',
    heroSubtitle: 'Téléchargez des vidéos publiques en HD MP4 depuis TikTok, YouTube, Instagram, X (Twitter), Facebook et Threads. Gratuit, rapide et sans inscription.',
    heroTitleMp3: 'Convertisseur vidéo en audio MP3',
    heroSubtitleMp3: 'Extrayez les pistes audio et voix en haute qualité directement sur votre appareil.',
    categoryVideo: 'Vidéo & Média',
    categoryStream: 'En Direct (Stream)',
    categorySpaces: 'Spaces Audio',
    placeholderVideo: 'Collez le lien de TikTok, YouTube, Instagram, X, Facebook, Threads...',
    placeholderStream: 'Collez le lien du direct...',
    placeholderSpaces: 'Collez le lien audio ou podcast...',
    redirectNotice: 'Traitement du lien et extraction des formats...',
    inputPlaceholder: 'Collez un lien public depuis TikTok, YouTube, Instagram, X, Facebook, Threads...',
    inputPlaceholderMp3: 'Collez le lien pour extraire l’audio MP3...',
    pasteBtn: 'Coller',
    clearBtn: 'Effacer',
    downloadBtn: 'Télécharger',
    analyzingBtn: 'Extraction...',
    sampleLinksLabel: 'Essayer un exemple en 1 clic :',
    howItWorksTitle: 'Comment fonctionne DownMyVid',
    howItWorksSubtitle: 'Notre service fonctionne dans tous les navigateurs mobiles et ordinateurs pour enregistrer des vidéos haute définition.',
    step1Title: 'Copier le lien média',
    step1Desc: 'Ouvrez TikTok, YouTube, Instagram, X, Facebook ou Threads, appuyez sur Partager et copiez le lien.',
    step2Title: 'Coller le lien ici',
    step2Desc: 'Collez le lien dans le champ ci-dessus pour récupérer instantanément tous les formats disponibles.',
    step3Title: 'Choisir la qualité et sauver',
    step3Desc: 'Sélectionnez votre résolution vidéo ou le format audio et téléchargez directement le fichier.',
    previewTitle: 'Aperçu du média extrait',
    formatSelection: 'Formats de téléchargement disponibles',
    trimmerTitle: 'Découpage du clip (Optionnel)',
    trimmerStart: 'Début',
    trimmerEnd: 'Fin',
    downloadingNotice: 'Préparation du téléchargement...',
    downloadComplete: 'Téléchargement lancé avec succès !',
    shareTitle: 'Partager ou envoyer sur mobile',
    qrModalTitle: 'Scanner pour télécharger sur mobile',
    qrModalDesc: 'Scannez ce QR code avec votre smartphone pour enregistrer le fichier.',
    close: 'Fermer',
    copyLink: 'Copier le lien média',
    linkCopied: 'Lien copié !',
    historyTitle: 'Téléchargements récents',
    historyEmpty: 'Aucun téléchargement récent. Téléchargez une vidéo pour la retrouver ici !',
    clearHistory: 'Effacer l’historique',
    faqTitle: 'Questions fréquemment posées',
    faqSubtitle: 'Tout ce que vous devez savoir pour télécharger des vidéos avec DownMyVid.',
    supportedDevices: 'Compatible iPhone iOS, Android, Windows, macOS et Linux',
    freeNoLimits: '100% Gratuit · Sans limite · Sans inscription',
    footerDisclaimer: 'DownMyVid est un utilitaire indépendant et n’est pas affilié à ByteDance, Google, Meta ou X Corp.',
    footerSsl: '🔒 Chiffrement SSL · ⚡ Vitesse CDN maximale',
    otherTools: 'Autres outils',
    languages: 'Langues régionales',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    about: 'À propos',
    contact: 'Nous contacter',
    disclaimerDmca: 'Avertissement & DMCA',
    cookiePreferences: 'Préférences de cookies',
    allRightsReserved: 'Tous droits réservés.',
    guidesTutorials: 'Guide d’utilisation & Tutoriels',
    cookieBannerTitle: 'Confidentialité et cookies',
    cookieBannerDesc: 'Nous utilisons le stockage local essentiel (thème, langue et historique local) ainsi que des cookies optionnels de mesure d’audience et de publicité.',
    cookieAcceptAll: 'Tout accepter',
    cookieEssentialOnly: 'Essentiels uniquement',
    dataSaver: 'Économiseur de données',
    bestQuality: 'Meilleure qualité',
    speed: 'Vitesse de transfert',
    darkMode: 'Mode Sombre',
    lightMode: 'Mode Clair',
    systemMode: 'Système (Auto)',
    signIn: 'Connexion Google',
    signOut: 'Déconnexion',
    cloudSync: 'Synchro Cloud',
    syncedWithCloud: 'Synchronisé via Firebase',
  },
  es: {
    appName: 'DownMyVid',
    tagline: 'Guarda videos sociales en segundos.',
    navHome: 'Inicio',
    navMp3: 'Audio MP3',
    navHowToUse: 'Cómo usar',
    navBlog: 'Blog',
    navHistory: 'Guardados',
    badgeLive: 'Descargador universal de videos sociales',
    badgeMp3: 'Extracción de audio en alta calidad',
    heroTitle: 'Descarga videos públicos en segundos',
    heroSubtitle: 'Descarga videos públicos en HD MP4 desde TikTok, YouTube, Instagram, X (Twitter), Facebook y Threads. Rápido, gratis y sin registro.',
    heroTitleMp3: 'Convertidor de video a audio MP3',
    heroSubtitleMp3: 'Extrae audio nítido y notas de voz directamente en tu dispositivo sin pérdida de calidad.',
    categoryVideo: 'Video y Contenido',
    categoryStream: 'Transmisión en Vivo',
    categorySpaces: 'Spaces de Audio',
    placeholderVideo: 'Pega el enlace de TikTok, YouTube, Instagram, X, Facebook, Threads...',
    placeholderStream: 'Pega el enlace de transmisión en vivo...',
    placeholderSpaces: 'Pega el enlace de audio o podcast...',
    redirectNotice: 'Procesando enlace y extrayendo formatos disponibles...',
    inputPlaceholder: 'Pega cualquier enlace público de TikTok, YouTube, Instagram, X, Facebook, Threads...',
    inputPlaceholderMp3: 'Pega el enlace para extraer audio MP3...',
    pasteBtn: 'Pegar',
    clearBtn: 'Borrar',
    downloadBtn: 'Descargar',
    analyzingBtn: 'Extrayendo...',
    sampleLinksLabel: 'Probar enlaces de ejemplo:',
    howItWorksTitle: 'Cómo funciona DownMyVid',
    howItWorksSubtitle: 'Funciona en cualquier navegador móvil o de escritorio para guardar videos en alta definición.',
    step1Title: 'Copiar enlace del medio',
    step1Desc: 'Abre TikTok, YouTube, Instagram, X, Facebook o Threads, toca Compartir y copia el enlace.',
    step2Title: 'Pegar enlace aquí',
    step2Desc: 'Pega el enlace en el cuadro de búsqueda para obtener al instante todos los formatos disponibles.',
    step3Title: 'Elegir calidad y guardar',
    step3Desc: 'Elige tu resolución preferida o formato MP3 y descarga el archivo directamente.',
    previewTitle: 'Vista previa del contenido',
    formatSelection: 'Formatos de descarga disponibles',
    trimmerTitle: 'Recortar video (Opcional)',
    trimmerStart: 'Inicio',
    trimmerEnd: 'Fin',
    downloadingNotice: 'Preparando y descargando archivo...',
    downloadComplete: '¡Descarga iniciada! Revisa tus descargas.',
    shareTitle: 'Compartir o enviar al móvil',
    qrModalTitle: 'Escanear para descargar en el móvil',
    qrModalDesc: 'Apunta la cámara de tu iPhone o Android a este código QR para descargarlo en tu teléfono.',
    close: 'Cerrar',
    copyLink: 'Copiar enlace directo',
    linkCopied: '¡Enlace copiado al portapapeles!',
    historyTitle: 'Descargas recientes',
    historyEmpty: 'No hay descargas aún. ¡Descarga un video para verlo aquí!',
    clearHistory: 'Borrar historial',
    faqTitle: 'Preguntas Frecuentes',
    faqSubtitle: 'Todo lo que necesitas saber sobre la descarga de videos y audios con DownMyVid.',
    supportedDevices: 'Compatible con iPhone iOS, Android, Windows, macOS y Linux',
    freeNoLimits: '100% Gratis · Sin límites · Sin registro',
    footerDisclaimer: 'DownMyVid es una herramienta independiente no afiliada a ByteDance, Google, Meta ni X Corp.',
    footerSsl: '🔒 Cifrado SSL · ⚡ Túnel CDN de alta velocidad',
    otherTools: 'Otras herramientas',
    languages: 'Idiomas disponibles',
    privacy: 'Política de privacidad',
    terms: 'Términos de servicio',
    about: 'Sobre nosotros',
    contact: 'Contáctanos',
    disclaimerDmca: 'Descargo y DMCA',
    cookiePreferences: 'Preferencias de cookies',
    allRightsReserved: 'Todos los derechos reservados.',
    guidesTutorials: 'Guía de uso y tutoriales',
    cookieBannerTitle: 'Privacidad y preferencias de cookies',
    cookieBannerDesc: 'Usamos almacenamiento local esencial (tema, idioma e historial guardado) además de cookies opcionales de análisis y publicidad.',
    cookieAcceptAll: 'Aceptar todas',
    cookieEssentialOnly: 'Solo esenciales',
    dataSaver: 'Ahorro de datos',
    bestQuality: 'Mejor calidad',
    speed: 'Velocidad de descarga',
    darkMode: 'Modo Oscuro',
    lightMode: 'Modo Claro',
    systemMode: 'Sistema (Auto)',
    signIn: 'Iniciar sesión con Google',
    signOut: 'Cerrar sesión',
    cloudSync: 'Sincronización en la Nube',
    syncedWithCloud: 'Sincronizado con Firebase',
  },
  ar: {
    appName: 'DownMyVid',
    tagline: 'احفظ مقاطع الفيديو في ثوانٍ.',
    navHome: 'الرئيسية',
    navMp3: 'صوت MP3',
    navHowToUse: 'كيفية الاستخدام',
    navBlog: 'المدونة',
    navHistory: 'المحفوظات',
    badgeLive: 'محمل فيديوهات شامل لجميع المنصات',
    badgeMp3: 'استخراج الصوت بجودة فائقة',
    heroTitle: 'تحميل مقاطع الفيديو العامة في ثوانٍ معدودة',
    heroSubtitle: 'قم بتنزيل مقاطع الفيديو العامة بجودة HD MP4 من تيك توك، يوتيوب، إنستغرام، إكس (تويتر)، فيسبوك وثريدز. مجاني وسريع وبدون تسجيل.',
    heroTitleMp3: 'محول الفيديو إلى صوت MP3',
    heroSubtitleMp3: 'استخرج الملفات الصوتية والنوتات الصوتية بجودة عالية مباشرة إلى جهازك.',
    categoryVideo: 'فيديو وميديا (Video)',
    categoryStream: 'بث مباشر (Stream)',
    categorySpaces: 'مساحات صوتية (Spaces)',
    placeholderVideo: 'الصق رابط فيديو من تيك توك، يوتيوب، إنستغرام، إكس، فيسبوك، ثريدز...',
    placeholderStream: 'الصق رابط البث المباشر...',
    placeholderSpaces: 'الصق رابط التسجيل الصوتي أو البودكاست...',
    redirectNotice: 'جاري معالجة الرابط واستخراج صيغ الفيديو...',
    inputPlaceholder: 'الصق أي رابط فيديو عام من تيك توك، يوتيوب، إنستغرام، إكس، فيسبوك، ثريدز...',
    inputPlaceholderMp3: 'الصق رابط الفيديو لاستخراج ملف MP3...',
    pasteBtn: 'لصق',
    clearBtn: 'مسح',
    downloadBtn: 'تحميل',
    analyzingBtn: 'جاري الاستخراج...',
    sampleLinksLabel: 'جرّب روابط تجريبية فورية:',
    howItWorksTitle: 'كيف يعمل DownMyVid؟',
    howItWorksSubtitle: 'تعمل منصتنا على كافة متصفحات الهواتف وأجهزة الكمبيوتر لتحميل مقاطع الفيديو عالية الدقة بسهولة.',
    step1Title: 'نسخ رابط الفيديو',
    step1Desc: 'افتح تيك توك، يوتيوب، إنستغرام، إكس، فيسبوك أو ثريدز، اضغط على مشاركة وانسخ الرابط.',
    step2Title: 'لصق الرابط هنا',
    step2Desc: 'الصق الرابط في مربع البحث أعلاه لاستخراج جميع الجودات المتاحة فوراً.',
    step3Title: 'اختيار الجودة والحفظ',
    step3Desc: 'اختر دقة الفيديو المطلوبة أو صيغة MP3 واحفظ الملف مباشرة على جهازك.',
    previewTitle: 'معاينة الوسائط المستخرجة',
    formatSelection: 'صيغ التحميل المتاحة',
    trimmerTitle: 'قص المقطع (اختياري)',
    trimmerStart: 'البداية',
    trimmerEnd: 'النهاية',
    downloadingNotice: 'جاري تجهيز وتحميل الملف...',
    downloadComplete: 'بدأ التحميل بنجاح! تحقق من مجلد التنزيلات بجهازك.',
    shareTitle: 'مشاركة أو إرسال إلى الجوال',
    qrModalTitle: 'امسح الرمز للتحميل على هاتفك',
    qrModalDesc: 'وجّه كاميرا هاتفك الآيفون أو الأندرويد نحو هذا الرمز لتحميل المقطع مباشرة على هاتفك.',
    close: 'إغلاق',
    copyLink: 'نسخ رابط الوسائط',
    linkCopied: 'تم نسخ الرابط إلى الحافظة!',
    historyTitle: 'سجل التنزيلات الأخيرة',
    historyEmpty: 'لا توجد تنزيلات سابقة. قم بتنزيل فيديو لتجده هنا!',
    clearHistory: 'مسح السجل',
    faqTitle: 'الأسئلة الشائعة',
    faqSubtitle: 'كل ما تحتاج لمعرفته حول تنزيل الفيديوهات والصوتيات مع DownMyVid.',
    supportedDevices: 'متوافق مع جميع أجهزة آيفون، أندرويد، ويندوز، ماك ولينكس',
    freeNoLimits: 'مجاني 100% · بلا حدود · لا يتطلب تسجيل',
    footerDisclaimer: 'DownMyVid هي أداة مساعدة مستقلة وغير تابعة لشركات بايت دانس أو جوجل أو ميتا أو إكس.',
    footerSsl: '🔒 تشفير SSL آمن · ⚡ نفق اتصال سريع عبر CDN',
    otherTools: 'أدوات تحميل أخرى',
    languages: 'المواقع الإقليمية واللغات',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الخدمة',
    about: 'معلومات عنا',
    contact: 'اتصل بنا',
    disclaimerDmca: 'إخلاء المسؤولية و DMCA',
    cookiePreferences: 'تفضيلات ملفات تعريف الارتباط',
    allRightsReserved: 'جميع الحقوق محفوظة.',
    guidesTutorials: 'دليل الاستخدام والشروحات',
    cookieBannerTitle: 'تفضيلات الخصوصية وملفات تعريف الارتباط',
    cookieBannerDesc: 'نستخدم التخزين المحلي الأساسي (المظهر، اللغة، وسجل التنزيلات) بالإضافة إلى ملفات تعريف ارتباط اختيارية للتحليلات والإعلانات.',
    cookieAcceptAll: 'قبول الكل',
    cookieEssentialOnly: 'الأساسية فقط',
    dataSaver: 'توفير البيانات',
    bestQuality: 'أعلى جودة',
    speed: 'سرعة النقل',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    systemMode: 'تلقائي (حسب النظام)',
    signIn: 'تسجيل الدخول عبر Google',
    signOut: 'تسجيل الخروج',
    cloudSync: 'المزامنة السحابية',
    syncedWithCloud: 'متزامن مع Firebase',
  },
};
