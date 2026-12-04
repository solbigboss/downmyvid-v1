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
    path: 'privacy',
    title: {
      en: 'Privacy Policy | DownMyVid',
      fr: 'Politique de Confidentialité | DownMyVid',
      es: 'Política de Privacidad | DownMyVid',
      ar: 'سياسة الخصوصية | DownMyVid',
    },
    desc: {
      en: 'DownMyVid privacy policy: 100% client-side privacy, zero user tracking, and zero media logging. Contact: privacy@downmyvid.com',
      fr: 'Politique de confidentialité DownMyVid : respect absolu de la vie privée, aucun journal conservé.',
      es: 'Política de privacidad de DownMyVid: cero rastreo, privacidad total y sin registro de medios.',
      ar: 'سياسة الخصوصية في DownMyVid: حماية كاملة للخصوصية بدون تتبع أو تسجيل لبيانات المستخدمين.',
    },
    h1: {
      en: 'Privacy Policy',
      fr: 'Politique de Confidentialité',
      es: 'Política de Privacidad',
      ar: 'سياسة الخصوصية',
    },
  },
  {
    path: 'terms',
    title: {
      en: 'Terms of Service | DownMyVid',
      fr: 'Conditions d\'Utilisation | DownMyVid',
      es: 'Términos de Servicio | DownMyVid',
      ar: 'شروط الخدمة | DownMyVid',
    },
    desc: {
      en: 'Terms and conditions for using DownMyVid free social media downloader utilities. Contact: privacy@downmyvid.com',
      fr: 'Conditions d\'utilisation du service de téléchargement gratuit DownMyVid.',
      es: 'Términos y condiciones para el uso de las herramientas gratuitas de DownMyVid.',
      ar: 'شروط وأحكام استخدام أدوات التنزيل المجانية من DownMyVid.',
    },
    h1: {
      en: 'Terms of Service',
      fr: 'Conditions d\'Utilisation',
      es: 'Términos de Servicio',
      ar: 'شروط الخدمة',
    },
  },
];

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

  // A. Pre-render Static Pages (Home, Guides, Blog, Privacy, Terms)
  for (const route of STATIC_ROUTES) {
    const isHome = route.path === '';
    const isBlogIndex = route.path === 'blog';
    const canonical = isHome ? `${BASE_URL}/` : `${BASE_URL}/${route.path}`;
    registerSitemapUrl(canonical, route.path, isHome ? '1.0' : '0.8', isHome ? 'daily' : 'weekly');

    for (const lang of LANGS) {
      const localizedPath = lang === 'en' ? route.path : route.path ? `${lang}/${route.path}` : lang;
      const canonicalUrl = lang === 'en' ? (route.path ? `${BASE_URL}/${route.path}` : `${BASE_URL}/`) : route.path ? `${BASE_URL}/${lang}/${route.path}` : `${BASE_URL}/${lang}`;

      const title = route.title[lang] || route.title.en;
      const description = route.desc[lang] || route.desc.en;
      const h1Text = route.h1[lang] || route.h1.en;

      let mainContentHtml = `
          <main class="flex-1 py-12 px-4 max-w-4xl mx-auto text-center">
            <h1 class="text-3xl sm:text-5xl font-black mb-4">${escapeHtml(h1Text)}</h1>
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

      const bodyHtml = `
        <div class="min-h-screen flex flex-col bg-[#f7f9f9] dark:bg-black text-[#0f1419] dark:text-white">
          <header class="py-4 border-b border-[#cfd9de] dark:border-[#2f3336] bg-white/95 dark:bg-black/95">
            <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
              <a href="${lang === 'en' ? '/' : `/${lang}`}" class="flex items-center gap-2 font-black text-xl">
                DownMy<span class="text-[#1d9bf0]">Vid</span>
              </a>
              <nav class="flex items-center gap-4 text-sm font-bold">
                <a href="${lang === 'en' ? '/guides' : `/${lang}/guides`}" class="hover:text-[#1d9bf0]">Guides</a>
                <a href="${lang === 'en' ? '/blog' : `/${lang}/blog`}" class="hover:text-[#1d9bf0]">Blog</a>
              </nav>
            </div>
          </header>
          ${mainContentHtml}
          <footer class="py-8 border-t border-[#cfd9de] dark:border-[#2f3336] text-center text-xs text-[#536471]">
            <p>© ${new Date().getFullYear()} DownMyVid. All rights reserved.</p>
          </footer>
        </div>
      `;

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

      const bodyHtml = `
        <div class="min-h-screen flex flex-col bg-[#f7f9f9] dark:bg-black text-[#0f1419] dark:text-white">
          <header class="py-4 border-b border-[#cfd9de] dark:border-[#2f3336] bg-white/95 dark:bg-black/95">
            <div class="max-w-6xl mx-auto px-4 flex items-center justify-between">
              <a href="${lang === 'en' ? '/' : `/${lang}`}" class="flex items-center gap-2 font-black text-xl">
                DownMy<span class="text-[#1d9bf0]">Vid</span>
              </a>
              <nav class="flex items-center gap-4 text-sm font-bold">
                <a href="${lang === 'en' ? '/guides' : `/${lang}/guides`}" class="hover:text-[#1d9bf0]">Guides</a>
                <a href="${lang === 'en' ? '/blog' : `/${lang}/blog`}" class="hover:text-[#1d9bf0]">Blog</a>
              </nav>
            </div>
          </header>
          <main class="flex-1 py-12 px-4 max-w-4xl mx-auto text-center">
            <h1 class="text-3xl sm:text-5xl font-black mb-4">${escapeHtml(title)}</h1>
            <p class="text-[#536471] dark:text-[#8b98a5] text-base mb-8 max-w-2xl mx-auto">${escapeHtml(description)}</p>
          </main>
          <footer class="py-8 border-t border-[#cfd9de] dark:border-[#2f3336] text-center text-xs text-[#536471]">
            <p>© ${new Date().getFullYear()} DownMyVid. All rights reserved.</p>
          </footer>
        </div>
      `;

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
