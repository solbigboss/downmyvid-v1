import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

const BASE_URL = 'https://downmyvid.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/assets/viralx_logo.jpg`;
const EXCLUDE_FINANCE_FROM_SITEMAP = true;

// 1. Fetch all published blog posts from Firestore REST API
async function fetchPublishedBlogPosts() {
  const configPath = path.resolve(ROOT_DIR, 'firebase-applet-config.json');
  const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

  const url = `https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/${config.firestoreDatabaseId}/documents:runQuery?key=${config.apiKey}`;
  const query = {
    structuredQuery: {
      from: [{ collectionId: 'blogPosts' }],
      where: {
        fieldFilter: {
          field: { fieldPath: 'published' },
          op: 'EQUAL',
          value: { booleanValue: true },
        },
      },
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query),
  });

  if (!response.ok) {
    throw new Error(`Failed to query Firestore: ${response.status} ${response.statusText}`);
  }

  const rawDocs = await response.json();
  const posts = [];

  for (const item of rawDocs) {
    if (!item.document || !item.document.fields) continue;
    const f = item.document.fields;
    const docName = item.document.name || '';
    const id = docName.split('/').pop() || '';

    const post = {
      id,
      slug: f.slug?.stringValue || '',
      title: f.title?.stringValue || '',
      excerpt: f.excerpt?.stringValue || '',
      body: f.body?.stringValue || '',
      imageUrl: f.imageUrl?.stringValue || '',
      category: f.category?.stringValue || 'News',
      authorEmail: f.authorEmail?.stringValue || '',
      published: f.published?.booleanValue === true,
      publishedAt: f.publishedAt?.timestampValue || f.publishedAt?.stringValue || '',
      updatedAt: f.updatedAt?.timestampValue || f.updatedAt?.stringValue || '',
    };

    // Filter out unpublished posts and the obsolete Nov 22 duplicate
    if (post.slug && post.published && post.slug !== 'tiktok-likeness-detection-ai-clones-flagged') {
      posts.push(post);
    }
  }

  // Sort newest first
  posts.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  return posts;
}

// 2. Apply Section 5 Editorial Cleanups & Standardization
function applyEditorialFixes(posts) {
  const usSpellingMap = [
    [/\bfavour\b/gi, 'favor'],
    [/\bfavours\b/gi, 'favors'],
    [/\bfavourite\b/gi, 'favorite'],
    [/\bfavourites\b/gi, 'favorites'],
    [/\bcolour\b/gi, 'color'],
    [/\bcolours\b/gi, 'colors'],
    [/\boptimise\b/gi, 'optimize'],
    [/\boptimised\b/gi, 'optimized'],
    [/\boptimising\b/gi, 'optimizing'],
    [/\banalyse\b/gi, 'analyze'],
    [/\banalysed\b/gi, 'analyzed'],
    [/\banalysing\b/gi, 'analyzing'],
    [/\bcustomise\b/gi, 'customize'],
    [/\bcustomised\b/gi, 'customized'],
    [/\bcentre\b/gi, 'center'],
    [/\bcentres\b/gi, 'centers'],
    [/\bmonetise\b/gi, 'monetize'],
    [/\bmonetised\b/gi, 'monetized'],
  ];

  return posts.map((post) => {
    let body = post.body;
    let title = post.title;
    let excerpt = post.excerpt;

    // Apply US spelling standardizations
    for (const [pattern, replacement] of usSpellingMap) {
      body = body.replace(pattern, replacement);
      title = title.replace(pattern, replacement);
      excerpt = excerpt.replace(pattern, replacement);
    }

    // Universal cleanup of outdated disclaimers and nested platform blog links
    body = body.replace(/One thing has not changed on our side:?\s*Instagram and Facebook downloads are still not verified working[^\n]*/gi, '');
    body = body.replace(/https:\/\/downmyvid\.com\/(?:[a-z-]+-downloader)\/blog\//g, 'https://downmyvid.com/blog/');

    // Specific Post Fixes
    if (post.slug === 'bitcoin-ends-seven-week-losing-streak-as-stocks-rally') {
      // Fix 'soinDesk' typo
      body = body.replace(/soinDesk/g, 'CoinDesk');
      body = body.replace(/\[soinDesk\]\([^)]*\)/g, '[CoinDesk](https://www.coindesk.com)');
      body = body.replace(/\[CoinDesk\]\([^)]*\)/g, '[CoinDesk](https://www.coindesk.com)');
    }

    if (post.slug === 'bitcoins-brutal-november-down-23-as-fear-hits-10') {
      // Remove duplicate sentence: 'and November closes as a record month of ETF outflows, according to CoinLab.'
      body = body.replace(/,\s*and November closes as a record month of ETF outflows, according to CoinLab\./g, '.');
      // Fix broken/placeholder anchor text
      body = body.replace(/\[Lypp\]\(https:\/\/lypp\.com\/why\)/g, 'Lypp reports');
    }

    if (post.slug === 'character-ai-to-auction-21-million-private-chats') {
      body = body.replace(/Download with DownMyVid/g, 'Save AI & Character Demos with DownMyVid');
      body = body.replace(
        /\[DownMyVid\]\(https:\/\/downmyvid\.com\/?\)\s*saves public videos from X for free/i,
        '[Save AI & Character Demos with DownMyVid](https://downmyvid.com/) saves public media for free'
      );
    }

    if (post.slug === 'youtube-shorts-thumbnails-open-to-every-creator') {
      body = body.replace(/https:\/\/downmyvid\.com\/?(?!\w)/g, 'https://downmyvid.com/youtube-video-downloader');
      body = body.replace(/\/youtube-downloader/g, '/youtube-video-downloader');
      body = body.replace(
        /saves public X videos free, no sign-up\./g,
        'saves public YouTube Shorts and videos in 1080p Full HD.'
      );
    }

    if (post.slug === 'facebook-will-pay-college-creators-to-post-reels') {
      body = body.replace(/https:\/\/downmyvid\.com\/?(?!\w)/g, 'https://downmyvid.com/facebook-video-downloader');
      body = body.replace(/\/facebook-downloader/g, '/facebook-video-downloader');
      body = body.replace(
        /saves public X videos free, with no sign-up, and X downloads are the verified working route\./g,
        'saves public Facebook videos and Reels free in 1080p Full HD.'
      );
    }

    if (post.slug === 'tiktok-likeness-detection-rolls-out-globally') {
      body = body.replace(
        /\[DownMyVid\]\(https:\/\/downmyvid\.com\/?\)\s*saves public X videos free, no sign-up\./g,
        '[DownMyVid](https://downmyvid.com/tiktok-video-downloader) saves clean, watermark-free TikTok videos free.'
      );
    }

    if (post.slug === 'x-video-editor-arrives-with-a-creator-bonus') {
      body = body.replace(/https:\/\/downmyvid\.com\/?(?!\w)/g, 'https://downmyvid.com/x-video-downloader');
    }

    if (post.slug === 'gta-6-release-date-hype-reactions') {
      // 1. Remove duplicate/stray draft title concatenated into start of sentence 1
      body = body.replace(/GTA 6 Release Date:\s*Why the Hype Is Reaching Its Peak\s*/gi, '');
      body = body.replace(/^#\s*GTA 6.*?(\r?\n)+/i, '');

      // 2. Restore missing H2 headings
      body = body.replace(/Why is GTA 6 creating so much hype\??/i, '## The Hype Train Reaches Fever Pitch\n\n');
      body = body.replace(/Famous reactions and the online conversation/i, '## Community Reactions & Theory Crafting\n\n');

      // 3. Update excerpt so it no longer says "scheduled for November 19, 2026"
      excerpt = excerpt.replace(/is scheduled for November 19, 2026/i, 'launched on November 19, 2026');

      // 4. Fix truncated ending
      body = body.replace(/That is the route that works on th[\s\S]*$/i, 'The wait continues, but one thing is certain: GTA 6 is poised to shatter records when it finally lands.');
      if (!body.includes('The wait continues, but one thing is certain: GTA 6 is poised to shatter records when it finally lands.')) {
        body = body.trim() + '\n\nThe wait continues, but one thing is certain: GTA 6 is poised to shatter records when it finally lands.';
      }
    }

    return {
      ...post,
      title,
      excerpt,
      body,
    };
  });
}

// 3. Platform Configurations for Pre-rendering
const PLATFORMS = [
  {
    slug: 'x',
    name: 'X (Twitter)',
    path: 'x-video-downloader',
    title: {
      en: 'X / Twitter Video Downloader (HD MP4) | DownMyVid',
      fr: 'Téléchargeur de Vidéos X / Twitter (HD MP4) | DownMyVid',
      es: 'Descargador de Videos de X / Twitter (HD MP4) | DownMyVid',
      ar: 'تحميل فيديوهات X وتويتر بجودة عالية (HD MP4) | DownMyVid',
    },
    desc: {
      en: 'Download public X (Twitter) videos, GIFs, and media clips in original HD MP4 quality directly to your iPhone, Android, or PC without software.',
      fr: 'Téléchargez des vidéos, GIF et clips X (Twitter) publics en qualité HD MP4 d\'origine directement sur votre smartphone ou ordinateur.',
      es: 'Descarga videos, GIF y clips públicos de X (Twitter) en calidad HD MP4 original directamente en tu teléfono o computadora sin programas.',
      ar: 'قم بتنزيل مقاطع فيديو ومتحركات X (تويتر) العامة بجودة HD MP4 الأصلية مباشرة إلى هاتفك أو حاسوبك بدون برامج.',
    },
  },
  {
    slug: 'tiktok',
    name: 'TikTok',
    path: 'tiktok-video-downloader',
    title: {
      en: 'TikTok Video Downloader Without Watermark (HD MP4) | DownMyVid',
      fr: 'Téléchargeur de Vidéos TikTok Sans Filigrane (HD MP4) | DownMyVid',
      es: 'Descargador de Videos de TikTok Sin Marca de Agua (HD MP4) | DownMyVid',
      ar: 'تحميل فيديو تيك توك بدون علامة مائية (HD MP4) | DownMyVid',
    },
    desc: {
      en: 'Download public TikTok videos in crisp 1080p Full HD MP4 without watermarks. Free, fast, zero compression loss, and saves straight to your Camera Roll or Gallery.',
      fr: 'Téléchargez des vidéos TikTok publiques en Full HD 1080p sans filigrane. Enregistrement direct dans votre pellicule.',
      es: 'Descarga videos públicos de TikTok en 1080p Full HD sin marca de agua. Rápido, gratis y guardado directo en tu galería.',
      ar: 'قم بتنزيل فيديوهات تيك توك العامة بدون علامة مائية بجودة Full HD 1080p وحفظها مباشرة في المعرض أو الصور.',
    },
  },
  {
    slug: 'instagram',
    name: 'Instagram',
    path: 'instagram-video-downloader',
    title: {
      en: 'Instagram Video & Reels Downloader (HD MP4) | DownMyVid',
      fr: 'Téléchargeur de Vidéos & Reels Instagram (HD MP4) | DownMyVid',
      es: 'Descargador de Videos y Reels de Instagram (HD MP4) | DownMyVid',
      ar: 'تحميل فيديو إنستغرام وريلز بجودة عالية (HD MP4) | DownMyVid',
    },
    desc: {
      en: 'Download public Instagram Reels, Stories, and video posts in high-definition MP4. Safe, 100% private, zero app installation required.',
      fr: 'Téléchargez des Reels, Stories et vidéos publiques Instagram en HD MP4 sans installer d\'application.',
      es: 'Descarga Reels, Stories y publicaciones de video públicas de Instagram en HD MP4 sin aplicaciones.',
      ar: 'قم بتنزيل مقاطع ريلز، ستوري، وفيديوهات إنستغرام العامة بدقة عالية بدون برامج.',
    },
  },
  {
    slug: 'facebook',
    name: 'Facebook',
    path: 'facebook-video-downloader',
    title: {
      en: 'Facebook Video & Reels Downloader (FB HD MP4) | DownMyVid',
      fr: 'Téléchargeur de Vidéo Facebook (FB HD MP4) | DownMyVid',
      es: 'Descargador de Videos de Facebook (FB HD MP4) | DownMyVid',
      ar: 'تحميل فيديو فيسبوك بجودة عالية (FB Video Downloader) | DownMyVid',
    },
    desc: {
      en: 'Download public Facebook videos, Reels, and Watch clips in 1080p Full HD or convert to high-bitrate MP3 audio without watermarks.',
      fr: 'Téléchargez des vidéos publiques Facebook, des Reels et des clips Watch en Full HD 1080p sans filigrane.',
      es: 'Descarga videos públicos de Facebook, Reels y clips de Watch en 1080p Full HD o audio MP3.',
      ar: 'قم بتنزيل مقاطع فيديو فيسبوك العامة والريلز ومقاطع Watch بجودة Full HD 1080p أو استخرج الصوت بصيغة MP3 بسرعة فائقة.',
    },
  },
  {
    slug: 'youtube',
    name: 'YouTube',
    path: 'youtube-video-downloader',
    title: {
      en: 'YouTube Video & Shorts Downloader (1080p MP4) | DownMyVid',
      fr: 'Téléchargeur de Vidéos & Shorts YouTube (1080p MP4) | DownMyVid',
      es: 'Descargador de Videos y Shorts de YouTube (1080p MP4) | DownMyVid',
      ar: 'تحميل فيديو وشورتس يوتيوب بدقة 1080p (MP4 Downloader) | DownMyVid',
    },
    desc: {
      en: 'Save public YouTube Shorts and videos in 1080p Full HD or convert to 320kbps MP3 audio directly in your browser without software.',
      fr: 'Enregistrez des Shorts et vidéos YouTube en 1080p Full HD ou convertissez en MP3 directement dans votre navigateur.',
      es: 'Guarda Shorts y videos de YouTube en 1080p Full HD o conviértelos a MP3 directamente en tu navegador.',
      ar: 'احفظ مقاطع شورتس وفيديوهات يوتيوب بجودة Full HD 1080p أو استخرج الصوت بصيغة MP3 في متصفحك مباشرة.',
    },
  },
  {
    slug: 'threads',
    name: 'Threads',
    path: 'threads-video-downloader',
    title: {
      en: 'Threads Video Downloader (HD MP4) | DownMyVid',
      fr: 'Téléchargeur de Vidéos Threads (HD MP4) | DownMyVid',
      es: 'Descargador de Videos de Threads (HD MP4) | DownMyVid',
      ar: 'تحميل فيديو ثريدز بجودة عالية (Threads Video Downloader) | DownMyVid',
    },
    desc: {
      en: 'Extract and save public Meta Threads videos and audio voice notes in clean, original MP4 format without watermarks or quality loss.',
      fr: 'Extrayez et enregistrez des vidéos et enregistrements audio Threads publics au format MP4 d\'origine sans filigrane.',
      es: 'Extrae y guarda videos y notas de voz públicas de Threads en formato MP4 original sin marcas de agua.',
      ar: 'استخرج واحفظ مقاطع فيديو ثريدز العامة والتسجيلات الصوتية بصيغة MP4 الأصلية بدون علامة مائية.',
    },
  },
];

const STATIC_ROUTES = [
  {
    path: '',
    priority: '1.0',
    changefreq: 'daily',
    title: {
      en: 'DownMyVid — Free Social Media Video Downloader (HD MP4)',
      fr: 'DownMyVid — Téléchargeur de Vidéos Réseaux Sociaux Gratuit (HD MP4)',
      es: 'DownMyVid — Descargador Gratuito de Videos Sociales (HD MP4)',
      ar: 'DownMyVid — أداة مجانية لتحميل مقاطع الفيديو من كافة المنصات (HD MP4)',
    },
    desc: {
      en: 'Download public videos in HD MP4 from TikTok, YouTube, Instagram, X (Twitter), Facebook, and Threads. Free, fast, zero ad redirects, and no sign-up required.',
      fr: 'Téléchargez des vidéos publiques en HD MP4 depuis TikTok, YouTube, Instagram, X (Twitter), Facebook et Threads. Gratuit, rapide et sans inscription.',
      es: 'Descarga videos públicos en HD MP4 desde TikTok, YouTube, Instagram, X (Twitter), Facebook y Threads. Rápido, gratis y sin registro.',
      ar: 'قم بتنزيل مقاطع الفيديو العامة بجودة HD MP4 من تيك توك، يوتيوب، إنستغرام، إكس (تويتر)، فيسبوك وثريدز. مجاني وسريع وبدون تسجيل.',
    },
    h1: {
      en: 'Download Public Social Videos in Seconds',
      fr: 'Téléchargez des vidéos publiques en quelques secondes',
      es: 'Descarga videos públicos en segundos',
      ar: 'تحميل مقاطع الفيديو العامة في ثوانٍ معدودة',
    },
  },
  {
    path: 'guides',
    priority: '0.7',
    changefreq: 'monthly',
    title: {
      en: 'How to Download Social Media Videos on iPhone, Android & PC | DownMyVid',
      fr: 'Comment télécharger des vidéos sur iPhone, Android et PC | DownMyVid',
      es: 'Cómo descargar videos de redes sociales en iPhone, Android y PC | DownMyVid',
      ar: 'كيفية تحميل مقاطع الفيديو من مواقع التواصل على آيفون وأندرويد والكمبيوتر | DownMyVid',
    },
    desc: {
      en: 'Step-by-step guides to save public videos from TikTok, YouTube, Instagram, X, Facebook, and Threads directly on iOS, Android, and PC.',
      fr: 'Guides étape par étape pour enregistrer des vidéos depuis TikTok, YouTube, Instagram, X, Facebook et Threads sur iOS, Android et PC.',
      es: 'Guías paso a paso para guardar videos de TikTok, YouTube, Instagram, X, Facebook y Threads en iOS, Android y PC.',
      ar: 'دليل شامل خطوة بخطوة لحفظ الفيديوهات العامة من تيك توك، يوتيوب، إنستغرام، إكس، فيسبوك وثريدز على جميع الأجهزة.',
    },
    h1: {
      en: 'How to Download Social Media Videos on iPhone, Android & PC',
      fr: 'Comment télécharger des vidéos sur iPhone, Android et PC',
      es: 'Cómo descargar videos de redes sociales en iPhone, Android y PC',
      ar: 'كيفية تحميل مقاطع الفيديو من مواقع التواصل على آيفون وأندرويد والكمبيوتر',
    },
  },
  {
    path: 'blog',
    priority: '0.8',
    changefreq: 'weekly',
    title: {
      en: 'DownMyVid Blog | AI, Creator Tools & Tech Updates',
      fr: 'Blog DownMyVid | IA, Outils Créateurs & Actualités Tech',
      es: 'Blog DownMyVid | IA, Herramientas de Creadores y Noticias Tech',
      ar: 'مدونة DownMyVid | الذكاء الاصطناعي، أدوات صناع المحتوى وأحدث الأخبار',
    },
    desc: {
      en: 'Explore tutorials, news, and technical explainers on creator tools, social media video workflows, and AI digital media.',
      fr: 'Explorez des tutoriels et actualités sur les outils de création et les formats vidéo des réseaux sociaux.',
      es: 'Explora tutoriales y noticias sobre herramientas de creación y formatos de video en redes sociales.',
      ar: 'استكشف أحدث المقالات والشروحات حول أدوات صناع المحتوى وتقنيات الفيديو والذكاء الاصطناعي.',
    },
    h1: {
      en: 'DownMyVid Blog & Guides',
      fr: 'Blog & Guides DownMyVid',
      es: 'Blog y Guías de DownMyVid',
      ar: 'مدونة ودليل DownMyVid',
    },
  },
  {
    path: 'about',
    priority: '0.6',
    changefreq: 'monthly',
    title: {
      en: 'About DownMyVid | Privacy-First Social Video Utility & Editorial Team',
      fr: 'À propos de DownMyVid | Utilitaire vidéo & équipe éditoriale',
      es: 'Sobre DownMyVid | Utilidad de video y equipo editorial',
      ar: 'حول DownMyVid | أداة تحميل الفيديو ومعاييرنا التحريرية',
    },
    desc: {
      en: 'Learn what DownMyVid does, our editorial standards, independent status, and direct transparency links.',
      fr: 'Découvrez la mission de DownMyVid, nos standards éditoriaux, notre indépendance et nos pages légales.',
      es: 'Conoce qué hace DownMyVid, nuestros estándares editoriales, independencia y enlaces de transparencia.',
      ar: 'تعرّف على رسالة DownMyVid ومعايير النشر التحريرية واستقلالية الخدمة وروابط الشفافية.',
    },
    h1: {
      en: 'About DownMyVid',
      fr: 'À propos de DownMyVid',
      es: 'Sobre DownMyVid',
      ar: 'حول DownMyVid',
    },
  },
  {
    path: 'contact',
    priority: '0.6',
    changefreq: 'monthly',
    title: {
      en: 'Contact DownMyVid | Support, Privacy & DMCA Inquiries',
      fr: 'Contacter DownMyVid | Support, Confidentialité & DMCA',
      es: 'Contactar a DownMyVid | Soporte, Privacidad y DMCA',
      ar: 'اتصل بفريق DownMyVid | الدعم العام والخصوصية و DMCA',
    },
    desc: {
      en: 'Reach DownMyVid Support (support@downmyvid.com) or Privacy & DMCA Compliance (privacy@downmyvid.com). Response within 24–48 business hours.',
      fr: 'Contactez le support DownMyVid (support@downmyvid.com) ou le service confidentialité/DMCA (privacy@downmyvid.com).',
      es: 'Escríbenos a support@downmyvid.com o privacy@downmyvid.com para soporte, privacidad o avisos DMCA.',
      ar: 'تواصل معنا عبر support@downmyvid.com أو privacy@downmyvid.com لاستفسارات الدعم والخصوصية وحقوق النشر.',
    },
    h1: {
      en: 'Contact DownMyVid',
      fr: 'Contacter DownMyVid',
      es: 'Contactar a DownMyVid',
      ar: 'اتصل بفريق DownMyVid',
    },
  },
  {
    path: 'disclaimer',
    priority: '0.6',
    changefreq: 'monthly',
    title: {
      en: 'Disclaimer & DMCA Copyright Policy | DownMyVid',
      fr: 'Avertissement & Politique DMCA | DownMyVid',
      es: 'Descargo de Responsabilidad y Política DMCA | DownMyVid',
      ar: 'إخلاء المسؤولية وسياسة حقوق النشر (DMCA) | DownMyVid',
    },
    desc: {
      en: 'No media hosting policy, permitted personal use, non-affiliation statement, and DMCA takedown instructions for copyright holders.',
      fr: 'Aucun hébergement média, usage personnel autorisé, indépendance des plateformes et procédure de retrait DMCA.',
      es: 'Sin alojamiento multimedia, responsabilidad de uso permitido, no afiliación y contacto DMCA para titulares de derechos.',
      ar: 'سياسة عدم استضافة الوسائط، الاستخدام المسموح به، عدم التبعية لأي منصة، وإرشادات الإبلاغ DMCA.',
    },
    h1: {
      en: 'Disclaimer & DMCA Copyright Policy',
      fr: 'Avertissement & Politique DMCA',
      es: 'Descargo de Responsabilidad y Política DMCA',
      ar: 'إخلاء المسؤولية وسياسة حقوق النشر (DMCA)',
    },
  },
  {
    path: 'privacy',
    priority: '0.5',
    changefreq: 'monthly',
    title: {
      en: 'Privacy Policy | DownMyVid',
      fr: 'Politique de Confidentialité | DownMyVid',
      es: 'Política de Privacidad | DownMyVid',
      ar: 'سياسة الخصوصية | DownMyVid',
    },
    desc: {
      en: 'DownMyVid privacy policy: 100% client-side privacy, zero user tracking, Google AdSense cookie disclosures, and zero media logging. Contact: privacy@downmyvid.com',
      fr: 'Politique de confidentialité DownMyVid : respect de la vie privée, aucun stockage média et transparence publicitaire.',
      es: 'Política de privacidad de DownMyVid: cero rastreo personal, almacenamiento local y transparencia sobre cookies publicitarias.',
      ar: 'سياسة الخصوصية في DownMyVid: حماية الخصوصية وعدم تخزين الملفات وتوضيح ملفات تعريف الارتباط للإعلانات.',
    },
    h1: {
      en: 'Privacy Policy',
      fr: 'Politique de confidentialité',
      es: 'Política de Privacidad',
      ar: 'سياسة الخصوصية',
    },
  },
  {
    path: 'terms',
    priority: '0.5',
    changefreq: 'monthly',
    title: {
      en: 'Terms of Service | DownMyVid',
      fr: 'Conditions d’Utilisation | DownMyVid',
      es: 'Términos de Servicio | DownMyVid',
      ar: 'شروط الخدمة | DownMyVid',
    },
    desc: {
      en: 'Terms and conditions for using DownMyVid free social media downloader utilities. Contact: privacy@downmyvid.com',
      fr: 'Conditions d’utilisation des outils gratuits de téléchargement de vidéos DownMyVid.',
      es: 'Términos y condiciones para el uso de las herramientas gratuitas de DownMyVid.',
      ar: 'شروط وأحكام استخدام أدوات التنزيل المجانية من DownMyVid.',
    },
    h1: {
      en: 'Terms of Service',
      fr: 'Conditions d’utilisation',
      es: 'Términos de Servicio',
      ar: 'شروط الخدمة',
    },
  },
];

const SHELL_LABELS = {
  en: {
    guides: 'Guides',
    blog: 'Blog',
    about: 'About Us',
    contact: 'Contact Us',
    disclaimer: 'Disclaimer &amp; DMCA',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    rights: 'All rights reserved.',
  },
  fr: {
    guides: 'Guides',
    blog: 'Blog',
    about: 'À propos',
    contact: 'Nous contacter',
    disclaimer: 'Avertissement &amp; DMCA',
    terms: 'Conditions d’utilisation',
    privacy: 'Politique de confidentialité',
    rights: 'Tous droits réservés.',
  },
  es: {
    guides: 'Guías',
    blog: 'Blog',
    about: 'Sobre nosotros',
    contact: 'Contáctanos',
    disclaimer: 'Descargo y DMCA',
    terms: 'Términos de servicio',
    privacy: 'Política de privacidad',
    rights: 'Todos los derechos reservados.',
  },
  ar: {
    guides: 'الدليل',
    blog: 'المدونة',
    about: 'معلومات عنا',
    contact: 'اتصل بنا',
    disclaimer: 'إخلاء المسؤولية و DMCA',
    terms: 'شروط الخدمة',
    privacy: 'سياسة الخصوصية',
    rights: 'جميع الحقوق محفوظة.',
  },
};

function wrapShellBodyHtml(mainContentHtml, lang) {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const sl = SHELL_LABELS[lang] || SHELL_LABELS.en;
  return `
        <div class="min-h-screen flex flex-col bg-[#f7f9f9] dark:bg-black text-[#0f1419] dark:text-white">
          <header class="py-4 border-b border-[#cfd9de] dark:border-[#2f3336] bg-white/95 dark:bg-black/95">
            <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
              <a href="${lang === 'en' ? '/' : `/${lang}`}" class="flex items-center gap-2 font-extrabold text-xl">
                DownMy<span class="text-[#1d9bf0]">Vid</span>
              </a>
              <nav class="flex items-center gap-4 text-sm font-bold">
                <a href="${prefix}/guides" class="hover:text-[#1d9bf0]">${sl.guides}</a>
                <a href="${prefix}/blog" class="hover:text-[#1d9bf0]">${sl.blog}</a>
              </nav>
            </div>
          </header>
          ${mainContentHtml}
          <footer class="py-8 border-t border-[#cfd9de] dark:border-[#2f3336] text-center text-xs text-[#536471] space-y-2">
            <div class="flex flex-wrap items-center justify-center gap-4 font-medium">
              <a href="${prefix}/about" class="hover:text-[#1d9bf0]">${sl.about}</a>
              <a href="${prefix}/contact" class="hover:text-[#1d9bf0]">${sl.contact}</a>
              <a href="${prefix}/disclaimer" class="hover:text-[#1d9bf0]">${sl.disclaimer}</a>
              <a href="${prefix}/terms" class="hover:text-[#1d9bf0]">${sl.terms}</a>
              <a href="${prefix}/privacy" class="hover:text-[#1d9bf0]">${sl.privacy}</a>
            </div>
            <p>© ${new Date().getFullYear()} DownMyVid. ${sl.rights}</p>
          </footer>
        </div>
      `;
}

function getStaticTrustBodyHtml(routePath, lang, h1Text, description) {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const link = (p) => `${prefix}/${p}`;
  const sl = SHELL_LABELS[lang] || SHELL_LABELS.en;

  if (routePath === 'about') {
    const content = {
      en: {
        s1Title: 'What DownMyVid Does',
        s1Body: 'DownMyVid is a fast, free, privacy-first web utility for saving publicly accessible social media videos for personal offline viewing and creator reference—with zero sign-up and zero deceptive ad redirects.',
        s2Title: 'Our Editorial Standards',
        s2Body: `The <a href="${link('blog')}" class="text-[#1d9bf0] underline">DownMyVid Blog</a> publishes human-reviewed guides, creator-tool breakdowns, and social-platform workflow tutorials written by the DownMyVid Editorial Team.`,
        s3Title: 'Independent Utility',
        s3Body: 'DownMyVid is an independent tool not affiliated with X Corp, ByteDance, Google, or Meta.',
        s4Title: 'Contact & Transparency Links',
      },
      fr: {
        s1Title: 'Ce que fait DownMyVid',
        s1Body: 'DownMyVid est un utilitaire web gratuit, rapide et respectueux de la vie privée permettant d’enregistrer des vidéos publiques pour un visionnage personnel hors ligne et la référence créateur, sans inscription.',
        s2Title: 'Nos standards éditoriaux',
        s2Body: `Le <a href="${link('blog')}" class="text-[#1d9bf0] underline">Blog DownMyVid</a> publie des guides vérifiés et des tutoriels rédigés par la rédaction DownMyVid.`,
        s3Title: 'Utilitaire indépendant',
        s3Body: 'DownMyVid est un outil indépendant non affilié à X Corp, ByteDance, Google ou Meta.',
        s4Title: 'Liens de contact et de transparence',
      },
      es: {
        s1Title: 'Qué hace DownMyVid',
        s1Body: 'DownMyVid es una utilidad web rápida, gratuita y enfocada en la privacidad para guardar videos públicos de redes sociales para uso personal sin conexión, sin registro ni redirecciones engañosas.',
        s2Title: 'Nuestros estándares editoriales',
        s2Body: `El <a href="${link('blog')}" class="text-[#1d9bf0] underline">Blog de DownMyVid</a> publica guías revisadas por personas y tutoriales redactados por el Equipo Editorial de DownMyVid.`,
        s3Title: 'Utilidad independiente',
        s3Body: 'DownMyVid es una herramienta independiente no afiliada a X Corp, ByteDance, Google ni Meta.',
        s4Title: 'Enlaces de contacto y transparencia',
      },
      ar: {
        s1Title: 'ما الذي يقدمه DownMyVid',
        s1Body: 'أداة ويب مجانية وسريعة تحترم خصوصيتك لحفظ مقاطع الفيديو العامة من منصات التواصل للمشاهدة الشخصية دون اتصال، بدون تسجيل أو روابط إعلانية مضللة.',
        s2Title: 'معاييرنا التحريرية',
        s2Body: `تنشر <a href="${link('blog')}" class="text-[#1d9bf0] underline">مدونة DownMyVid</a> أدلة مراجعة وشروحات تقنية يكتبها فريق التحرير في DownMyVid.`,
        s3Title: 'أداة مستقلة',
        s3Body: 'أداة DownMyVid مستقلة وغير تابعة لشركات X Corp أو ByteDance أو Google أو Meta.',
        s4Title: 'روابط التواصل والشفافية',
      },
    }[lang];

    return `
      <main class="flex-1 py-10 px-4 max-w-4xl mx-auto text-left rtl:text-right">
        <h1 class="text-3xl sm:text-4xl font-extrabold mb-3">${escapeHtml(h1Text)}</h1>
        <p class="text-[#536471] dark:text-[#8b98a5] mb-8">${escapeHtml(description)}</p>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s1Title}</h2><p>${content.s1Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s2Title}</h2><p>${content.s2Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s3Title}</h2><p>${content.s3Body}</p></section>
        <section class="mb-6">
          <h2 class="text-xl font-bold mb-3">${content.s4Title}</h2>
          <ul class="flex flex-wrap gap-4 text-sm font-bold text-[#1d9bf0]">
            <li><a href="${link('contact')}">${sl.contact}</a></li>
            <li><a href="${link('disclaimer')}">${sl.disclaimer}</a></li>
            <li><a href="${link('privacy')}">${sl.privacy}</a></li>
            <li><a href="${link('terms')}">${sl.terms}</a></li>
          </ul>
        </section>
      </main>`;
  }

  if (routePath === 'contact') {
    const content = {
      en: {
        channelsTitle: 'Direct Contact Channels',
        supportLabel: 'General Support',
        privacyLabel: 'Privacy & DMCA Inquiries',
        responseLabel: 'Expected Response Time',
        responseVal: '24–48 business hours',
        formTitle: 'Send Us a Message',
        formDesc: 'Topics: General Support, Bug Report, Copyright / DMCA, Editorial / Press.',
      },
      fr: {
        channelsTitle: 'Canaux de contact directs',
        supportLabel: 'Support général',
        privacyLabel: 'Confidentialité & DMCA',
        responseLabel: 'Délai de réponse',
        responseVal: '24 à 48 heures ouvrées',
        formTitle: 'Envoyer un message',
        formDesc: 'Sujets : Support général, Signalement de bug, Droits d’auteur / DMCA, Éditorial / Presse.',
      },
      es: {
        channelsTitle: 'Canales de contacto directo',
        supportLabel: 'Soporte general',
        privacyLabel: 'Privacidad y DMCA',
        responseLabel: 'Tiempo de respuesta',
        responseVal: '24–48 horas hábiles',
        formTitle: 'Envíanos un mensaje',
        formDesc: 'Temas: Soporte general, Reporte de error, Derechos de autor / DMCA, Editorial / Prensa.',
      },
      ar: {
        channelsTitle: 'قنوات التواصل المباشرة',
        supportLabel: 'الدعم العام',
        privacyLabel: 'الخصوصية وحقوق النشر (DMCA)',
        responseLabel: 'وقت الاستجابة المتوقع',
        responseVal: 'خلال 24 إلى 48 ساعة عمل',
        formTitle: 'أرسل لنا رسالة',
        formDesc: 'الموضوعات: دعم عام، الإبلاغ عن خطأ، حقوق النشر / DMCA، التحرير والصحافة.',
      },
    }[lang];

    return `
      <main class="flex-1 py-10 px-4 max-w-4xl mx-auto text-left rtl:text-right">
        <h1 class="text-3xl sm:text-4xl font-extrabold mb-3">${escapeHtml(h1Text)}</h1>
        <p class="text-[#536471] dark:text-[#8b98a5] mb-8">${escapeHtml(description)}</p>
        <section class="mb-6">
          <h2 class="text-xl font-bold mb-3">${content.channelsTitle}</h2>
          <p class="mb-2"><strong>${content.supportLabel}:</strong> <a href="mailto:support@downmyvid.com" class="text-[#1d9bf0] underline">support@downmyvid.com</a></p>
          <p class="mb-2"><strong>${content.privacyLabel}:</strong> <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a></p>
          <p><strong>${content.responseLabel}:</strong> ${content.responseVal}</p>
        </section>
        <section class="mb-6">
          <h2 class="text-xl font-bold mb-2">${content.formTitle}</h2>
          <p class="mb-4">${content.formDesc}</p>
          <p><a href="${link('about')}" class="text-[#1d9bf0] underline">${sl.about}</a> · <a href="${link('disclaimer')}" class="text-[#1d9bf0] underline">${sl.disclaimer}</a> · <a href="${link('privacy')}" class="text-[#1d9bf0] underline">${sl.privacy}</a></p>
        </section>
      </main>`;
  }

  if (routePath === 'disclaimer') {
    const content = {
      en: {
        s1Title: 'No Media Hosting',
        s1Body: 'DownMyVid does not host, store, or cache copyrighted video or audio files on its servers. All downloads are retrieved directly from publicly accessible third-party URLs requested by the user.',
        s2Title: 'Permitted Use & User Responsibility',
        s2Body: 'Users are solely responsible for ensuring they have the right or permission to download and use any content (e.g., their own content, Creative Commons / public domain media, or authorized personal offline viewing) and must comply with all applicable copyright laws and platform terms.',
        s3Title: 'Non-Affiliation',
        s3Body: 'DownMyVid is an independent utility and is not endorsed by or affiliated with X (Twitter), TikTok (ByteDance), YouTube (Google), Instagram, Facebook, or Threads (Meta).',
        s4Title: 'DMCA Takedown & Rights-Holder Contact',
        s4Body: 'Copyright owners may report concerns with specific URLs and ownership details to <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a> for prompt review.',
      },
      fr: {
        s1Title: 'Aucun hébergement de médias',
        s1Body: 'DownMyVid n’héberge, ne stocke et ne met en cache aucun fichier vidéo ou audio protégé sur ses serveurs. Tous les téléchargements sont extraits directement depuis les URL publiques demandées.',
        s2Title: 'Utilisation autorisée et responsabilité',
        s2Body: 'L’utilisateur est seul responsable de vérifier qu’il dispose des droits nécessaires pour télécharger tout contenu et doit respecter les lois sur le droit d’auteur.',
        s3Title: 'Absence d’affiliation',
        s3Body: 'DownMyVid est un outil indépendant non affilié à X (Twitter), TikTok (ByteDance), YouTube (Google), Instagram, Facebook ou Threads (Meta).',
        s4Title: 'Procédure DMCA & Contact ayants droit',
        s4Body: 'Les titulaires de droits peuvent signaler toute demande avec les URL exactes à <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
      es: {
        s1Title: 'Sin alojamiento de archivos multimedia',
        s1Body: 'DownMyVid no aloja, almacena ni guarda en caché archivos de video o audio protegidos en sus servidores. Las descargas se obtienen directamente de URLs públicas de terceros.',
        s2Title: 'Uso permitido y responsabilidad del usuario',
        s2Body: 'Los usuarios son responsables de contar con el derecho o permiso necesario para descargar cualquier contenido y cumplir con las leyes de derechos de autor.',
        s3Title: 'No afiliación',
        s3Body: 'DownMyVid es una herramienta independiente no afiliada a X (Twitter), TikTok (ByteDance), YouTube (Google), Instagram, Facebook ni Threads (Meta).',
        s4Title: 'Contacto DMCA y titulares de derechos',
        s4Body: 'Los titulares de derechos pueden enviar avisos con las URLs y prueba de titularidad a <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
      ar: {
        s1Title: 'عدم استضافة أي ملفات وسائط',
        s1Body: 'لا يستضيف موقع DownMyVid ولا يخزن أو يحفظ مؤقتاً أي ملفات فيديو أو صوت على خوادمه؛ بل يتم جلب التنزيلات مباشرة من الروابط العامة.',
        s2Title: 'الاستخدام المصرح به ومسؤولية المستخدم',
        s2Body: 'يتحمل المستخدم وحده مسؤولية التأكد من امتلاك الحق القانوني أو الإذن لتنزيل المحتوى والالتزام بقوانين حقوق النشر.',
        s3Title: 'عدم الانتماء أو التبعية',
        s3Body: 'أداة DownMyVid مستقلة وغير تابعة لمنصات X (تويتر) أو تيك توك أو يوتيوب أو إنستغرام أو فيسبوك أو ثريدز.',
        s4Title: 'إخطارات DMCA والتواصل لأصحاب الحقوق',
        s4Body: 'يمكن لأصحاب الحقوق التواصل لإرسال طلبات الإزالة والروابط المحددة عبر <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
    }[lang];

    return `
      <main class="flex-1 py-10 px-4 max-w-4xl mx-auto text-left rtl:text-right">
        <h1 class="text-3xl sm:text-4xl font-extrabold mb-3">${escapeHtml(h1Text)}</h1>
        <p class="text-[#536471] dark:text-[#8b98a5] mb-8">${escapeHtml(description)}</p>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s1Title}</h2><p>${content.s1Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s2Title}</h2><p>${content.s2Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s3Title}</h2><p>${content.s3Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s4Title}</h2><p>${content.s4Body}</p><p class="mt-3"><a href="${link('contact')}" class="text-[#1d9bf0] underline">${sl.contact}</a> · <a href="${link('terms')}" class="text-[#1d9bf0] underline">${sl.terms}</a></p></section>
      </main>`;
  }

  if (routePath === 'privacy') {
    const content = {
      en: {
        s1Title: 'Our Privacy-First Commitment',
        s1Body: 'DownMyVid does not require registration, does not build user profiles, and never stores media files on its servers.',
        s2Title: 'Local Storage & Browser Preferences',
        s2Body: 'Essential browser localStorage is used strictly on your device for theme mode, language selection, cookie consent choice, and local download history.',
        s3Title: 'Advertising & Third-Party Cookies',
        s3P1: 'Third-party vendors, including Google (Google AdSense), may use cookies to serve ads based on a user’s prior visits to this website or other websites.',
        s3P2: 'Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to DownMyVid and/or other sites on the Internet.',
        s3P3: 'Users may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" rel="noopener noreferrer" class="text-[#1d9bf0] underline">Google Ads Settings (https://adssettings.google.com)</a> or <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" class="text-[#1d9bf0] underline">https://www.aboutads.info/choices/</a>.',
        s4Title: 'Privacy Inquiries & Contact',
        s4Body: 'For privacy requests or data questions, email <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
      fr: {
        s1Title: 'Notre engagement axé sur la confidentialité',
        s1Body: 'DownMyVid ne demande aucune inscription, ne crée aucun profil utilisateur et ne stocke aucun média sur ses serveurs.',
        s2Title: 'Stockage local et préférences du navigateur',
        s2Body: 'Le stockage localStorage sert uniquement à mémoriser votre thème, langue, choix de cookies et historique local.',
        s3Title: 'Publicité et cookies tiers',
        s3P1: 'Des fournisseurs tiers, y compris Google (Google AdSense), peuvent utiliser des cookies pour diffuser des annonces en fonction des visites antérieures sur ce site ou sur d’autres sites.',
        s3P2: 'L’utilisation de cookies publicitaires par Google permet de diffuser des annonces basées sur la navigation.',
        s3P3: 'Vous pouvez désactiver la publicité personnalisée via <a href="https://adssettings.google.com" rel="noopener noreferrer" class="text-[#1d9bf0] underline">Paramètres des annonces Google</a> ou <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" class="text-[#1d9bf0] underline">aboutads.info/choices</a>.',
        s4Title: 'Contact et demandes liées à la confidentialité',
        s4Body: 'Pour toute demande liée à la confidentialité, écrivez à <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
      es: {
        s1Title: 'Nuestro compromiso con la privacidad',
        s1Body: 'DownMyVid no solicita registro, no crea perfiles de usuario y nunca almacena archivos multimedia en sus servidores.',
        s2Title: 'Almacenamiento local y preferencias',
        s2Body: 'El almacenamiento localStorage se usa únicamente en tu navegador para recordar tu tema, idioma, consentimiento e historial local.',
        s3Title: 'Publicidad y cookies de terceros',
        s3P1: 'Los proveedores externos, incluido Google (Google AdSense), pueden utilizar cookies para publicar anuncios basados en visitas anteriores a este sitio o a otros sitios web.',
        s3P2: 'El uso de cookies publicitarias por parte de Google permite mostrar anuncios basados en tu visita.',
        s3P3: 'Puedes desactivar la publicidad personalizada en <a href="https://adssettings.google.com" rel="noopener noreferrer" class="text-[#1d9bf0] underline">Configuración de anuncios de Google</a> o <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" class="text-[#1d9bf0] underline">aboutads.info/choices</a>.',
        s4Title: 'Contacto sobre privacidad',
        s4Body: 'Para consultas de privacidad, escribe a <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
      ar: {
        s1Title: 'التزامنا بحماية خصوصيتك',
        s1Body: 'لا يتطلب DownMyVid أي تسجيل ولا ينشئ ملفات مستخدمين ولا يخزن الوسائط على خوادمه.',
        s2Title: 'التخزين المحلي وتفضيلات المتصفح',
        s2Body: 'يُستخدم localStorage على جهازك فقط لحفظ المظهر واللغة واختيار الكوكيز وسجل التنزيلات المحلي.',
        s3Title: 'الإعلانات وملفات تعريف الارتباط التابعة لجهات خارجية',
        s3P1: 'قد يستخدم الموردون الخارجيون، بمن فيهم Google (Google AdSense)، ملفات تعريف الارتباط لعرض الإعلانات بناءً على زيارات المستخدم السابقة.',
        s3P2: 'يتيح استخدام Google لملفات تعريف الارتباط الإعلانية عرض إعلانات مخصصة بناءً على زيارات الموقع.',
        s3P3: 'يمكن إلغاء الاشتراك عبر <a href="https://adssettings.google.com" rel="noopener noreferrer" class="text-[#1d9bf0] underline">إعدادات إعلانات Google</a> أو <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer" class="text-[#1d9bf0] underline">aboutads.info/choices</a>.',
        s4Title: 'التواصل بخصوص الخصوصية',
        s4Body: 'للاستفسارات المتعلقة بالخصوصية، تواصل عبر <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a>.',
      },
    }[lang];

    return `
      <main class="flex-1 py-10 px-4 max-w-4xl mx-auto text-left rtl:text-right">
        <h1 class="text-3xl sm:text-4xl font-extrabold mb-3">${escapeHtml(h1Text)}</h1>
        <p class="text-[#536471] dark:text-[#8b98a5] mb-8">${escapeHtml(description)}</p>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s1Title}</h2><p>${content.s1Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s2Title}</h2><p>${content.s2Body}</p></section>
        <section class="mb-6">
          <h2 class="text-xl font-bold mb-2">${content.s3Title}</h2>
          <p class="mb-2">${content.s3P1}</p>
          <p class="mb-2">${content.s3P2}</p>
          <p>${content.s3P3}</p>
        </section>
        <section class="mb-6">
          <h2 class="text-xl font-bold mb-2">${content.s4Title}</h2>
          <p>${content.s4Body}</p>
          <p class="mt-3"><a href="${link('about')}" class="text-[#1d9bf0] underline">${sl.about}</a> · <a href="${link('contact')}" class="text-[#1d9bf0] underline">${sl.contact}</a> · <a href="${link('disclaimer')}" class="text-[#1d9bf0] underline">${sl.disclaimer}</a> · <a href="${link('terms')}" class="text-[#1d9bf0] underline">${sl.terms}</a></p>
        </section>
      </main>`;
  }

  if (routePath === 'terms') {
    const content = {
      en: {
        s1Title: 'Nature &amp; Purpose of the Service',
        s1Body: 'DownMyVid is a free, client-oriented utility for downloading publicly accessible media for personal offline viewing and fair use.',
        s2Title: 'DMCA &amp; Copyright Inquiries',
        s2Body: `Contact <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a> or visit <a href="${link('disclaimer')}" class="text-[#1d9bf0] underline">${sl.disclaimer}</a>.`,
      },
      fr: {
        s1Title: 'Nature et objet du service',
        s1Body: 'DownMyVid est un utilitaire gratuit permettant de télécharger des médias publiquement accessibles pour un usage personnel hors ligne.',
        s2Title: 'Demandes DMCA et droits d’auteur',
        s2Body: `Contactez <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a> ou consultez <a href="${link('disclaimer')}" class="text-[#1d9bf0] underline">${sl.disclaimer}</a>.`,
      },
      es: {
        s1Title: 'Naturaleza y propósito del servicio',
        s1Body: 'DownMyVid es una utilidad gratuita para descargar contenido multimedia público para referencia personal sin conexión.',
        s2Title: 'Consultas DMCA y derechos de autor',
        s2Body: `Escríbenos a <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a> o visita <a href="${link('disclaimer')}" class="text-[#1d9bf0] underline">${sl.disclaimer}</a>.`,
      },
      ar: {
        s1Title: 'طبيعة الخدمة والغرض منها',
        s1Body: 'DownMyVid هي أداة مجانية تتيح تنزيل الوسائط المتاحة للجمهور للاستخدام الشخصي دون اتصال.',
        s2Title: 'إخطارات حقوق النشر و DMCA',
        s2Body: `راسلنا عبر <a href="mailto:privacy@downmyvid.com" class="text-[#1d9bf0] underline">privacy@downmyvid.com</a> أو زر <a href="${link('disclaimer')}" class="text-[#1d9bf0] underline">${sl.disclaimer}</a>.`,
      },
    }[lang];

    return `
      <main class="flex-1 py-10 px-4 max-w-4xl mx-auto text-left rtl:text-right">
        <h1 class="text-3xl sm:text-4xl font-extrabold mb-3">${escapeHtml(h1Text)}</h1>
        <p class="text-[#536471] dark:text-[#8b98a5] mb-8">${escapeHtml(description)}</p>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s1Title}</h2><p>${content.s1Body}</p></section>
        <section class="mb-6"><h2 class="text-xl font-bold mb-2">${content.s2Title}</h2><p>${content.s2Body}</p></section>
      </main>`;
  }

  return null;
}

// Helper to escape HTML characters
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Convert markdown to clean HTML paragraphs/headings for body pre-rendering
function markdownToHtml(md) {
  if (!md) return '';
  return md
    .split(/\n\n+/)
    .map((paragraph) => {
      const trimmed = paragraph.trim();
      if (trimmed.startsWith('### ')) {
        return `<h3 class="text-lg font-bold mt-4 mb-2">${escapeHtml(trimmed.slice(4))}</h3>`;
      }
      if (trimmed.startsWith('## ')) {
        return `<h2 class="text-xl sm:text-2xl font-black mt-6 mb-3">${escapeHtml(trimmed.slice(3))}</h2>`;
      }
      if (trimmed.startsWith('# ')) {
        return `<h1 class="text-2xl sm:text-3xl font-black mt-8 mb-4">${escapeHtml(trimmed.slice(2))}</h1>`;
      }
      return `<p class="mb-4 leading-relaxed">${escapeHtml(trimmed)}</p>`;
    })
    .join('\n');
}

// Safely serialize JSON for inline <script> injection
function safeJsonForScript(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

// Build pre-rendered HTML page
function buildHtmlPage(template, options) {
  const {
    title,
    description,
    canonicalUrl,
    lang,
    robots = 'index, follow',
    ogImage = DEFAULT_OG_IMAGE,
    ogType = 'website',
    hreflangs = [],
    jsonLd = null,
    initialStateScript = '',
    bodyHtml = '',
  } = options;

  let html = template;

  // Set html lang and dir attributes
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  html = html.replace(/<html[^>]*>/i, () => `<html lang="${lang}" dir="${dir}">`);

  // Replace title
  html = html.replace(/<title>.*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`);

  // Replace or inject description
  if (html.includes('<meta name="description"')) {
    html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="description" content="${escapeHtml(description)}" />`);
  } else {
    html = html.replace('</head>', () => `  <meta name="description" content="${escapeHtml(description)}" />\n</head>`);
  }

  // Replace or inject robots
  if (html.includes('<meta name="robots"')) {
    html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="robots" content="${robots}" />`);
  } else {
    html = html.replace('</head>', () => `  <meta name="robots" content="${robots}" />\n</head>`);
  }

  // Replace or inject canonical link
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, () => `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    html = html.replace('</head>', () => `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  // Replace OG tags
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:type" content="${ogType}" />`);
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, () => `<meta property="og:image" content="${ogImage}" />`);

  // Replace Twitter tags
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, () => `<meta name="twitter:image" content="${ogImage}" />`);

  // Build hreflang link tags
  let hreflangHtml = '';
  for (const h of hreflangs) {
    hreflangHtml += `  <link rel="alternate" hreflang="${h.code}" href="${h.href}" />\n`;
  }
  html = html.replace('</head>', () => `${hreflangHtml}</head>`);

  // Replace or inject JSON-LD
  if (jsonLd) {
    const jsonLdString = safeJsonForScript(jsonLd);
    if (html.includes('id="downmyvid-jsonld"')) {
      html = html.replace(/<script\s+type="application\/ld\+json"\s+id="downmyvid-jsonld">[\s\S]*?<\/script>/i, () => `<script type="application/ld+json" id="downmyvid-jsonld">${jsonLdString}</script>`);
    } else {
      html = html.replace('</head>', () => `  <script type="application/ld+json" id="downmyvid-jsonld">${jsonLdString}</script>\n</head>`);
    }
  } else if (html.includes('id="downmyvid-jsonld"')) {
    html = html.replace(/<script\s+type="application\/ld\+json"\s+id="downmyvid-jsonld">[\s\S]*?<\/script>/i, () => `<script type="application/ld+json" id="downmyvid-jsonld"></script>`);
  }

  // Inject initial hydration payload before closing </head>
  if (initialStateScript) {
    html = html.replace('</head>', () => `  <script>${initialStateScript}</script>\n</head>`);
  }

  // Inject body HTML into <div id="root">
  if (bodyHtml) {
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, () => `<div id="root">${bodyHtml}</div>`);
  }

  return html;
}

// Generate Hreflang alternates array for a relative path
function getHreflangs(relativePath) {
  const clean = relativePath.replace(/^\/+|\/+$/g, '');
  const langs = ['en', 'fr', 'es', 'ar'];
  const res = langs.map((l) => ({
    code: l,
    href: l === 'en' ? (clean ? `${BASE_URL}/${clean}` : `${BASE_URL}/`) : clean ? `${BASE_URL}/${l}/${clean}` : `${BASE_URL}/${l}`,
  }));
  res.push({
    code: 'x-default',
    href: clean ? `${BASE_URL}/${clean}` : `${BASE_URL}/`,
  });
  return res;
}

// Write an HTML file to dist
function saveRouteHtml(cleanPath, content) {
  const targetDir = cleanPath ? path.resolve(DIST_DIR, cleanPath) : DIST_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.resolve(targetDir, 'index.html'), content, 'utf8');
}

// 4. Main Build Execution
async function run() {
  console.log('🚀 Starting DownMyVid SSG Pre-rendering & SEO build...');

  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist directory does not exist! Please run vite build first.');
  }

  const rawTemplate = fs.readFileSync(path.resolve(DIST_DIR, 'index.html'), 'utf8');
  const baseTemplate = rawTemplate.replace(/<div id="root">[\s\S]*?<\/div>/i, '<div id="root"></div>');

  // Fetch & process blog posts
  console.log('📥 Fetching published blog posts from Firestore...');
  const rawPosts = await fetchPublishedBlogPosts();
  console.log(`✅ Retrieved ${rawPosts.length} published posts.`);

  const posts = applyEditorialFixes(rawPosts);
  console.log(`✅ Applied all editorial and US spelling cleanups to ${posts.length} posts.`);

  // Save static JSON bundles
  const jsonOutput = JSON.stringify(posts, null, 2);
  fs.mkdirSync(path.resolve(DIST_DIR, 'data'), { recursive: true });
  fs.writeFileSync(path.resolve(DIST_DIR, 'data', 'blog-posts.json'), jsonOutput, 'utf8');
  fs.mkdirSync(path.resolve(PUBLIC_DIR, 'data'), { recursive: true });
  fs.writeFileSync(path.resolve(PUBLIC_DIR, 'data', 'blog-posts.json'), jsonOutput, 'utf8');
  console.log('💾 Saved dist/data/blog-posts.json and public/data/blog-posts.json');

  const sitemapUrls = [];

  // Helper to add sitemap URL with alternates
  function registerSitemapUrl(canonicalUrl, relativePath, priority = '0.8', changefreq = 'weekly', lastmod = null) {
    sitemapUrls.push({
      loc: canonicalUrl,
      priority,
      changefreq,
      lastmod: lastmod || new Date().toISOString().split('T')[0],
      alternates: getHreflangs(relativePath),
    });
  }

  const LANGS = ['en', 'fr', 'es', 'ar'];

  // A. Pre-render Static Pages (Home, Guides, Blog, About, Contact, Disclaimer, Privacy, Terms)
  for (const route of STATIC_ROUTES) {
    const isHome = route.path === '';
    const isBlogIndex = route.path === 'blog';
    const canonical = isHome ? `${BASE_URL}/` : `${BASE_URL}/${route.path}`;
    registerSitemapUrl(
      canonical,
      route.path,
      route.priority || (isHome ? '1.0' : '0.8'),
      route.changefreq || (isHome ? 'daily' : 'weekly')
    );

    for (const lang of LANGS) {
      const localizedPath = lang === 'en' ? route.path : route.path ? `${lang}/${route.path}` : lang;
      const canonicalUrl = lang === 'en' ? (route.path ? `${BASE_URL}/${route.path}` : `${BASE_URL}/`) : route.path ? `${BASE_URL}/${lang}/${route.path}` : `${BASE_URL}/${lang}`;

      const title = route.title[lang] || route.title.en;
      const description = route.desc[lang] || route.desc.en;
      const h1Text = route.h1[lang] || route.h1.en;

      const trustHtml = getStaticTrustBodyHtml(route.path, lang, h1Text, description);
      let mainContentHtml =
        trustHtml ||
        `
          <main class="flex-1 py-12 px-4 max-w-4xl mx-auto text-center">
            <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">${escapeHtml(h1Text)}</h1>
            <p class="text-[#536471] dark:text-[#8b98a5] text-base mb-8 max-w-2xl mx-auto">${escapeHtml(description)}</p>
          </main>`;

      let initialStateScript = '';
      let jsonLd = null;

      if (isHome) {
        jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'DownMyVid',
          url: BASE_URL,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'All',
          description,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        };
      } else if (isBlogIndex) {
        const prefix = lang === 'en' ? '' : `/${lang}`;
        const articleCardsHtml = posts
          .map((item) => {
            const href = `${prefix}/blog/${encodeURIComponent(item.slug)}`;
            const dateStr = item.publishedAt ? new Date(item.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
            return `
              <a href="${href}" class="flex flex-col rounded-3xl overflow-hidden border border-[#cfd9de] dark:border-[#2f3336] bg-white dark:bg-[#15202b] text-left">
                ${item.imageUrl ? `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" loading="eager" class="h-44 w-full object-cover" />` : ''}
                <div class="p-4 flex-1 flex flex-col">
                  <div class="text-xs text-[#536471] mb-2">${escapeHtml(item.category || 'News')} • ${escapeHtml(dateStr)}</div>
                  <h2 class="text-base font-black text-[#0f1419] dark:text-white mb-2">${escapeHtml(item.title)}</h2>
                  <p class="text-xs text-[#536471] dark:text-[#8b98a5]">${escapeHtml(item.excerpt)}</p>
                </div>
              </a>`;
          })
          .join('\n');

        mainContentHtml = `
          <main class="flex-1 py-10 px-4 max-w-6xl mx-auto w-full">
            <div class="mx-auto mb-8 max-w-3xl text-center">
              <h1 class="text-3xl sm:text-5xl font-black mb-4">${escapeHtml(h1Text)}</h1>
              <p class="text-[#536471] dark:text-[#8b98a5] text-base max-w-2xl mx-auto">${escapeHtml(description)}</p>
            </div>
            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              ${articleCardsHtml}
            </div>
          </main>`;

        initialStateScript = `window.__INITIAL_BLOG_POSTS__=${safeJsonForScript(posts)};`;

        jsonLd = [
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: title,
            description,
            url: canonicalUrl,
            publisher: {
              '@type': 'Organization',
              name: 'DownMyVid',
              url: BASE_URL,
              logo: { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE },
            },
            blogPost: posts.slice(0, 20).map((item) => ({
              '@type': 'BlogPosting',
              headline: item.title,
              description: item.excerpt,
              image: item.imageUrl || DEFAULT_OG_IMAGE,
              url: `${BASE_URL}${prefix}/blog/${encodeURIComponent(item.slug)}`,
              datePublished: item.publishedAt,
              dateModified: item.updatedAt || item.publishedAt,
              author: { '@type': 'Organization', name: 'DownMyVid Editorial Team', url: BASE_URL },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl },
            ],
          },
        ];
      } else {
        jsonLd = [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            description,
            url: canonicalUrl,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
              { '@type': 'ListItem', position: 2, name: h1Text, item: canonicalUrl },
            ],
          },
        ];
      }

      const bodyHtml = wrapShellBodyHtml(mainContentHtml, lang);

      const html = buildHtmlPage(baseTemplate, {
        title,
        description,
        canonicalUrl,
        lang,
        hreflangs: getHreflangs(route.path),
        jsonLd,
        initialStateScript,
        bodyHtml,
      });

      saveRouteHtml(localizedPath, html);
    }
  }
  console.log('✅ Pre-rendered core static routes across all languages.');

  // B. Pre-render All 6 Platform Pages
  for (const plat of PLATFORMS) {
    const canonical = `${BASE_URL}/${plat.path}`;
    registerSitemapUrl(canonical, plat.path, '0.9', 'daily');

    for (const lang of LANGS) {
      const localizedPath = lang === 'en' ? plat.path : `${lang}/${plat.path}`;
      const canonicalUrl = lang === 'en' ? `${BASE_URL}/${plat.path}` : `${BASE_URL}/${lang}/${plat.path}`;

      const title = plat.title[lang] || plat.title.en;
      const description = plat.desc[lang] || plat.desc.en;

      const bodyHtml = wrapShellBodyHtml(
        `
          <main class="flex-1 py-12 px-4 max-w-4xl mx-auto text-center">
            <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">${escapeHtml(title)}</h1>
            <p class="text-[#536471] dark:text-[#8b98a5] text-base mb-8 max-w-2xl mx-auto">${escapeHtml(description)}</p>
          </main>`,
        lang
      );

      const jsonLd = [
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: `${plat.name} Downloader — DownMyVid`,
          url: canonicalUrl,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'All',
          description,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
            { '@type': 'ListItem', position: 2, name: `${plat.name} Downloader`, item: canonicalUrl },
          ],
        },
      ];

      const html = buildHtmlPage(baseTemplate, {
        title,
        description,
        canonicalUrl,
        lang,
        hreflangs: getHreflangs(plat.path),
        jsonLd,
        bodyHtml,
      });

      saveRouteHtml(localizedPath, html);
    }
  }
  console.log('✅ Pre-rendered all 6 platform downloader pages.');

  // C. Pre-render Every Published Blog Article
  for (const post of posts) {
    const isFinance = post.category === 'Finance' || post.slug.startsWith('bitcoin');
    const relativePath = `blog/${encodeURIComponent(post.slug)}`;
    const canonical = `${BASE_URL}/${relativePath}`;

    if (!isFinance || !EXCLUDE_FINANCE_FROM_SITEMAP) {
      registerSitemapUrl(canonical, relativePath, '0.7', 'monthly', post.updatedAt || post.publishedAt);
    }

    const title = `${post.title} | DownMyVid`;
    const description = post.excerpt;
    const bodyRendered = markdownToHtml(post.body);

    for (const lang of LANGS) {
      const localizedPath = lang === 'en' ? relativePath : `${lang}/${relativePath}`;
      const canonicalUrl = lang === 'en' ? `${BASE_URL}/${relativePath}` : `${BASE_URL}/${lang}/${relativePath}`;
      const prefix = lang === 'en' ? '' : `/${lang}`;
      const relatedHtml = posts
        .filter((p) => p.slug !== post.slug && (p.category === post.category || !post.category))
        .slice(0, 3)
        .map(
          (item) =>
            `<a href="${prefix}/blog/${encodeURIComponent(item.slug)}" class="block p-3 rounded-2xl border border-[#cfd9de] dark:border-[#2f3336]"><h4 class="text-xs font-black">${escapeHtml(item.title)}</h4></a>`
        )
        .join('\n');

      const bodyHtml = `
        <article class="max-w-3xl mx-auto px-4 py-10">
          <div class="mb-6"><a href="${prefix}/blog" class="text-sm font-bold text-[#1d9bf0]">← Back to Blog</a></div>
          ${post.imageUrl ? `<img src="${escapeHtml(post.imageUrl)}" alt="${escapeHtml(post.title)}" loading="eager" fetchpriority="high" class="w-full max-h-[460px] object-cover rounded-3xl mb-8" />` : ''}
          <div class="mb-3"><span class="text-xs font-bold uppercase text-[#1d9bf0]">${escapeHtml(post.category)}</span></div>
          <h1 class="text-3xl sm:text-5xl font-black mb-4">${escapeHtml(post.title)}</h1>
          <div class="flex items-center gap-3 text-xs text-[#536471] mb-8 pb-4 border-b border-[#eff3f4] dark:border-[#2f3336]">
            <span>By DownMyVid Editorial Team</span>
            <span>•</span>
            <span>${new Date(post.publishedAt).toLocaleDateString()}</span>
          </div>
          <div class="prose dark:prose-invert max-w-none text-base text-[#0f1419] dark:text-[#cfd9de] leading-relaxed">
            ${bodyRendered}
          </div>
          <div class="mt-10 p-6 rounded-3xl bg-[#f7f9f9] dark:bg-[#1e2732] border border-[#cfd9de] dark:border-[#2f3336]">
            <h3 class="font-extrabold text-sm mb-1">DownMyVid Editorial Team</h3>
            <p class="text-xs text-[#536471] dark:text-[#8b98a5]">Written and fact-checked by DownMyVid's specialized media analysts and technical architects.</p>
          </div>
          ${relatedHtml ? `<div class="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">${relatedHtml}</div>` : ''}
        </article>
      `;

      const jsonLd = [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.imageUrl || DEFAULT_OG_IMAGE,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          author: {
            '@type': 'Organization',
            name: 'DownMyVid Editorial Team',
            url: BASE_URL,
          },
          publisher: {
            '@type': 'Organization',
            name: 'DownMyVid',
            url: BASE_URL,
            logo: { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE },
          },
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
          ],
        },
      ];

      const html = buildHtmlPage(baseTemplate, {
        title,
        description,
        canonicalUrl,
        lang,
        ogImage: post.imageUrl || DEFAULT_OG_IMAGE,
        ogType: 'article',
        hreflangs: getHreflangs(relativePath),
        jsonLd,
        initialStateScript: `window.__INITIAL_BLOG_POST__=${safeJsonForScript(post)};`,
        bodyHtml,
      });

      saveRouteHtml(localizedPath, html);
    }
  }
  console.log(`✅ Pre-rendered all ${posts.length} published blog articles.`);

  // D. Generate XML Sitemap
  let sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  sitemapXml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

  for (const item of sitemapUrls) {
    sitemapXml += '  <url>\n';
    sitemapXml += `    <loc>${item.loc}</loc>\n`;
    sitemapXml += `    <lastmod>${item.lastmod}</lastmod>\n`;
    sitemapXml += `    <changefreq>${item.changefreq}</changefreq>\n`;
    sitemapXml += `    <priority>${item.priority}</priority>\n`;
    for (const alt of item.alternates) {
      sitemapXml += `    <xhtml:link rel="alternate" hreflang="${alt.code}" href="${alt.href}" />\n`;
    }
    sitemapXml += '  </url>\n';
  }
  sitemapXml += '</urlset>\n';

  fs.writeFileSync(path.resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.resolve(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`🗺️ Generated sitemap.xml with ${sitemapUrls.length} canonical indexable URLs.`);

  // E. Generate lightweight dist/blog-fallback.html (no hardcoded root canonical)
  // Used by Firebase Hosting /blog/** rewrite for newly published Firestore posts between deploys
  let blogFallbackHtml = baseTemplate;
  blogFallbackHtml = blogFallbackHtml.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');
  blogFallbackHtml = blogFallbackHtml.replace(/<meta\s+property="og:url"[^>]*>\s*/gi, '');
  blogFallbackHtml = blogFallbackHtml.replace(/<title>.*?<\/title>/i, () => '<title>DownMyVid Blog | AI, Creator Tools &amp; Tech Updates</title>');
  blogFallbackHtml = blogFallbackHtml.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    () => '<meta name="description" content="Explore tutorials, news, and technical explainers on creator tools, social media video workflows, and AI digital media." />'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    () => '<meta property="og:title" content="DownMyVid Blog | AI, Creator Tools &amp; Tech Updates" />'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    () => '<meta property="og:description" content="Explore tutorials, news, and technical explainers on creator tools, social media video workflows, and AI digital media." />'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    () => '<meta property="og:type" content="article" />'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    () => '<meta name="twitter:title" content="DownMyVid Blog | AI, Creator Tools &amp; Tech Updates" />'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    () => '<meta name="twitter:description" content="Explore tutorials, news, and technical explainers on creator tools, social media video workflows, and AI digital media." />'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<!--\s*Schema\.org WebApplication JSON-LD\s*-->\s*<script\s+type="application\/ld\+json"\s+id="downmyvid-jsonld">[\s\S]*?<\/script>/i,
    () => '<!-- Schema.org BlogPosting JSON-LD populated dynamically -->\n    <script type="application/ld+json" id="downmyvid-jsonld"></script>'
  );
  blogFallbackHtml = blogFallbackHtml.replace(
    /<script\s+type="application\/ld\+json"\s+id="downmyvid-jsonld">[\s\S]*?<\/script>/i,
    () => '<script type="application/ld+json" id="downmyvid-jsonld"></script>'
  );
  fs.writeFileSync(path.resolve(DIST_DIR, 'blog-fallback.html'), blogFallbackHtml, 'utf8');
  console.log('🛟 Generated dist/blog-fallback.html (no hardcoded root canonical).');

  // F. Ensure robots.txt & 404.html are copied to dist
  fs.copyFileSync(path.resolve(PUBLIC_DIR, 'robots.txt'), path.resolve(DIST_DIR, 'robots.txt'));
  fs.copyFileSync(path.resolve(PUBLIC_DIR, '404.html'), path.resolve(DIST_DIR, '404.html'));
  console.log('📄 Copied robots.txt and 404.html to dist/');

  console.log('🎉 SSG Pre-rendering completed successfully!');
}

run().catch((err) => {
  console.error('❌ Pre-rendering failed:', err);
  process.exit(1);
});
