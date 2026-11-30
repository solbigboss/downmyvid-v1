import { Language } from '../types';

export type PlatformSlug = 'x' | 'instagram' | 'tiktok' | 'facebook' | 'threads' | 'youtube';

export interface PlatformFaq {
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export interface PlatformConfig {
  slug: PlatformSlug;
  name: string;
  canonicalPath: string;
  badge: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  placeholder: Record<Language, string>;
  primaryColor: string;
  themeClass: {
    badgeBg: string;
    badgeText: string;
    buttonBg: string;
    buttonText: string;
    buttonHover: string;
    cardBorder: string;
    accentGradient: string;
    dotColor: string;
  };
  sampleUrl: string;
  sampleLabel: string;
  features: Record<Language, string[]>;
  supportedMediaTitle: Record<Language, string>;
  supportedMedia: Record<Language, { title: string; desc: string }[]>;
  stepGuidanceTitle: Record<Language, string>;
  stepGuidance: Record<Language, { title: string; desc: string }[]>;
  deviceSavingTitle: Record<Language, string>;
  deviceSaving: Record<Language, { title: string; desc: string }[]>;
  faqsTitle: Record<Language, string>;
  faqs: PlatformFaq[];
}

export const PLATFORMS_CONFIG: Record<PlatformSlug, PlatformConfig> = {
  x: {
    slug: 'x',
    name: 'X (Twitter)',
    canonicalPath: '/x-video-downloader',
    badge: {
      en: 'X / Twitter Video & GIF Downloader',
      fr: 'Téléchargeur de Vidéos & GIF X / Twitter',
      es: 'Descargador de Videos y GIF de X / Twitter',
      ar: 'محمل فيديوهات ومتحركات X / تويتر',
    },
    title: {
      en: 'X / Twitter Video Downloader (HD MP4)',
      fr: 'Téléchargeur de Vidéos X / Twitter (HD MP4)',
      es: 'Descargador de Videos de X / Twitter (HD MP4)',
      ar: 'تحميل فيديوهات X وتويتر بجودة عالية (HD MP4)',
    },
    subtitle: {
      en: 'Download public X (Twitter) videos, GIFs, and media clips in original HD MP4 quality directly to your iPhone, Android, or PC without software.',
      fr: 'Téléchargez des vidéos, GIF et clips X (Twitter) publics en qualité HD MP4 d\'origine directement sur votre smartphone ou ordinateur.',
      es: 'Descarga videos, GIF y clips públicos de X (Twitter) en calidad HD MP4 original directamente en tu teléfono o computadora sin programas.',
      ar: 'قم بتنزيل مقاطع فيديو ومتحركات X (تويتر) العامة بجودة HD MP4 الأصلية مباشرة إلى هاتفك أو حاسوبك بدون برامج.',
    },
    placeholder: {
      en: 'Paste X / Twitter link (e.g. https://x.com/user/status/...)',
      fr: 'Collez le lien X / Twitter (ex. https://x.com/user/status/...)',
      es: 'Pega el enlace de X / Twitter (ej. https://x.com/user/status/...)',
      ar: 'الصق رابط X أو تويتر (مثال: https://x.com/user/status/...)',
    },
    primaryColor: '#1d9bf0',
    themeClass: {
      badgeBg: 'bg-[#e8f5fe] dark:bg-[#1d9bf0]/20',
      badgeText: 'text-[#1d9bf0]',
      buttonBg: 'bg-[#1d9bf0] hover:bg-[#1a8cd8]',
      buttonText: 'text-white',
      buttonHover: 'hover:bg-[#1a8cd8]',
      cardBorder: 'border-[#1d9bf0]/30',
      accentGradient: 'from-[#1d9bf0] to-[#0072b2]',
      dotColor: '#1d9bf0',
    },
    sampleUrl: 'https://x.com/SpaceX/status/1858974577884848248',
    sampleLabel: 'SpaceX Starship Flight 6',
    features: {
      en: ['1080p, 720p & Native Resolutions', 'Fast Single-Click Extraction', 'Save Directly to Camera Roll or PC', '100% Free with No Registration'],
      fr: ['Résolutions natives 1080p et 720p', 'Extraction rapide en 1 clic', 'Enregistrement direct sur mobile ou PC', '100% gratuit sans inscription'],
      es: ['Resoluciones nativas en 1080p y 720p', 'Extracción rápida en un clic', 'Guarda directo en galería o PC', '100% gratis sin registro'],
      ar: ['دقة أصلية 1080p و 720p بدون ضغط', 'استخراج فوري بنقرة واحدة', 'حفظ مباشر في المعرض أو التنزيلات', 'مجاني بالكامل بدون تسجيل حساب'],
    },
    supportedMediaTitle: {
      en: 'Supported X / Twitter Media Formats',
      fr: 'Formats de médias X / Twitter pris en charge',
      es: 'Formatos de medios de X / Twitter compatibles',
      ar: 'صيغ وسائط X وتويتر المدعومة',
    },
    supportedMedia: {
      en: [
        { title: 'Public Tweet Videos', desc: 'Standard video attachments uploaded to public posts in up to 1080p Full HD resolution.' },
        { title: 'X Animated GIFs', desc: 'X converts GIFs into looping MP4 files; our parser grabs the clean looping MP4 stream.' },
        { title: 'Long-Form Creator Videos', desc: 'Extended videos posted by X Premium and verified accounts up to several hours long.' },
        { title: 'Broadcast Clips & Threads', desc: 'Video clips embedded in multi-tweet threads and public live stream replays.' },
      ],
      fr: [
        { title: 'Vidéos de tweets publics', desc: 'Vidéos intégrées dans des publications publiques jusqu\'en 1080p Full HD.' },
        { title: 'GIFs animés X', desc: 'X stocke les GIFs sous forme de boucles MP4 ; notre outil extrait le flux MP4 fluide.' },
        { title: 'Vidéos longues de créateurs', desc: 'Vidéos étendues publiées par les comptes X Premium et vérifiés.' },
        { title: 'Clips de fils et rediffusions', desc: 'Vidéos intégrées dans les discussions et rediffusions de diffusions publiques.' },
      ],
      es: [
        { title: 'Videos de tweets públicos', desc: 'Videos adjuntos en publicaciones públicas en resolución hasta 1080p Full HD.' },
        { title: 'GIFs animados de X', desc: 'X convierte GIFs a MP4 en bucle; nuestro extractor descarga el archivo MP4 limpio.' },
        { title: 'Videos largos de creadores', desc: 'Videos de larga duración publicados por cuentas de X Premium.' },
        { title: 'Clips de hilos y transmisiones', desc: 'Fragmentos de video en hilos y repeticiones de transmisiones públicas.' },
      ],
      ar: [
        { title: 'مقاطع الفيديو في التغريدات العامة', desc: 'مقاطع الفيديو المرفقة بالتغريدات العامة بدقة تصل إلى 1080p Full HD.' },
        { title: 'الصور المتحركة GIF', desc: 'يقوم إكس بتحويل ملفات GIF إلى فيديوهات MP4 مكررة، وتقوم أداتنا باستخراج ملف MP4 النقي.' },
        { title: 'مقاطع الفيديو الطويلة لصناع المحتوى', desc: 'الفيديوهات الطويلة المنشورة من حسابات إكس بريميوم والموثقة.' },
        { title: 'مقاطع الثريد والبث المباشر', desc: 'مقاطع الفيديو المدمجة في سلاسل التغريدات وتسجيلات البث المتاح للعامة.' },
      ],
    },
    stepGuidanceTitle: {
      en: 'How to Download X (Twitter) Videos Step by Step',
      fr: 'Comment télécharger des vidéos X (Twitter) étape par étape',
      es: 'Cómo descargar videos de X (Twitter) paso a paso',
      ar: 'خطوات تحميل فيديوهات X وتويتر بالتفصيل',
    },
    stepGuidance: {
      en: [
        { title: '1. Copy Tweet Video URL', desc: 'Open X (Twitter), navigate to the video post, click the Share icon beneath the post, and select "Copy link".' },
        { title: '2. Paste in DownMyVid', desc: 'Paste the copied URL into the search box above. Our link parser instantly queries the X media stream CDN.' },
        { title: '3. Select Quality & Save', desc: 'Pick your preferred resolution (1080p, 720p, or 480p MP4) and tap Download. The file saves directly to your device.' },
      ],
      fr: [
        { title: '1. Copier le lien du tweet', desc: 'Ouvrez X, accédez à la vidéo, appuyez sur l\'icône Partager et sélectionnez "Copier le lien".' },
        { title: '2. Coller dans DownMyVid', desc: 'Collez le lien dans le champ ci-dessus. Notre système interroge instantanément le flux média.' },
        { title: '3. Choisir la qualité et enregistrer', desc: 'Sélectionnez 1080p ou 720p et téléchargez le fichier directement sur votre appareil.' },
      ],
      es: [
        { title: '1. Copiar enlace del tweet', desc: 'Abre X, ve a la publicación del video, toca Compartir y elige "Copiar enlace".' },
        { title: '2. Pegar en DownMyVid', desc: 'Pega el enlace en el buscador superior. Nuestro sistema analiza de inmediato el flujo de video.' },
        { title: '3. Elegir resolución y guardar', desc: 'Selecciona 1080p o 720p MP4 y presiona Descargar para guardar el archivo en tu dispositivo.' },
      ],
      ar: [
        { title: '1. نسخ رابط التغريدة', desc: 'افتح تطبيق إكس، وتوجه إلى الفيديو واضغط على زر المشاركة ثم اختر "نسخ الرابط".' },
        { title: '2. اللصق في DownMyVid', desc: 'الصق الرابط في الحقل أعلاه وسيقوم نظامنا بتحليل مسارات البث المتاحة فوراً.' },
        { title: '3. اختيار الدقة والتنزيل', desc: 'اختر دقة 1080p أو 720p واضغط تحميل ليتم حفظ المقطع مباشرة على جهازك.' },
      ],
    },
    deviceSavingTitle: {
      en: 'Saving to iPhone Camera Roll vs. Android & Desktop',
      fr: 'Enregistrement sur iPhone (Photos) vs Android & Ordinateur',
      es: 'Guardar en Fotos de iPhone vs Android y Computadora',
      ar: 'طريقة الحفظ على آيفون (معرض الصور) مقابل أندرويد والكمبيوتر',
    },
    deviceSaving: {
      en: [
        { title: 'iOS Safari Camera Roll', desc: 'On iPhone, tap Download in Safari. Tap the blue arrow in the URL bar, open Downloads, tap the Share icon, and select "Save Video" to place it directly in Apple Photos.' },
        { title: 'Android Chrome & Gallery', desc: 'On Android, tapping Download automatically saves the MP4 file to your Downloads folder and makes it immediately visible in Google Photos or your default Gallery app.' },
        { title: 'Windows & Mac Desktop', desc: 'On PC or Mac, files save to your standard Downloads folder with zero extra software required. You can play them in VLC, QuickTime, or Windows Media Player.' },
      ],
      fr: [
        { title: 'Appareils iOS (iPhone / iPad)', desc: 'Sur Safari, appuyez sur Télécharger. Touchez la flèche bleue, ouvrez le fichier, appuyez sur Partager et choisissez "Enregistrer la vidéo" pour l\'ajouter à Photos.' },
        { title: 'Appareils Android', desc: 'Le téléchargement dans Chrome enregistre directement le fichier MP4 dans le dossier Téléchargements et l\'affiche dans Google Photos.' },
        { title: 'Ordinateurs Windows et Mac', desc: 'Les fichiers sont sauvegardés dans votre dossier Téléchargements habituel, lisibles directement avec VLC ou QuickTime.' },
      ],
      es: [
        { title: 'iPhone y iPad (iOS)', desc: 'En Safari, pulsa Descargar. Toca la flecha azul de descargas, abre el video, pulsa Compartir y selecciona "Guardar video" para verlo en la app Fotos.' },
        { title: 'Dispositivos Android', desc: 'Al descargar con Chrome, el video se guarda automáticamente en Descargas y aparece de inmediato en tu Galería o Google Fotos.' },
        { title: 'Windows y Mac', desc: 'El archivo MP4 se guarda en tu carpeta de Descargas estándar sin necesidad de software adicional.' },
      ],
      ar: [
        { title: 'هواتف آيفون وآيباد (iOS)', desc: 'في متصفح سفاري اضغط تحميل، ثم اضغط على سهم التنزيلات الأزرق وافتح المقطع واضغط مشاركة ثم "حفظ الفيديو" ليظهر في تطبيق الصور.' },
        { title: 'هواتف أندرويد', desc: 'يتم حفظ ملف MP4 مباشرة في مجلد التنزيلات ويظهر تلقائياً في تطبيق الاستوديو أو صور Google.' },
        { title: 'أجهزة الكمبيوتر (ويندوز وماك)', desc: 'يتم حفظ الملف في مجلد التنزيلات الرئيسي ويمكن تشغيله مباشرة على أي مشغل وسائط.' },
      ],
    },
    faqsTitle: {
      en: 'Frequently Asked Questions about X Video Downloader',
      fr: 'Questions fréquentes sur le téléchargeur de vidéos X',
      es: 'Preguntas frecuentes sobre el descargador de X',
      ar: 'الأسئلة الشائعة حول تحميل فيديوهات X وتويتر',
    },
    faqs: [
      {
        question: {
          en: 'Can I download videos from private X accounts?',
          fr: 'Puis-je télécharger des vidéos depuis des comptes X privés ?',
          es: '¿Puedo descargar videos de cuentas privadas de X?',
          ar: 'هل يمكنني تنزيل مقاطع فيديو من حسابات إكس الخاصة؟',
        },
        answer: {
          en: 'No. DownMyVid strictly supports publicly accessible tweets and media. We respect creator privacy and cannot extract media from protected or private profiles.',
          fr: 'Non. DownMyVid ne prend en charge que les tweets et médias publics. Nous respectons la confidentialité des créateurs et n\'accédons pas aux comptes privés.',
          es: 'No. DownMyVid solo admite tweets y medios públicos. Respetamos la privacidad de los usuarios y no extraemos contenido de cuentas privadas.',
          ar: 'لا. يدعم DownMyVid حصرياً التغريدات المتاحة للجمهور العام احتراماً لخصوصية المستخدمين.',
        },
      },
      {
        question: {
          en: 'How do I download an animated Twitter GIF as an MP4 file?',
          fr: 'Comment télécharger un GIF Twitter animé sous forme de fichier MP4 ?',
          es: '¿Cómo descargo un GIF animado de Twitter como archivo MP4?',
          ar: 'كيف أقوم بتحميل صورة GIF متحركة من تويتر كملف MP4؟',
        },
        answer: {
          en: 'Twitter natively stores all animated GIFs as looping MP4 video streams. When you paste an X GIF link into DownMyVid, you will receive the clean looping MP4 file ready to share on WhatsApp, Telegram, or Discord.',
          fr: 'Twitter enregistre tous les GIFs animés sous forme de vidéos MP4 en boucle. DownMyVid extrait le fichier MP4 propre directement prêt à être partagé.',
          es: 'Twitter guarda los GIFs animados como secuencias de video MP4 en bucle. Al pegar el enlace, DownMyVid te entrega el archivo MP4 limpio listo para compartir.',
          ar: 'يقوم تويتر بتخزين جميع صور GIF على شكل مقاطع فيديو MP4 مكررة، وتقوم أداتنا باستخراج ملف MP4 النقي لسهولة مشاركته.',
        },
      },
      {
        question: {
          en: 'Does DownMyVid compress or reduce the video resolution?',
          fr: 'DownMyVid compresse-t-il ou réduit-il la résolution vidéo ?',
          es: '¿DownMyVid comprime o reduce la resolución del video?',
          ar: 'هل يقوم DownMyVid بضغط الفيديو أو تقليل جودته؟',
        },
        answer: {
          en: 'No. DownMyVid acts as a direct stream parser. We extract the exact native video files hosted on X\'s content delivery network (CDN), offering original 1080p, 720p, and 480p streams without re-encoding quality loss.',
          fr: 'Non. DownMyVid extrait les fichiers natifs exacts hébergés sur les serveurs CDN de X, offrant les flux originaux 1080p et 720p sans perte de qualité.',
          es: 'No. DownMyVid extrae los archivos de video originales alojados en la CDN de X, ofreciendo resoluciones 1080p y 720p sin pérdida por recompresión.',
          ar: 'لا. تعمل أداتنا كمستخرج مباشر لملفات الفيديو الأصلية المستضافة على خوادم إكس الرسمية وتوفر أعلى جودة أصلية متاحة.',
        },
      },
      {
        question: {
          en: 'Do I need an X account or API token to use DownMyVid?',
          fr: 'Ai-je besoin d\'un compte X ou d\'un jeton API pour utiliser DownMyVid ?',
          es: '¿Necesito una cuenta de X o token de API para usar DownMyVid?',
          ar: 'هل أحتاج إلى حساب في X أو مفتاح API لاستخدام الأداة؟',
        },
        answer: {
          en: 'Zero accounts, logins, or browser extensions are required. Simply open DownMyVid in any web browser, paste your public link, and download instantly.',
          fr: 'Aucun compte, connexion ou extension n\'est nécessaire. Ouvrez simplement DownMyVid dans n\'importe quel navigateur et téléchargez instantanément.',
          es: 'No se requiere cuenta, inicio de sesión ni extensiones. Abre DownMyVid en cualquier navegador, pega tu enlace y descarga de inmediato.',
          ar: 'لا تحتاج إلى أي حساب أو تسجيل دخول أو تثبيت إضافات. الأداة تعمل مباشرة عبر المتصفح ومجانية بالكامل.',
        },
      },
      {
        question: {
          en: 'Is there a limit on how many X videos I can download?',
          fr: 'Y a-t-il une limite au nombre de vidéos X que je peux télécharger ?',
          es: '¿Hay un límite en la cantidad de videos de X que puedo descargar?',
          ar: 'هل هناك حد أقصى لعدد الفيديوهات التي يمكنني تنزيلها؟',
        },
        answer: {
          en: 'There are no usage caps or daily limits on public video downloads for fair personal use. Enjoy fast, uninterrupted media saving anytime.',
          fr: 'Il n\'y a aucune limite quotidienne de téléchargement pour un usage personnel équitable. Profitez d\'un service rapide et illimité.',
          es: 'No hay límites diarios de descarga para uso personal legítimo. Disfruta de un servicio rápido e ilimitado en cualquier momento.',
          ar: 'لا توجد أي قيود أو حدود يومية على تنزيل مقاطع الفيديو العامة للاستخدام الشخصي.',
        },
      },
    ],
  },

  tiktok: {
    slug: 'tiktok',
    name: 'TikTok',
    canonicalPath: '/tiktok-video-downloader',
    badge: {
      en: 'TikTok Video Downloader Without Watermark',
      fr: 'Téléchargeur de Vidéos TikTok Sans Filigrane',
      es: 'Descargador de Videos de TikTok Sin Marca de Agua',
      ar: 'تحميل فيديو تيك توك بدون علامة مائية (No Watermark)',
    },
    title: {
      en: 'TikTok Video Downloader (No Watermark HD MP4)',
      fr: 'Téléchargeur TikTok Sans Filigrane (HD MP4)',
      es: 'Descargador de TikTok Sin Marca de Agua (HD MP4)',
      ar: 'تحميل فيديوهات تيك توك بدون علامة مائية بجودة HD',
    },
    subtitle: {
      en: 'Download clean TikTok videos in high-definition MP4 without any watermark or blur, or extract the background audio as MP3.',
      fr: 'Téléchargez des vidéos TikTok en MP4 haute définition sans filigrane ni flou, ou extrayez l\'audio en MP3.',
      es: 'Descarga videos limpios de TikTok en MP4 de alta definición sin marcas de agua ni desenfoque, o extrae el audio como MP3.',
      ar: 'قم بتنزيل مقاطع تيك توك الأصلية بصيغة MP4 عالية الدقة بدون أي علامة مائية، أو استخرج الصوت والموسيقى كملف MP3.',
    },
    placeholder: {
      en: 'Paste TikTok video link (e.g. https://www.tiktok.com/@user/video/...)',
      fr: 'Collez le lien TikTok (ex. https://www.tiktok.com/@user/video/...)',
      es: 'Pega el enlace de TikTok (ej. https://www.tiktok.com/@user/video/...)',
      ar: 'الصق رابط فيديو تيك توك (مثال: https://www.tiktok.com/@user/video/...)',
    },
    primaryColor: '#00F2FE',
    themeClass: {
      badgeBg: 'bg-[#E6FDFF] dark:bg-[#00F2FE]/20',
      badgeText: 'text-[#0096c7] dark:text-[#00F2FE]',
      buttonBg: 'bg-[#00b4d8] hover:bg-[#0096c7]',
      buttonText: 'text-white font-bold',
      buttonHover: 'hover:bg-[#0096c7]',
      cardBorder: 'border-[#00F2FE]/40',
      accentGradient: 'from-[#00b4d8] to-[#0077b6]',
      dotColor: '#00F2FE',
    },
    sampleUrl: 'https://www.tiktok.com/@tiktok/video/7106594312292453675',
    sampleLabel: 'Viral Creative Clip',
    features: {
      en: ['100% Free of TikTok Watermark', 'Ultra Fast CDN Server Pipeline', 'Download Original TikTok Sound (MP3)', 'No Registration & Unlimited Downloads'],
      fr: ['100% sans filigrane TikTok', 'Serveurs CDN ultra rapides', 'Télécharger le son TikTok original (MP3)', 'Sans inscription et illimité'],
      es: ['100% sin marca de agua de TikTok', 'Servidores CDN ultrarrápidos', 'Descarga el sonido original de TikTok en MP3', 'Sin registro y descargas ilimitadas'],
      ar: ['خالٍ تماماً من العلامة المائية وشعار تيك توك', 'سيرفرات فائقة السرعة للتحميل المباشر', 'تحميل الصوت والموسيقى الأصلية بصيغة MP3', 'تحميل مجاني غير محدود بدون تسجيل'],
    },
    supportedMediaTitle: {
      en: 'Supported TikTok Media Formats',
      fr: 'Formats TikTok pris en charge',
      es: 'Formatos de TikTok compatibles',
      ar: 'صيغ وسائط تيك توك المدعومة',
    },
    supportedMedia: {
      en: [
        { title: 'Watermark-Free HD MP4', desc: 'Direct stream extraction that strips the bouncing TikTok username logo overlay for clean presentations.' },
        { title: 'TikTok Sounds & Audio', desc: 'Extract the background soundtrack, voiceover, or trending music file directly into a 320kbps MP3.' },
        { title: 'Slideshows & Photo Carousels', desc: 'Download high-resolution image slides from trending TikTok photo galleries.' },
        { title: 'Short & Long Video Posts', desc: 'Full support for standard 15-second clips up to 10-minute long-form creator uploads.' },
      ],
      fr: [
        { title: 'Vidéos MP4 sans filigrane', desc: 'Extraction directe du flux vidéo sans le logo TikTok rebondissant.' },
        { title: 'Sons & Musiques TikTok', desc: 'Extrayez la bande sonore ou la voix off directement en format MP3.' },
        { title: 'Carrousels de photos TikTok', desc: 'Téléchargez les photos haute définition des publications de diaporama.' },
        { title: 'Vidéos courtes et longues', desc: 'Prise en charge complète des clips de 15 secondes jusqu\'aux vidéos de 10 minutes.' },
      ],
      es: [
        { title: 'MP4 HD sin marca de agua', desc: 'Extracción directa que elimina el logotipo móvil de TikTok para videos limpios.' },
        { title: 'Sonidos y música de TikTok', desc: 'Extrae la pista de audio o música de fondo en formato MP3 de alta calidad.' },
        { title: 'Carruseles de fotos', desc: 'Descarga imágenes en alta resolución de las galerías de fotos de TikTok.' },
        { title: 'Videos cortos y largos', desc: 'Compatible con videos estándar y clips de creadores de hasta 10 minutos.' },
      ],
      ar: [
        { title: 'فيديو MP4 بدون علامة مائية', desc: 'استخراج مباشر للمقطع النقي بدون شعار تيك توك العائم لحفظ الفيديو بجودة نقية.' },
        { title: 'الأصوات والموسيقى الأصلية', desc: 'استخراج المسار الصوتي أو المؤثرات الصوتية والموسيقى مباشرة كملف MP3.' },
        { title: 'ألبومات الصور والشرائح', desc: 'تحميل الصور عالية الدقة المنشورة في ألبومات وشرائح تيك توك.' },
        { title: 'المقاطع القصيرة والطويلة', desc: 'دعم كامل للمقاطع القصيرة ومقاطع صناع المحتوى حتى 10 دقائق.' },
      ],
    },
    stepGuidanceTitle: {
      en: 'How to Download TikTok Videos Without Watermark',
      fr: 'Comment télécharger une vidéo TikTok sans filigrane',
      es: 'Cómo descargar videos de TikTok sin marca de agua',
      ar: 'خطوات تنزيل فيديو تيك توك بدون علامة مائية',
    },
    stepGuidance: {
      en: [
        { title: '1. Copy TikTok Link', desc: 'Open the TikTok app, tap the Share arrow on the right side of the video, and tap "Copy Link".' },
        { title: '2. Paste in DownMyVid', desc: 'Paste the link into the DownMyVid TikTok downloader box above and click the Download button.' },
        { title: '3. Download Clean MP4', desc: 'Choose "Without Watermark HD MP4" or "Download MP3 Audio" to save the clean file to your device.' },
      ],
      fr: [
        { title: '1. Copier le lien TikTok', desc: 'Dans l\'application TikTok, appuyez sur la flèche Partager et sélectionnez "Copier le lien".' },
        { title: '2. Coller dans DownMyVid', desc: 'Collez le lien dans le champ ci-dessus et cliquez sur le bouton Télécharger.' },
        { title: '3. Enregistrer le fichier propre', desc: 'Choisissez "Sans filigrane HD MP4" ou "Audio MP3" pour sauvegarder le fichier.' },
      ],
      es: [
        { title: '1. Copiar enlace de TikTok', desc: 'Abre la app de TikTok, toca la flecha de Compartir y elige "Copiar enlace".' },
        { title: '2. Pegar en DownMyVid', desc: 'Pega el enlace en la caja superior de DownMyVid y haz clic en Descargar.' },
        { title: '3. Guardar MP4 limpio', desc: 'Selecciona "Sin marca de agua HD MP4" o "Audio MP3" para guardar el archivo.' },
      ],
      ar: [
        { title: '1. نسخ رابط تيك توك', desc: 'افتح تطبيق تيك توك، واضغط على سهم المشاركة على جانب الفيديو واختر "نسخ الرابط".' },
        { title: '2. اللصق في الأداة', desc: 'الصق الرابط في الحقل أعلاه واضغط على زر التحميل للبدء في استخراج المقطع.' },
        { title: '3. حفظ الفيديو النقي', desc: 'اختر "بدون علامة مائية HD MP4" أو "صوت MP3" ليتم حفظ الملف مباشرة.' },
      ],
    },
    deviceSavingTitle: {
      en: 'Saving TikTok Videos on iOS, Android & PC',
      fr: 'Sauvegarder TikTok sur iPhone, Android et PC',
      es: 'Guardar videos de TikTok en iPhone, Android y PC',
      ar: 'طريقة حفظ فيديوهات تيك توك على مختلف الأجهزة',
    },
    deviceSaving: {
      en: [
        { title: 'iPhone & iPad (Safari)', desc: 'Tap Download in Safari. Tap the Downloads icon in the search bar, tap the file, click Share and select "Save Video" to add it straight to your Camera Roll.' },
        { title: 'Android Smartphones', desc: 'In Google Chrome or Samsung Internet, tapping Download saves the clean MP4 straight to your device Gallery and Downloads folder.' },
        { title: 'Windows & Mac Computers', desc: 'Direct browser download to your Downloads folder. The MP4 file is ready for editing in Premiere, Final Cut, CapCut, or DaVinci Resolve.' },
      ],
      fr: [
        { title: 'Sur iPhone (Safari)', desc: 'Appuyez sur Télécharger dans Safari, ouvrez le fichier depuis le gestionnaire de téléchargements et appuyez sur "Enregistrer la vidéo" vers Photos.' },
        { title: 'Sur Android', desc: 'Le fichier MP4 sans filigrane est immédiatement enregistré dans votre dossier Téléchargements et visible dans votre Galerie.' },
        { title: 'Sur Ordinateur (PC / Mac)', desc: 'Téléchargement direct dans votre dossier Téléchargements, prêt pour vos montages dans CapCut, Premiere ou DaVinci Resolve.' },
      ],
      es: [
        { title: 'En iPhone (Safari)', desc: 'Presiona Descargar en Safari, abre las descargas, toca Compartir y selecciona "Guardar video" para verlo en la app Fotos.' },
        { title: 'En Android', desc: 'El video se guarda directamente en tu Galería y carpeta de Descargas sin marca de agua.' },
        { title: 'En Computadora (PC / Mac)', desc: 'Descarga directa en tu carpeta habitual, lista para editar en CapCut o programas de edición.' },
      ],
      ar: [
        { title: 'على أجهزة آيفون (سفاري)', desc: 'اضغط تحميل في سفاري، وافتح قائمة التنزيلات ثم اضغط مشاركة واختر "حفظ الفيديو" ليضاف إلى ألبوم الكاميرا.' },
        { title: 'على أجهزة أندرويد', desc: 'يتم حفظ المقطع الخالي من العلامة المائية فوراً في مجلد التنزيلات وتطبيق المعرض.' },
        { title: 'على أجهزة الكمبيوتر', desc: 'تحميل مباشر إلى مجلد التنزيلات ويكون المقطع جاهزاً للمشاهدة أو التعديل في برامج المونتاج.' },
      ],
    },
    faqsTitle: {
      en: 'Frequently Asked Questions about TikTok Video Downloader',
      fr: 'Questions fréquentes sur le téléchargeur TikTok',
      es: 'Preguntas frecuentes sobre el descargador de TikTok',
      ar: 'الأسئلة الشائعة حول تنزيل فيديوهات تيك توك',
    },
    faqs: [
      {
        question: {
          en: 'Does DownMyVid completely remove the TikTok watermark?',
          fr: 'DownMyVid supprime-t-il complètement le filigrane TikTok ?',
          es: '¿DownMyVid elimina completamente la marca de agua de TikTok?',
          ar: 'هل يزيل DownMyVid العلامة المائية لتيك توك بالكامل؟',
        },
        answer: {
          en: 'Yes. DownMyVid queries the underlying source stream before the watermark layer is stamped onto the video, delivering an authentic, clean HD MP4 file.',
          fr: 'Oui. DownMyVid extrait directement le flux source avant l\'application du filigrane, fournissant une vidéo MP4 HD nette et propre.',
          es: 'Sí. DownMyVid accede al flujo de video original antes de que se incruste la marca de agua, entregando un archivo MP4 HD totalmente limpio.',
          ar: 'نعم. تقوم الأداة بالوصول إلى مسار الفيديو الأصلي قبل وضع الشعار العائم وتوفر مقطعاً نقياً عالي الجودة.',
        },
      },
      {
        question: {
          en: 'Can I download only the background audio/sound from a TikTok?',
          fr: 'Puis-je télécharger uniquement la musique ou le son d\'un TikTok ?',
          es: '¿Puedo descargar solo el audio o música de un TikTok?',
          ar: 'هل يمكنني تنزيل الصوت أو الموسيقى فقط من فيديو تيك توك؟',
        },
        answer: {
          en: 'Yes. Every analyzed TikTok video includes an MP3 audio download option so you can save viral sounds and soundtracks directly.',
          fr: 'Oui. Chaque vidéo TikTok analysée propose une option de téléchargement audio MP3 pour récupérer facilement les sons viraux.',
          es: 'Sí. Cada video analizado incluye la opción de descargar el audio en formato MP3 para guardar sonidos y canciones virales.',
          ar: 'نعم. توفر الأداة خيار استخراج الصوت بصيغة MP3 لأي مقطع تيك توك لتحميل الأصوات والموسيقى الشهيرة بسهولة.',
        },
      },
      {
        question: {
          en: 'Why did my TikTok link fail to extract?',
          fr: 'Pourquoi mon lien TikTok n\'a-t-il pas pu être extrait ?',
          es: '¿Por qué falló la extracción de mi enlace de TikTok?',
          ar: 'لماذا فشل استخراج رابط تيك توك الخاص بي؟',
        },
        answer: {
          en: 'Extraction fails if the video is set to "Private" or "Friends Only", if the account is region-restricted, or if the video was recently deleted by the creator.',
          fr: 'L\'extraction échoue si la vidéo est privée ou réservée aux amis, si elle a été supprimée ou si elle est restreinte par région.',
          es: 'La extracción falla si el video está configurado como privado, si la cuenta tiene restricciones regionales o si el autor lo eliminó.',
          ar: 'يفشل الاستخراج إذا كان المقطع مخصصاً للأصدقاء فقط أو خاصاً، أو إذا تم حذفه من قِبل صاحبه.',
        },
      },
      {
        question: {
          en: 'Do creators get notified when I download their TikTok video?',
          fr: 'Les créateurs sont-ils notifiés lorsque je télécharge leur vidéo TikTok ?',
          es: '¿Los creadores reciben una notificación cuando descargo su video?',
          ar: 'هل يتم إشعار منشئ المحتوى عند قيامي بتنزيل مقطعه؟',
        },
        answer: {
          en: 'No. DownMyVid operates completely anonymously. Creators receive zero notifications or profile visits when you download public media.',
          fr: 'Non. DownMyVid fonctionne de manière 100% anonyme. Les créateurs ne reçoivent aucune notification ni visite de profil.',
          es: 'No. DownMyVid funciona de forma completamente anónima. Los autores no reciben ninguna notificación ni aviso.',
          ar: 'لا. تعمل الأداة بسرية وخصوصية تامة ولا يتلقى صاحب المقطع أي إشعار على الإطلاق.',
        },
      },
    ],
  },

  instagram: {
    slug: 'instagram',
    name: 'Instagram',
    canonicalPath: '/instagram-video-downloader',
    badge: {
      en: 'Instagram Reels, Stories & Video Downloader',
      fr: 'Téléchargeur de Reels, Stories & Vidéos Instagram',
      es: 'Descargador de Reels, Stories y Videos de Instagram',
      ar: 'محمل ريلز، ستوري وفيديوهات إنستغرام',
    },
    title: {
      en: 'Instagram Video & Reels Downloader (HD MP4)',
      fr: 'Téléchargeur de Vidéos & Reels Instagram (HD MP4)',
      es: 'Descargador de Videos y Reels de Instagram (HD MP4)',
      ar: 'تحميل ريلز وفيديوهات إنستغرام بجودة عالية',
    },
    subtitle: {
      en: 'Save public Instagram Reels, video posts, and Stories in original high resolution directly to your camera roll or computer gallery.',
      fr: 'Enregistrez les Reels, publications vidéo et Stories Instagram en haute résolution directement sur votre téléphone.',
      es: 'Guarda Reels de Instagram, videos y Stories en alta resolución original directamente en tu galería.',
      ar: 'احفظ مقاطع ريلز وفيديوهات وقصص إنستغرام العامة بجودتها الأصلية العالية مباشرة في معرض جهازك.',
    },
    placeholder: {
      en: 'Paste Instagram Reel or Video link (e.g. https://www.instagram.com/reel/...)',
      fr: 'Collez le lien Instagram Reel ou Vidéo (ex. https://www.instagram.com/reel/...)',
      es: 'Pega el enlace de Reel o video de Instagram (ej. https://www.instagram.com/reel/...)',
      ar: 'الصق رابط ريلز أو فيديو إنستغرام (مثال: https://www.instagram.com/reel/...)',
    },
    primaryColor: '#E1306C',
    themeClass: {
      badgeBg: 'bg-[#FDE8EF] dark:bg-[#E1306C]/20',
      badgeText: 'text-[#E1306C]',
      buttonBg: 'bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040]',
      buttonText: 'text-white font-bold',
      buttonHover: 'hover:opacity-95',
      cardBorder: 'border-[#E1306C]/30',
      accentGradient: 'from-[#833AB4] via-[#FD1D1D] to-[#F56040]',
      dotColor: '#E1306C',
    },
    sampleUrl: 'https://www.instagram.com/reel/C28919241908/',
    sampleLabel: 'Travel Reel Highlight',
    features: {
      en: ['Original Full HD Resolution', 'Fast Instagram Reels & Carousel Downloader', 'Save Audio Soundtracks as MP3', 'Compatible with iOS Camera Roll & Android'],
      fr: ['Résolution Full HD d\'origine', 'Téléchargement rapide de Reels & Carrousels', 'Enregistrement audio en MP3', 'Compatible avec iOS et Android'],
      es: ['Resolución Full HD original', 'Descarga rápida de Reels y Carruseles', 'Guarda pistas de audio en MP3', 'Compatible con iOS y Android'],
      ar: ['جودة Full HD الأصلية بدون تقليل الدقة', 'تحميل فوري لريلز ومنشورات إنستغرام', 'حفظ المقاطع الصوتية بصيغة MP3', 'حفظ مباشر في ألبوم الكاميرا للآيفون والأندرويد'],
    },
    supportedMediaTitle: {
      en: 'Supported Instagram Media Types',
      fr: 'Types de médias Instagram pris en charge',
      es: 'Tipos de contenido de Instagram compatibles',
      ar: 'أنواع وسائط إنستغرام المدعومة',
    },
    supportedMedia: {
      en: [
        { title: 'Instagram Reels', desc: 'Download vertical 9:16 short video clips in up to 1080x1920 Full HD resolution with original audio.' },
        { title: 'Feed Videos & Carousels', desc: 'Extract multi-video carousel albums and standard feed video posts in their native dimensions.' },
        { title: 'Public Stories', desc: 'Save expiring 24-hour video stories from verified and public creator accounts before they vanish.' },
        { title: 'Reel Audio Tracks', desc: 'Extract trending Instagram background songs and original voice tracks directly to MP3.' },
      ],
      fr: [
        { title: 'Reels Instagram', desc: 'Téléchargez des clips vidéo verticaux 9:16 en Full HD jusqu\'à 1080x1920 avec audio original.' },
        { title: 'Vidéos de fil & Carrousels', desc: 'Extrayez les publications vidéo simples ou les albums carrousels multi-vidéos.' },
        { title: 'Stories publiques', desc: 'Enregistrez les Stories vidéo publiques de 24h avant leur disparition.' },
        { title: 'Pistes audio de Reels', desc: 'Extrayez les musiques tendance et voix de Reels directement en format MP3.' },
      ],
      es: [
        { title: 'Reels de Instagram', desc: 'Descarga videos verticales 9:16 en resolución Full HD hasta 1080x1920 con audio original.' },
        { title: 'Videos de feed y carruseles', desc: 'Descarga videos individuales y publicaciones de carrusel con múltiples videos.' },
        { title: 'Stories públicas', desc: 'Guarda Stories de video públicas de 24 horas antes de que desaparezcan.' },
        { title: 'Audios de Reels en MP3', desc: 'Extrae pistas musicales y voces de fondo directamente en formato MP3.' },
      ],
      ar: [
        { title: 'مقاطع ريلز إنستغرام', desc: 'تحميل مقاطع الفيديو العمودية بدقة Full HD حتى 1080x1920 مع الصوت الأصلي.' },
        { title: 'فيديوهات المنشورات والألبومات', desc: 'استخراج مقاطع الفيديو المنشورة في الخلاصة والألبومات متعددة الوسائط.' },
        { title: 'القصص العامة (Stories)', desc: 'حفظ القصص العامة المصورة قبل انتهاء مهلة الـ 24 ساعة.' },
        { title: 'المسارات الصوتية بصيغة MP3', desc: 'استخراج الأغاني والأصوات الرائجة في الريلز مباشرة كملفات صوتية MP3.' },
      ],
    },
    stepGuidanceTitle: {
      en: 'How to Download Instagram Reels and Videos',
      fr: 'Comment télécharger des Reels et vidéos Instagram',
      es: 'Cómo descargar Reels y videos de Instagram',
      ar: 'طريقة تحميل ريلز وفيديوهات إنستغرام خطوة بخطوة',
    },
    stepGuidance: {
      en: [
        { title: '1. Copy the Reel URL', desc: 'Open Instagram, navigate to the Reel or video, tap the Paper Airplane / Share icon, and tap "Copy Link".' },
        { title: '2. Paste in DownMyVid', desc: 'Paste the link into the Instagram downloader box above and tap Download to analyze available streams.' },
        { title: '3. Save to Camera Roll', desc: 'Choose your desired MP4 resolution or MP3 format and save the file directly to your device.' },
      ],
      fr: [
        { title: '1. Copier le lien du Reel', desc: 'Dans Instagram, appuyez sur l\'icône Partager sous la vidéo et choisissez "Copier le lien".' },
        { title: '2. Coller dans DownMyVid', desc: 'Collez le lien dans le champ ci-dessus et appuyez sur Télécharger pour lancer l\'analyse.' },
        { title: '3. Enregistrer sur l\'appareil', desc: 'Sélectionnez la résolution MP4 souhaitée et téléchargez le média sur votre téléphone.' },
      ],
      es: [
        { title: '1. Copiar enlace del Reel', desc: 'Abre Instagram, toca el icono de Compartir en el Reel y selecciona "Copiar enlace".' },
        { title: '2. Pegar en DownMyVid', desc: 'Pega el enlace en el cuadro de DownMyVid arriba y presiona Descargar.' },
        { title: '3. Guardar en tu galería', desc: 'Elige la calidad MP4 o audio MP3 y guarda el video en tu dispositivo.' },
      ],
      ar: [
        { title: '1. نسخ رابط الريلز', desc: 'افتح إنستغرام، واضغط على أيقونة المشاركة أسفل الريلز واختر "نسخ الرابط".' },
        { title: '2. اللصق في الأداة', desc: 'الصق الرابط في الحقل أعلاه واضغط على زر التحميل لعرض خيارات الجودة المتاحة.' },
        { title: '3. الحفظ في المعرض', desc: 'اختر الجودة المفضلة بصيغة MP4 أو الصوت MP3 وسيتم حفظ الملف مباشرة.' },
      ],
    },
    deviceSavingTitle: {
      en: 'Saving Instagram Videos on iPhone vs. Android',
      fr: 'Sauvegarder Instagram sur iPhone vs Android',
      es: 'Guardar videos de Instagram en iPhone vs Android',
      ar: 'طريقة حفظ فيديوهات إنستغرام على آيفون وأندرويد',
    },
    deviceSaving: {
      en: [
        { title: 'iOS Safari to Photos App', desc: 'In Safari, tap Download. Tap the download manager icon in the address bar, open the video, tap the iOS Share button, and select "Save Video" to add it to Apple Photos.' },
        { title: 'Android Gallery Direct', desc: 'On Android, downloading an MP4 file immediately makes it available in Google Photos, Samsung Gallery, and your file manager.' },
        { title: 'Mac & PC Desktop', desc: 'Downloads save as standard .mp4 files directly to your default browser downloads directory.' },
      ],
      fr: [
        { title: 'Sur iPhone (Photos)', desc: 'Sur Safari, appuyez sur Télécharger, ouvrez le fichier depuis le gestionnaire et touchez "Enregistrer la vidéo" pour l\'ajouter à Photos.' },
        { title: 'Sur Android', desc: 'Le fichier MP4 est directement accessible dans l\'application Galerie ou Google Photos.' },
        { title: 'Sur Mac et PC', desc: 'Le fichier .mp4 est téléchargé dans votre dossier Téléchargements habituel.' },
      ],
      es: [
        { title: 'En iPhone (Fotos)', desc: 'En Safari, toca Descargar. Abre el video en las descargas, pulsa Compartir y elige "Guardar video" para añadirlo a Fotos.' },
        { title: 'En Android', desc: 'El archivo MP4 se guarda en tu carpeta de Descargas y aparece en la Galería.' },
        { title: 'En PC y Mac', desc: 'Descarga directa como archivo .mp4 estándar en tu carpeta de descargas.' },
      ],
      ar: [
        { title: 'على أجهزة آيفون (تطبيق الصور)', desc: 'في سفاري اضغط تحميل، وافتح قائمة التنزيلات ثم اضغط مشاركة واختر "حفظ الفيديو" ليضاف إلى تطبيق الصور.' },
        { title: 'على أجهزة أندرويد', desc: 'يتم حفظ ملف MP4 مباشرة في مجلد التنزيلات ويظهر في تطبيق المعرض.' },
        { title: 'على أجهزة الكمبيوتر', desc: 'يتم حفظ الملف بصيغة .mp4 في مجلد التنزيلات الافتراضي.' },
      ],
    },
    faqsTitle: {
      en: 'Frequently Asked Questions about Instagram Downloader',
      fr: 'Questions fréquentes sur le téléchargeur Instagram',
      es: 'Preguntas frecuentes sobre el descargador de Instagram',
      ar: 'الأسئلة الشائعة حول محمل إنستغرام',
    },
    faqs: [
      {
        question: {
          en: 'Can I download Reels from private Instagram accounts?',
          fr: 'Puis-je télécharger des Reels depuis des comptes Instagram privés ?',
          es: '¿Puedo descargar Reels de cuentas privadas de Instagram?',
          ar: 'هل يمكنني تنزيل ريلز من حسابات إنستغرام الخاصة؟',
        },
        answer: {
          en: 'No. DownMyVid exclusively downloads content from public Instagram accounts to protect user privacy. Private accounts require explicit user authorization which we do not circumvent.',
          fr: 'Non. DownMyVid ne télécharge que les contenus de comptes publics afin de respecter la vie privée des utilisateurs.',
          es: 'No. DownMyVid solo descarga contenido de perfiles públicos para proteger la privacidad de los usuarios.',
          ar: 'لا. يدعم DownMyVid حصرياً الحسابات العامة لحماية خصوصية المستخدمين.',
        },
      },
      {
        question: {
          en: 'What is the maximum resolution for downloaded Instagram Reels?',
          fr: 'Quelle est la résolution maximale pour les Reels téléchargés ?',
          es: '¿Cuál es la resolución máxima para los Reels descargados?',
          ar: 'ما هي أقصى دقة يمكن تنزيل ريلز إنستغرام بها؟',
        },
        answer: {
          en: 'We preserve the highest native quality supplied by Instagram\'s servers, typically 1080x1920 Full HD at 30 or 60 frames per second.',
          fr: 'Nous conservons la résolution maximale fournie par les serveurs d\'Instagram, généralement en 1080x1920 Full HD à 30 ou 60 fps.',
          es: 'Mantenemos la máxima calidad que entregan los servidores de Instagram, habitualmente 1080x1920 Full HD a 30 o 60 fps.',
          ar: 'نحافظ على أعلى دقة يوفرها خادم إنستغرام الأصلي، والتي تصل عادة إلى 1080x1920 Full HD بمعدل 30 أو 60 إطاراً في الثانية.',
        },
      },
      {
        question: {
          en: 'Can I extract just the music or audio from an Instagram Reel?',
          fr: 'Puis-je extraire uniquement la musique d\'un Reel Instagram ?',
          es: '¿Puedo extraer solo la música o audio de un Reel de Instagram?',
          ar: 'هل يمكنني استخراج الموسيقى أو الصوت فقط من ريلز إنستغرام؟',
        },
        answer: {
          en: 'Yes. DownMyVid includes an option to extract and save the audio track as an MP3 file directly to your device.',
          fr: 'Oui. DownMyVid inclut une option permettant d\'extraire et d\'enregistrer la piste audio au format MP3.',
          es: 'Sí. DownMyVid incluye la opción de extraer y guardar la pista de audio directamente como archivo MP3.',
          ar: 'نعم. تتيح أداتنا استخراج المسار الصوتي وتحميله كملف MP3 مباشرة.',
        },
      },
      {
        question: {
          en: 'Is there any watermark added to downloaded Instagram videos?',
          fr: 'Y a-t-il un filigrane ajouté aux vidéos Instagram téléchargées ?',
          es: '¿Se añade alguna marca de agua a los videos descargados?',
          ar: 'هل تتم إضافة أي علامة مائية للمقاطع المحملة؟',
        },
        answer: {
          en: 'Never. DownMyVid does not alter, re-encode, or place any watermark, branding, or stamp on your downloaded media.',
          fr: 'Jamais. DownMyVid ne modifie pas les vidéos et n\'ajoute aucun filigrane ni logo sur vos fichiers téléchargés.',
          es: 'Nunca. DownMyVid no modifica los videos ni añade marcas de agua ni sellos sobre tus archivos.',
          ar: 'أبداً. لا يضيف DownMyVid أي علامة مائية أو شعار على المقاطع المحملة.',
        },
      },
    ],
  },

  facebook: {
    slug: 'facebook',
    name: 'Facebook',
    canonicalPath: '/facebook-video-downloader',
    badge: {
      en: 'Facebook Video & Reels Downloader',
      fr: 'Téléchargeur de Vidéos & Reels Facebook',
      es: 'Descargador de Videos y Reels de Facebook',
      ar: 'محمل فيديوهات وريلز فيسبوك',
    },
    title: {
      en: 'Facebook Video Downloader (FB HD MP4)',
      fr: 'Téléchargeur de Vidéo Facebook (FB HD MP4)',
      es: 'Descargador de Videos de Facebook (FB HD MP4)',
      ar: 'تحميل فيديو فيسبوك بجودة عالية (FB Video Downloader)',
    },
    subtitle: {
      en: 'Download public Facebook videos, Reels, and Watch clips in 1080p Full HD or convert to MP3 audio without watermarks.',
      fr: 'Téléchargez des vidéos publiques Facebook, des Reels et des clips Watch en Full HD 1080p ou convertissez-les en audio MP3.',
      es: 'Descarga videos públicos de Facebook, Reels y clips de Watch en 1080p Full HD o conviértelos a audio MP3.',
      ar: 'قم بتنزيل مقاطع فيديو فيسبوك العامة والريلز ومقاطع Watch بجودة Full HD 1080p أو استخرج الصوت بصيغة MP3 بسرعة فائقة.',
    },
    placeholder: {
      en: 'Paste Facebook video link (e.g. https://www.facebook.com/watch?v=...)',
      fr: 'Collez le lien de la vidéo Facebook (ex. https://www.facebook.com/watch?v=...)',
      es: 'Pega el enlace de video de Facebook (ej. https://www.facebook.com/watch?v=...)',
      ar: 'الصق رابط فيديو فيسبوك (مثال: https://www.facebook.com/watch?v=...)',
    },
    primaryColor: '#1877F2',
    themeClass: {
      badgeBg: 'bg-[#E7F3FF] dark:bg-[#1877F2]/20',
      badgeText: 'text-[#1877F2]',
      buttonBg: 'bg-[#1877F2] hover:bg-[#166fe5]',
      buttonText: 'text-white font-bold',
      buttonHover: 'hover:bg-[#166fe5]',
      cardBorder: 'border-[#1877F2]/30',
      accentGradient: 'from-[#1877F2] to-[#0866FF]',
      dotColor: '#1877F2',
    },
    sampleUrl: 'https://www.facebook.com/watch?v=108927491823901',
    sampleLabel: 'FB Documentary Clip',
    features: {
      en: ['1080p Full HD & 720p HD Quality', 'Facebook Watch & Reels Support', 'Extract Clean 320kbps MP3 Audio', '100% Free with No Software Required'],
      fr: ['Qualité 1080p Full HD et 720p', 'Prise en charge de Facebook Watch et Reels', 'Extraction audio MP3 320kbps', '100% gratuit sans installation'],
      es: ['Calidad 1080p Full HD y 720p', 'Compatible con Facebook Watch y Reels', 'Extrae audio MP3 a 320kbps', '100% gratis sin programas'],
      ar: ['دقة عالية 1080p Full HD و 720p', 'دعم كامل لمقاطع فيسبوك Watch والريلز', 'استخراج صوت MP3 نقي 320kbps', 'مجاني بالكامل وبدون برامج إضافية'],
    },
    supportedMediaTitle: {
      en: 'Supported Facebook Video Types',
      fr: 'Types de vidéos Facebook pris en charge',
      es: 'Tipos de video de Facebook compatibles',
      ar: 'أنواع فيديوهات فيسبوك المدعومة',
    },
    supportedMedia: {
      en: [
        { title: 'Facebook Watch Videos', desc: 'Long-form creator shows, documentaries, and news broadcasts in up to 1080p Full HD.' },
        { title: 'Facebook Reels', desc: 'Vertical short video clips with background sounds and full audio synchronization.' },
        { title: 'Public Page & Group Posts', desc: 'Video uploads shared to public Facebook Pages and open public community groups.' },
        { title: 'Completed Live Streams', desc: 'Archived public live broadcasts once processing is finished on Facebook\'s servers.' },
      ],
      fr: [
        { title: 'Vidéos Facebook Watch', desc: 'Émissions, documentaires et reportages en résolution Full HD jusqu\'à 1080p.' },
        { title: 'Reels Facebook', desc: 'Courtes vidéos verticales avec synchronisation audio complète.' },
        { title: 'Publications de Pages et Groupes', desc: 'Vidéos publiées sur les pages et groupes publics accessibles à tous.' },
        { title: 'Rediffusions de directs', desc: 'Diffusions en direct archivées une fois le traitement terminé sur Facebook.' },
      ],
      es: [
        { title: 'Videos de Facebook Watch', desc: 'Programas de creadores, documentales y reportajes en hasta 1080p Full HD.' },
        { title: 'Reels de Facebook', desc: 'Videos cortos verticales con audio sincronizado de alta fidelidad.' },
        { title: 'Videos de Páginas y Grupos', desc: 'Videos compartidos en páginas públicas y grupos abiertos de Facebook.' },
        { title: 'Transmisiones en vivo finalizadas', desc: 'Videos de transmisiones en directo una vez archivadas por Facebook.' },
      ],
      ar: [
        { title: 'فيديوهات فيسبوك Watch', desc: 'البرامج والوثائقيات ومقاطع صناع المحتوى بدقة تصل إلى 1080p Full HD.' },
        { title: 'ريلز فيسبوك', desc: 'المقاطع القصيرة العمودية مع الصوت الأصلي بدقة عالية.' },
        { title: 'فيديوهات الصفحات والمجموعات العامة', desc: 'مقاطع الفيديو المنشورة في الصفحات والمجموعات المفتوحة للجميع.' },
        { title: 'البث المباشر المكتمل', desc: 'تسجيلات البث المباشر بعد انتهاء البث ومعالجته على خوادم فيسبوك.' },
      ],
    },
    stepGuidanceTitle: {
      en: 'How to Download Facebook Videos in HD',
      fr: 'Comment télécharger une vidéo Facebook en HD',
      es: 'Cómo descargar videos de Facebook en HD',
      ar: 'خطوات تحميل فيديوهات فيسبوك بجودة عالية',
    },
    stepGuidance: {
      en: [
        { title: '1. Copy the Video Link', desc: 'On Facebook, click Share on the video and choose "Copy link", or copy the URL from your browser address bar.' },
        { title: '2. Paste in DownMyVid', desc: 'Paste the link into the search field above and click Download to parse available resolutions.' },
        { title: '3. Save HD File', desc: 'Choose between 1080p HD, 720p SD, or MP3 Audio to save the video directly to your storage.' },
      ],
      fr: [
        { title: '1. Copier le lien de la vidéo', desc: 'Sur Facebook, appuyez sur Partager sous la vidéo et choisissez "Copier le lien".' },
        { title: '2. Coller dans DownMyVid', desc: 'Collez le lien dans le champ ci-dessus et cliquez sur Télécharger.' },
        { title: '3. Sauvegarder en HD', desc: 'Choisissez 1080p HD, 720p ou MP3 pour enregistrer directement le fichier.' },
      ],
      es: [
        { title: '1. Copiar enlace del video', desc: 'En Facebook, toca Compartir en el video y selecciona "Copiar enlace".' },
        { title: '2. Pegar en DownMyVid', desc: 'Pega el enlace en el cuadro superior y haz clic en Descargar.' },
        { title: '3. Guardar en calidad HD', desc: 'Elige entre 1080p HD, 720p o MP3 para descargar el video en tu dispositivo.' },
      ],
      ar: [
        { title: '1. نسخ رابط الفيديو', desc: 'من تطبيق فيسبوك أو الموقع، اضغط مشاركة أسفل الفيديو واختر "نسخ الرابط".' },
        { title: '2. اللصق في الأداة', desc: 'الصق الرابط في الحقل أعلاه واضغط على زر التحميل.' },
        { title: '3. حفظ الفيديو بجودة HD', desc: 'اختر بين 1080p HD أو 720p أو MP3 ليتم حفظ الملف مباشرة في جهازك.' },
      ],
    },
    deviceSavingTitle: {
      en: 'Saving Facebook Videos on Phone & Computer',
      fr: 'Sauvegarder les vidéos Facebook sur mobile et ordinateur',
      es: 'Guardar videos de Facebook en teléfono y computadora',
      ar: 'طريقة حفظ فيديوهات فيسبوك على الهاتف والكمبيوتر',
    },
    deviceSaving: {
      en: [
        { title: 'iPhone & iPad', desc: 'Tap Download in Safari. Open the download manager, view the MP4, tap the iOS Share icon and select "Save Video" to store it in Photos.' },
        { title: 'Android Devices', desc: 'Downloads proceed automatically via Chrome and save the high-definition file directly into your Gallery.' },
        { title: 'Windows & Mac', desc: 'File downloads straight into your Downloads folder without needing any extra software or browser plugin.' },
      ],
      fr: [
        { title: 'iPhone et iPad', desc: 'Téléchargez via Safari, ouvrez le fichier depuis le gestionnaire et appuyez sur "Enregistrer la vidéo" vers Photos.' },
        { title: 'Appareils Android', desc: 'Le fichier MP4 se télécharge directement dans votre dossier Téléchargements et apparaît dans votre Galerie.' },
        { title: 'Ordinateurs PC et Mac', desc: 'Téléchargement direct dans votre dossier Téléchargements habituel sans logiciel tiers.' },
      ],
      es: [
        { title: 'iPhone y iPad', desc: 'Descarga en Safari, abre el archivo en el gestor y presiona "Guardar video" para verlo en la app Fotos.' },
        { title: 'Dispositivos Android', desc: 'El archivo MP4 se descarga en tu carpeta de Descargas y se visualiza en la Galería.' },
        { title: 'Computadoras PC y Mac', desc: 'Descarga directa en tu carpeta habitual sin necesidad de complementos ni programas.' },
      ],
      ar: [
        { title: 'آيفون وآيباد', desc: 'في سفاري اضغط تحميل، وافتح قائمة التنزيلات ثم اضغط مشاركة واحتفظ بالمقطع في تطبيق الصور.' },
        { title: 'أجهزة أندرويد', desc: 'يتم حفظ الملف فوراً في مجلد التنزيلات ويظهر تلقائياً في معرض الصور.' },
        { title: 'أجهزة الكمبيوتر', desc: 'يتم حفظ ملف الفيديو مباشرة في مجلد التنزيلات دون الحاجة لأي برامج إضافية.' },
      ],
    },
    faqsTitle: {
      en: 'Frequently Asked Questions about Facebook Downloader',
      fr: 'Questions fréquentes sur le téléchargeur Facebook',
      es: 'Preguntas frecuentes sobre el descargador de Facebook',
      ar: 'الأسئلة الشائعة حول محمل فيسبوك',
    },
    faqs: [
      {
        question: {
          en: 'Can I download videos from private Facebook groups?',
          fr: 'Puis-je télécharger des vidéos de groupes Facebook privés ?',
          es: '¿Puedo descargar videos de grupos privados de Facebook?',
          ar: 'هل يمكنني تنزيل مقاطع فيديو من مجموعات فيسبوك الخاصة؟',
        },
        answer: {
          en: 'No. DownMyVid only processes videos from public posts, public pages, and public groups. Private group videos require login permissions which our privacy-first tool does not support.',
          fr: 'Non. DownMyVid ne traite que les vidéos publiques afin de garantir une sécurité et une confidentialité maximales.',
          es: 'No. DownMyVid solo procesa videos de publicaciones públicas, páginas y grupos abiertos para proteger la privacidad.',
          ar: 'لا. يدعم DownMyVid حصرياً المقاطع العامة لحماية خصوصية المستخدمين ولا يتطلب أي تسجيل دخول.',
        },
      },
      {
        question: {
          en: 'How do I choose between 1080p HD and 720p SD quality?',
          fr: 'Comment choisir entre la qualité 1080p HD et 720p SD ?',
          es: '¿Cómo elijo entre calidad 1080p HD y 720p SD?',
          ar: 'كيف أختار بين جودة 1080p HD وجودة 720p SD؟',
        },
        answer: {
          en: 'When you submit a Facebook video link, DownMyVid scans the CDN streams and displays all available resolutions returned by the source server.',
          fr: 'Lors de l\'analyse du lien, DownMyVid affiche toutes les résolutions disponibles renvoyées par les serveurs de Facebook.',
          es: 'Al analizar el enlace, DownMyVid muestra todas las resoluciones disponibles entregadas por el servidor de Facebook.',
          ar: 'عند إدخال الرابط، يعرض لك DownMyVid جميع خيارات الجودة المتاحة من المصدر لتختار الأنسب لك.',
        },
      },
      {
        question: {
          en: 'Does DownMyVid store my Facebook login credentials?',
          fr: 'DownMyVid enregistre-t-il mes identifiants Facebook ?',
          es: '¿DownMyVid almacena mis credenciales de Facebook?',
          ar: 'هل يخزن DownMyVid بيانات حسابي في فيسبوك؟',
        },
        answer: {
          en: 'Never. DownMyVid requires no Facebook login, password, or account access. You download completely anonymously.',
          fr: 'Jamais. DownMyVid ne demande aucun identifiant ni mot de passe. Le téléchargement est 100% anonyme.',
          es: 'Nunca. DownMyVid no requiere usuario, contraseña ni acceso a tu cuenta. Descargas con total anonimato.',
          ar: 'أبداً. لا يطلب DownMyVid أي اسم مستخدم أو كلمة مرور، والتحميل يتم بسرية تامة دون تسجيل.',
        },
      },
      {
        question: {
          en: 'Can I download Facebook Live videos?',
          fr: 'Puis-je télécharger des vidéos Facebook Live ?',
          es: '¿Puedo descargar videos de Facebook Live?',
          ar: 'هل يمكنني تنزيل مقاطع البث المباشر (Facebook Live)؟',
        },
        answer: {
          en: 'Yes, as long as the live stream has finished and the creator has published the recorded session as a public video.',
          fr: 'Oui, dès que la diffusion en direct est terminée et publiée sous forme de vidéo publique.',
          es: 'Sí, siempre que la transmisión en vivo haya terminado y esté publicada como video público.',
          ar: 'نعم، بمجرد انتهاء البث المباشر وقيام صاحبه بنشره كمقطع فيديو عام.',
        },
      },
    ],
  },

  youtube: {
    slug: 'youtube',
    name: 'YouTube',
    canonicalPath: '/youtube-video-downloader',
    badge: {
      en: 'YouTube Video, Shorts & MP3 Downloader',
      fr: 'Téléchargeur de Vidéos, Shorts & MP3 YouTube',
      es: 'Descargador de Videos, Shorts y MP3 de YouTube',
      ar: 'محمل فيديوهات، شورتس وصوت MP3 من يوتيوب',
    },
    title: {
      en: 'YouTube Video & Shorts Downloader (HD MP4 / MP3)',
      fr: 'Téléchargeur de Vidéos YouTube & Shorts (HD MP4 / MP3)',
      es: 'Descargador de Videos y Shorts de YouTube (HD MP4 / MP3)',
      ar: 'تحميل فيديو يوتيوب وشورتس بجودة عالية (YouTube HD Downloader)',
    },
    subtitle: {
      en: 'Download YouTube videos, Shorts, and clips in 1080p Full HD, 720p HD MP4 or extract clean 320kbps MP3 audio instantly.',
      fr: 'Téléchargez des vidéos YouTube, Shorts et clips en 1080p Full HD, 720p HD MP4 ou extrayez un son MP3 320kbps propre instantanément.',
      es: 'Descarga videos de YouTube, Shorts y clips en 1080p Full HD, 720p HD MP4 o extrae audio MP3 limpio a 320kbps al instante.',
      ar: 'قم بتنزيل مقاطع فيديو يوتيوب ومقاطع Shorts بجودة 1080p Full HD و 720p HD MP4 أو استخرج الصوت بصيغة MP3 نقية 320kbps مباشرة وبدون برامج.',
    },
    placeholder: {
      en: 'Paste YouTube link (e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...)',
      fr: 'Collez le lien YouTube (ex. https://www.youtube.com/watch?v=... ou https://youtu.be/...)',
      es: 'Pega el enlace de YouTube (ej. https://www.youtube.com/watch?v=... o https://youtu.be/...)',
      ar: 'الصق رابط يوتيوب (مثال: https://www.youtube.com/watch?v=... أو https://youtu.be/...)',
    },
    primaryColor: '#FF0000',
    themeClass: {
      badgeBg: 'bg-[#FF0000]/10 dark:bg-[#FF0000]/20',
      badgeText: 'text-[#FF0000]',
      buttonBg: 'bg-[#FF0000] hover:bg-[#CC0000]',
      buttonText: 'text-white font-bold',
      buttonHover: 'hover:bg-[#CC0000]',
      cardBorder: 'border-[#FF0000]/30',
      accentGradient: 'from-[#FF0000] to-[#CC0000]',
      dotColor: '#FF0000',
    },
    sampleUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    sampleLabel: 'YouTube HD Video',
    features: {
      en: ['1080p Full HD & 720p HD Video Downloads', 'Full YouTube Shorts & Clips Support', 'Extract Clean 320kbps High Quality MP3 Audio', '100% Free, Safe, with No Limit on Downloads'],
      fr: ['Téléchargements vidéo 1080p Full HD et 720p', 'Prise en charge complète de YouTube Shorts', 'Extraction audio MP3 propre à 320kbps', '100% gratuit, sécurisé et sans limite'],
      es: ['Descargas de video 1080p Full HD y 720p', 'Compatibilidad total con YouTube Shorts', 'Extracción de audio MP3 limpio a 320kbps', '100% gratis, seguro y sin límites'],
      ar: ['تحميل بدقة 1080p Full HD و 720p HD الأصلية', 'دعم كامل لمقاطع يوتيوب Shorts والمقاطع الطويلة', 'استخراج صوت MP3 نقي وعالي الجودة 320kbps', 'مجاني 100% وآمن وسريع وبدون أي حدود'],
    },
    supportedMediaTitle: {
      en: 'Supported YouTube Content Types',
      fr: 'Types de contenus YouTube pris en charge',
      es: 'Contenidos de YouTube compatibles',
      ar: 'صيغ ومحتويات يوتيوب المدعومة',
    },
    supportedMedia: {
      en: [
        { title: 'YouTube Shorts', desc: 'Fast, high-resolution downloads of vertical Shorts in 1080p MP4 format.' },
        { title: 'Standard YouTube Videos', desc: 'Tutorials, reviews, podcasts, and entertainment videos in multiple resolution tiers.' },
        { title: 'MP3 Audio Extraction', desc: 'Convert video soundtracks, public lectures, and speeches into 320kbps stereo MP3.' },
        { title: 'Music Video Clips', desc: 'High-definition video tracks with original multi-channel stereo audio.' },
      ],
      fr: [
        { title: 'YouTube Shorts', desc: 'Téléchargements rapides de vidéos verticales Shorts au format 1080p MP4.' },
        { title: 'Vidéos YouTube classiques', desc: 'Tutoriels, podcasts et vidéos de divertissement dans plusieurs résolutions.' },
        { title: 'Extraction audio MP3', desc: 'Convertissez les bandes sonores et conférences en MP3 stéréo 320kbps.' },
        { title: 'Clips musicaux', desc: 'Vidéos haute définition avec audio stéréo multicanal d\'origine.' },
      ],
      es: [
        { title: 'YouTube Shorts', desc: 'Descarga rápida de videos verticales Shorts en formato MP4 hasta 1080p.' },
        { title: 'Videos estándar de YouTube', desc: 'Tutoriales, podcasts y videos de entretenimiento en múltiples resoluciones.' },
        { title: 'Extracción de audio a MP3', desc: 'Convierte pistas de audio y charlas públicas a MP3 estéreo a 320kbps.' },
        { title: 'Videos musicales', desc: 'Pistas de video en alta definición con audio estéreo original.' },
      ],
      ar: [
        { title: 'مقاطع يوتيوب شورتس (Shorts)', desc: 'تحميل فوري للمقاطع العمودية القصيرة بصيغة 1080p MP4.' },
        { title: 'مقاطع الفيديو التقليدية', desc: 'الدروس والبودكاست والمقاطع الترفيهية بعدة خيارات للجودة.' },
        { title: 'استخراج الصوت بصيغة MP3', desc: 'تحويل المسار الصوتي والمحاضرات إلى ملفات MP3 نقية 320kbps.' },
        { title: 'المقاطع الموسيقية والأناشيد', desc: 'مقاطع مرئية عالية الدقة مع الاحتفاظ بالصوت الستيريو الأصلي.' },
      ],
    },
    stepGuidanceTitle: {
      en: 'How to Download YouTube Videos and Shorts',
      fr: 'Comment télécharger des vidéos et Shorts YouTube',
      es: 'Cómo descargar videos y Shorts de YouTube',
      ar: 'كيفية تحميل مقاطع يوتيوب وشورتس بسهولة',
    },
    stepGuidance: {
      en: [
        { title: '1. Copy YouTube Link', desc: 'In the YouTube app or website, click Share and tap "Copy Link" (or copy from the browser address bar).' },
        { title: '2. Paste in DownMyVid', desc: 'Paste the link in our input field above and tap Download to analyze video and audio streams.' },
        { title: '3. Choose Quality & Save', desc: 'Select 1080p, 720p HD, or 320kbps MP3 and save the file directly to your device.' },
      ],
      fr: [
        { title: '1. Copier le lien YouTube', desc: 'Dans l\'application YouTube ou le site web, cliquez sur Partager et sélectionnez "Copier le lien".' },
        { title: '2. Coller dans DownMyVid', desc: 'Collez le lien dans notre champ ci-dessus et cliquez sur Télécharger.' },
        { title: '3. Choisir la qualité et sauver', desc: 'Sélectionnez 1080p, 720p ou MP3 pour enregistrer directement le média.' },
      ],
      es: [
        { title: '1. Copiar enlace de YouTube', desc: 'En la app o web de YouTube, haz clic en Compartir y pulsa "Copiar enlace".' },
        { title: '2. Pegar en DownMyVid', desc: 'Pega el enlace en el cuadro superior y presiona Descargar para analizar el flujo.' },
        { title: '3. Elegir formato y guardar', desc: 'Selecciona 1080p, 720p o MP3 y guarda el archivo en tu dispositivo.' },
      ],
      ar: [
        { title: '1. نسخ رابط يوتيوب', desc: 'في تطبيق أو موقع يوتيوب، اضغط على زر المشاركة واختر "نسخ الرابط".' },
        { title: '2. اللصق في الأداة', desc: 'الصق الرابط في حقل الإدخال بالأعلى واضغط على تحميل.' },
        { title: '3. اختيار الجودة والحفظ', desc: 'اختر دقة 1080p أو 720p أو MP3 ليتم حفظ الملف في جهازك مباشرة.' },
      ],
    },
    deviceSavingTitle: {
      en: 'Device Compatibility: iOS, Android, Mac & PC',
      fr: 'Compatibilité appareils : iPhone, Android, Mac et PC',
      es: 'Compatibilidad: iPhone, Android, Mac y PC',
      ar: 'توافق الأجهزة: آيفون، أندرويد، ماك وويندوز',
    },
    deviceSaving: {
      en: [
        { title: 'iPhone & iPad (Safari)', desc: 'Tap Download in Safari. View Downloads via the address bar arrow, open the video, and tap "Save Video" to add it to Apple Photos.' },
        { title: 'Android Smartphones', desc: 'Tap Download in Chrome. The MP4 or MP3 file saves automatically into your Downloads folder and Gallery.' },
        { title: 'Windows & Mac Computers', desc: 'Direct browser download without plugins or third-party software.' },
      ],
      fr: [
        { title: 'Sur iPhone (Safari)', desc: 'Téléchargez via Safari, ouvrez le fichier depuis le gestionnaire et touchez "Enregistrer la vidéo".' },
        { title: 'Sur Android', desc: 'Le fichier MP4 ou MP3 est directement disponible dans le dossier Téléchargements.' },
        { title: 'Sur PC et Mac', desc: 'Téléchargement direct dans votre dossier de téléchargements habituel.' },
      ],
      es: [
        { title: 'En iPhone (Safari)', desc: 'Descarga en Safari, abre el archivo y selecciona "Guardar video" para añadirlo a Fotos.' },
        { title: 'En Android', desc: 'El archivo se guarda en tu carpeta de Descargas y aparece en la Galería.' },
        { title: 'En PC y Mac', desc: 'Descarga directa en tu navegador sin programas adicionales.' },
      ],
      ar: [
        { title: 'آيفون وآيباد', desc: 'اضغط تحميل في سفاري ثم افتح التنزيلات واضغط مشاركة ثم "حفظ الفيديو" ليظهر في الصور.' },
        { title: 'أندرويد', desc: 'يتم حفظ الملف في مجلد التنزيلات والمعرض مباشرة.' },
        { title: 'الكمبيوتر', desc: 'تحميل مباشر من المتصفح بدون أي برامج خارجية.' },
      ],
    },
    faqsTitle: {
      en: 'Frequently Asked Questions about YouTube Downloader',
      fr: 'Questions fréquentes sur le téléchargeur YouTube',
      es: 'Preguntas frecuentes sobre el descargador de YouTube',
      ar: 'الأسئلة الشائعة حول محمل يوتيوب',
    },
    faqs: [
      {
        question: {
          en: 'How do I download YouTube Shorts on mobile?',
          fr: 'Comment télécharger un YouTube Short sur mobile ?',
          es: '¿Cómo descargo un YouTube Short en el móvil?',
          ar: 'كيف أقوم بتنزيل مقاطع يوتيوب شورتس على الهاتف؟',
        },
        answer: {
          en: 'Tap the Share button on any YouTube Short, copy the link, paste it into DownMyVid, and tap Download to save the clean vertical MP4.',
          fr: 'Appuyez sur Partager sur un YouTube Short, copiez le lien, collez-le dans DownMyVid et téléchargez la vidéo MP4 verticale.',
          es: 'Toca Compartir en cualquier Short, copia el enlace, pégalo en DownMyVid y pulsa Descargar para guardar el video vertical.',
          ar: 'اضغط على زر المشاركة في أي مقطع شورتس، وانسخ الرابط والصقه في DownMyVid لتحميل المقطع العمودي بجودة عالية.',
        },
      },
      {
        question: {
          en: 'Can I convert YouTube videos to MP3 audio?',
          fr: 'Puis-je convertir des vidéos YouTube en audio MP3 ?',
          es: '¿Puedo convertir videos de YouTube a audio MP3?',
          ar: 'هل يمكنني تحويل فيديوهات يوتيوب إلى صوت MP3؟',
        },
        answer: {
          en: 'Yes. DownMyVid extracts high-bitrate stereo MP3 audio from any public video so you can listen offline on any device.',
          fr: 'Oui. DownMyVid extrait l\'audio stéréo MP3 de haute qualité pour une écoute hors ligne.',
          es: 'Sí. DownMyVid extrae audio MP3 estéreo de alta calidad para escuchar sin conexión en cualquier dispositivo.',
          ar: 'نعم. تتيح أداتنا استخراج الصوت بصيغة MP3 نقية 320kbps للاستماع دون اتصال بالإنترنت.',
        },
      },
      {
        question: {
          en: 'Are there intrusive popups or ad redirects?',
          fr: 'Y a-t-il des publicités intrusives ou des redirections ?',
          es: '¿Hay anuncios intrusivos o redirecciones molestas?',
          ar: 'هل توجد إعلانات منبثقة أو تحويلات مزعجة؟',
        },
        answer: {
          en: 'No. DownMyVid has zero popup redirects, zero malware, and zero adware. We prioritize a clean, safe, and lightning-fast user experience.',
          fr: 'Non. DownMyVid ne contient aucun popup, aucune redirection et aucun logiciel malveillant. L\'expérience est propre et rapide.',
          es: 'No. DownMyVid no tiene ventanas emergentes ni redirecciones maliciosas. Priorizamos la seguridad y la velocidad.',
          ar: 'كلا. لا يحتوي DownMyVid على أي نوافذ منبثقة أو تحويلات إعلانية مزعجة، ونحرص على توفير تجربة آمنة وسريعة.',
        },
      },
      {
        question: {
          en: 'Is YouTube downloading legal for personal use?',
          fr: 'Le téléchargement YouTube est-il légal pour un usage personnel ?',
          es: '¿Es legal descargar videos de YouTube para uso personal?',
          ar: 'هل تنزيل مقاطع يوتيوب قانوني للاستخدام الشخصي؟',
        },
        answer: {
          en: 'Downloading publicly shared media for personal, non-commercial offline study or fair use is widely permitted. Re-distributing copyrighted material commercially is strictly prohibited.',
          fr: 'Le téléchargement pour un usage personnel et non commercial dans le cadre du fair use est autorisé. La redistribution commerciale est interdite.',
          es: 'Descargar videos públicos para uso personal no comercial está permitido según el uso legítimo. Está prohibida la redistribución comercial.',
          ar: 'تنزيل المقاطع العامة للاستخدام الشخصي غير التجاري مسموح به، مع حظر إعادة النشر التجاري للمواد المحمية.',
        },
      },
    ],
  },

  threads: {
    slug: 'threads',
    name: 'Threads',
    canonicalPath: '/threads-video-downloader',
    badge: {
      en: 'Threads Video & Media Downloader',
      fr: 'Téléchargeur de Vidéos Threads',
      es: 'Descargador de Videos de Threads',
      ar: 'محمل فيديوهات ووسائط ثريدز (Threads)',
    },
    title: {
      en: 'Threads Video Downloader (Clean MP4)',
      fr: 'Téléchargeur de Vidéo Threads (MP4 Propre)',
      es: 'Descargador de Videos de Threads (MP4 Limpio)',
      ar: 'تحميل فيديوهات ثريدز بجودة عالية (Threads Video Downloader)',
    },
    subtitle: {
      en: 'Download videos, voice recordings, and animated clips from Threads posts in original quality directly to your phone or desktop.',
      fr: 'Téléchargez des vidéos, des enregistrements vocaux et des clips animés de Threads en qualité d\'origine.',
      es: 'Descarga videos, grabaciones de voz y clips animados de publicaciones de Threads en calidad original.',
      ar: 'قم بتنزيل مقاطع الفيديو والتسجيلات الصوتية والوسائط من منصة ثريدز بجودتها الأصلية بدون علامة مائية.',
    },
    placeholder: {
      en: 'Paste Threads link (e.g. https://www.threads.net/@user/post/...)',
      fr: 'Collez le lien Threads (ex. https://www.threads.net/@user/post/...)',
      es: 'Pega el enlace de Threads (ej. https://www.threads.net/@user/post/...)',
      ar: 'الصق رابط ثريدز (مثال: https://www.threads.net/@user/post/...)',
    },
    primaryColor: '#101010',
    themeClass: {
      badgeBg: 'bg-[#F2F2F2] dark:bg-white/10',
      badgeText: 'text-[#101010] dark:text-white',
      buttonBg: 'bg-black hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200',
      buttonText: 'text-white dark:text-black font-bold',
      buttonHover: 'hover:bg-neutral-800',
      cardBorder: 'border-neutral-300 dark:border-neutral-700',
      accentGradient: 'from-neutral-900 to-black',
      dotColor: '#A855F7',
    },
    sampleUrl: 'https://www.threads.com/@nasa/post/Dfc_lfaAgnE',
    sampleLabel: 'NASA Space Clip',
    features: {
      en: ['Preserve Native 1080p Video Clarity', 'Direct Threads CDN Extraction', 'Audio Voice Note Extraction to MP3', 'Fast & Safe with Zero Log Policy'],
      fr: ['Conserve la clarté vidéo 1080p', 'Extraction directe depuis le CDN Threads', 'Extraction de notes vocales en MP3', 'Rapide et sécurisé sans journaux'],
      es: ['Conserva la claridad nativa en 1080p', 'Extracción directa del CDN de Threads', 'Extracción de notas de voz a MP3', 'Rápido y seguro sin registros'],
      ar: ['حفظ الفيديو بالدقة الكاملة 1080p الأصلية', 'استخراج مباشر من خوادم ثريدز السريعة', 'استخراج التسجيلات الصوتية بصيغة MP3', 'أمان وخصوصية تامة بدون حفظ سجلات'],
    },
    supportedMediaTitle: {
      en: 'Supported Threads Media Formats',
      fr: 'Formats médias Threads pris en charge',
      es: 'Formatos multimedia de Threads compatibles',
      ar: 'صيغ وسائط ثريدز المدعومة',
    },
    supportedMedia: {
      en: [
        { title: 'Threads Video Posts', desc: 'Short clips, creator commentary, and documentary video posts in native Full HD.' },
        { title: 'Voice Recordings & Notes', desc: 'Extract embedded audio recordings and spoken thoughts into clean MP3 audio.' },
        { title: 'High-Res Image Attachments', desc: 'Download uncompressed full-resolution photos from single and multi-photo Threads.' },
        { title: 'Reply & Thread Videos', desc: 'Videos attached to conversations and reply chains are fully accessible.' },
      ],
      fr: [
        { title: 'Vidéos de publications Threads', desc: 'Courts clips, commentaires de créateurs et documentaires en Full HD native.' },
        { title: 'Notes vocales et audios', desc: 'Extrayez les enregistrements vocaux en fichiers audio MP3 nets.' },
        { title: 'Photos haute résolution', desc: 'Téléchargez les photos en pleine résolution depuis les fils Threads.' },
        { title: 'Vidéos de réponses', desc: 'Les vidéos intégrées dans les réponses sont totalement accessibles.' },
      ],
      es: [
        { title: 'Videos de publicaciones de Threads', desc: 'Clips cortos, opiniones de creadores y videos en Full HD nativo.' },
        { title: 'Notas de voz y grabaciones', desc: 'Extrae grabaciones de voz y clips de audio en formato MP3 limpio.' },
        { title: 'Fotos en alta resolución', desc: 'Descarga imágenes en tamaño completo desde publicaciones de Threads.' },
        { title: 'Videos en respuestas', desc: 'Videos incluidos en hilos de respuestas totalmente accesibles.' },
      ],
      ar: [
        { title: 'مقاطع الفيديو في منشورات ثريدز', desc: 'المقاطع القصيرة وآراء صناع المحتوى بدقة Full HD الأصلية.' },
        { title: 'التسجيلات والملاحظات الصوتية', desc: 'استخراج الملاحظات الصوتية المدمجة في المنشورات بصيغة MP3.' },
        { title: 'الصور عالية الدقة', desc: 'تحميل الصور بجودتها الكاملة من منشورات ثريدز المفردة والمتعددة.' },
        { title: 'فيديوهات الردود وسلاسل المحادثات', desc: 'دعم كامل للمقاطع المرفقة في الردود والمحادثات المتبادلة.' },
      ],
    },
    stepGuidanceTitle: {
      en: 'How to Download Videos from Meta Threads',
      fr: 'Comment télécharger une vidéo depuis Meta Threads',
      es: 'Cómo descargar videos desde Meta Threads',
      ar: 'خطوات تحميل الفيديوهات من منصة ثريدز',
    },
    stepGuidance: {
      en: [
        { title: '1. Copy Threads Link', desc: 'Open the Threads app, tap the Paper Airplane / Share icon on the post, and select "Copy Link".' },
        { title: '2. Paste in DownMyVid', desc: 'Paste the link into the Threads box above and tap Download to fetch the media.' },
        { title: '3. Save to Storage', desc: 'Click Download MP4 to save the clean video file directly to your phone or computer.' },
      ],
      fr: [
        { title: '1. Copier le lien Threads', desc: 'Dans Threads, appuyez sur l\'icône Partager sur la publication et choisissez "Copier le lien".' },
        { title: '2. Coller dans DownMyVid', desc: 'Collez le lien dans le champ ci-dessus et appuyez sur Télécharger.' },
        { title: '3. Enregistrer sur l\'appareil', desc: 'Cliquez sur Télécharger MP4 pour enregistrer la vidéo propre sur votre appareil.' },
      ],
      es: [
        { title: '1. Copiar enlace de Threads', desc: 'En Threads, toca el icono de Compartir en la publicación y selecciona "Copiar enlace".' },
        { title: '2. Pegar en DownMyVid', desc: 'Pega el enlace en el cuadro superior y presiona Descargar.' },
        { title: '3. Guardar en tu dispositivo', desc: 'Haz clic en Descargar MP4 para guardar el video en tu teléfono o PC.' },
      ],
      ar: [
        { title: '1. نسخ رابط منشور ثريدز', desc: 'في تطبيق ثريدز، اضغط على زر المشاركة أسفل المنشور واختر "نسخ الرابط".' },
        { title: '2. اللصق في الأداة', desc: 'الصق الرابط في حقل الإدخال بالأعلى واضغط على تحميل.' },
        { title: '3. حفظ الملف في جهازك', desc: 'اضغط تحميل MP4 ليتم حفظ المقطع مباشرة على هاتفك أو حاسوبك.' },
      ],
    },
    deviceSavingTitle: {
      en: 'Saving Threads Media to Camera Roll & Downloads',
      fr: 'Sauvegarder les médias Threads sur mobile et PC',
      es: 'Guardar contenido de Threads en móvil y PC',
      ar: 'طريقة حفظ وسائط ثريدز في المعرض والتنزيلات',
    },
    deviceSaving: {
      en: [
        { title: 'iPhone & iPad', desc: 'Download in Safari. Tap the Downloads icon in the address bar, open the video, and tap Share -> "Save Video" to add it to Apple Photos.' },
        { title: 'Android Devices', desc: 'Chrome saves the MP4 directly into your Downloads folder, immediately visible in Google Photos.' },
        { title: 'Desktop (PC/Mac)', desc: 'Saved directly to your browser\'s default downloads folder without extra steps.' },
      ],
      fr: [
        { title: 'iPhone et iPad', desc: 'Téléchargez dans Safari, ouvrez le fichier et touchez Partager -> "Enregistrer la vidéo" vers Photos.' },
        { title: 'Appareils Android', desc: 'Le fichier MP4 est enregistré dans vos Téléchargements et visible dans votre Galerie.' },
        { title: 'Ordinateur (PC / Mac)', desc: 'Enregistrement direct dans votre dossier Téléchargements habituel.' },
      ],
      es: [
        { title: 'iPhone y iPad', desc: 'Descarga en Safari, abre el archivo y selecciona Compartir -> "Guardar video" para añadirlo a Fotos.' },
        { title: 'Dispositivos Android', desc: 'Se guarda en tu carpeta de Descargas y aparece de inmediato en tu Galería.' },
        { title: 'PC y Mac', desc: 'Descarga directa en tu carpeta habitual de descargas.' },
      ],
      ar: [
        { title: 'آيفون وآيباد', desc: 'في سفاري اضغط تحميل، وافتح قائمة التنزيلات ثم اضغط مشاركة واحتفظ بالفيديو في تطبيق الصور.' },
        { title: 'أندرويد', desc: 'يتم حفظ الملف في مجلد التنزيلات ويظهر فوراً في المعرض.' },
        { title: 'أجهزة الكمبيوتر', desc: 'يتم حفظ الفيديو في مجلد التنزيلات مباشرة.' },
      ],
    },
    faqsTitle: {
      en: 'Frequently Asked Questions about Threads Downloader',
      fr: 'Questions fréquentes sur le téléchargeur Threads',
      es: 'Preguntas frecuentes sobre el descargador de Threads',
      ar: 'الأسئلة الشائعة حول محمل ثريدز',
    },
    faqs: [
      {
        question: {
          en: 'Where do I find the video link in the Threads app?',
          fr: 'Où trouver le lien de la vidéo dans l\'application Threads ?',
          es: '¿Dónde encuentro el enlace del video en la app de Threads?',
          ar: 'أين أجد رابط الفيديو في تطبيق ثريدز؟',
        },
        answer: {
          en: 'Tap the Paper Airplane or Share icon below any Threads post and select "Copy Link", or tap the three dots (...) and tap "Copy link".',
          fr: 'Appuyez sur l\'icône Partager sous une publication Threads et choisissez "Copier le lien", ou appuyez sur les trois points (...).',
          es: 'Toca el icono de Compartir debajo de cualquier publicación de Threads y selecciona "Copiar enlace", o toca los tres puntos (...).',
          ar: 'اضغط على أيقونة المشاركة أسفل أي منشور في ثريدز واختر "نسخ الرابط" أو اضغط على النقاط الثلاث (...).',
        },
      },
      {
        question: {
          en: 'Can I download private Threads videos?',
          fr: 'Puis-je télécharger des vidéos Threads privées ?',
          es: '¿Puedo descargar videos privados de Threads?',
          ar: 'هل يمكن تنزيل مقاطع فيديو من حسابات ثريدز الخاصة؟',
        },
        answer: {
          en: 'No. DownMyVid strictly works with publicly available posts. Private accounts are protected by Meta authentication.',
          fr: 'Non. DownMyVid fonctionne uniquement avec les publications publiques pour des raisons de confidentialité.',
          es: 'No. DownMyVid solo funciona con publicaciones públicas para proteger la privacidad de los usuarios.',
          ar: 'لا. يدعم DownMyVid حصرياً المنشورات المتاحة للجمهور لحماية خصوصية المستخدمين.',
        },
      },
      {
        question: {
          en: 'Are downloaded Threads videos watermarked?',
          fr: 'Les vidéos Threads téléchargées ont-elles un filigrane ?',
          es: '¿Los videos descargados de Threads tienen marca de agua?',
          ar: 'هل تحتوي فيديوهات ثريدز المنزلة على أي علامة مائية؟',
        },
        answer: {
          en: 'No. The extracted MP4 files are completely clean and identical to the original video uploaded by the creator.',
          fr: 'Non. Les fichiers MP4 extraits sont totalement propres et identiques à la vidéo d\'origine.',
          es: 'No. Los archivos MP4 extraídos son totalmente limpios e idénticos al video original.',
          ar: 'كلا. المقاطع المحملة خالية تماماً من أي علامة مائية ومطابقة للفيديو الأصلي.',
        },
      },
      {
        question: {
          en: 'Can I convert Threads voice notes to MP3?',
          fr: 'Puis-je convertir les notes vocales de Threads en MP3 ?',
          es: '¿Puedo convertir notas de voz de Threads a MP3?',
          ar: 'هل يمكنني تحويل التسجيلات الصوتية في ثريدز إلى MP3؟',
        },
        answer: {
          en: 'Yes. DownMyVid detects audio attachments in Threads posts and allows you to download them as clean MP3 audio files.',
          fr: 'Oui. DownMyVid détecte les enregistrements audio dans Threads et permet de les télécharger au format MP3.',
          es: 'Sí. DownMyVid detecta audios en Threads y te permite descargarlos como archivos MP3.',
          ar: 'نعم. تكتشف الأداة التسجيلات الصوتية في منشورات ثريدز وتتيح تنزيلها كملف صوتي MP3.',
        },
      },
    ],
  },
};
