import { Language, ActiveTab } from '../types';
import { PLATFORMS_CONFIG, PlatformSlug } from '../data/platforms';
import { BlogPost } from '../data/blog';

const BASE_URL = 'https://downmyvid.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/assets/viralx_logo.jpg`;

export function getCanonicalUrl(path: string, lang: Language): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (lang === 'en') {
    return clean ? `${BASE_URL}/${clean}` : `${BASE_URL}/`;
  }
  return clean ? `${BASE_URL}/${lang}/${clean}` : `${BASE_URL}/${lang}`;
}

export function updatePageSeo(params: {
  activeTab: ActiveTab;
  lang: Language;
  platformSlug?: PlatformSlug;
  blogPost?: BlogPost | null;
  blogPosts?: BlogPost[];
  blogSlug?: string;
  isNotFound?: boolean;
}) {
  const { activeTab, lang, platformSlug, blogPost, blogPosts, blogSlug, isNotFound } = params;

  // 1. Robots handling
  let robotsTag = document.querySelector('meta[name="robots"]');
  if (!robotsTag) {
    robotsTag = document.createElement('meta');
    robotsTag.setAttribute('name', 'robots');
    document.head.appendChild(robotsTag);
  }

  if (isNotFound || activeTab === 'admin' || activeTab === 'history' || activeTab === 'mp3') {
    robotsTag.setAttribute('content', 'noindex, nofollow');
  } else {
    robotsTag.setAttribute('content', 'index, follow');
  }

  // 2. Determine title, description, and canonical path
  let title = 'DownMyVid — Free Social Media Video Downloader (HD MP4)';
  let description =
    'Download public videos in HD MP4 from TikTok, YouTube, Instagram, X (Twitter), Facebook, and Threads. Free, fast, zero ad redirects, and no sign-up required.';
  let relativePath = '';
  let ogImage = DEFAULT_OG_IMAGE;

  if (isNotFound) {
    title = 'Page Not Found (404) | DownMyVid';
    description = 'The requested page could not be found.';
  } else if (activeTab === 'x' || platformSlug === 'x') {
    const cfg = PLATFORMS_CONFIG.x;
    title = 'X / Twitter Video Downloader (HD MP4) | DownMyVid';
    description = cfg.subtitle[lang] || cfg.subtitle.en;
    relativePath = 'x-video-downloader';
  } else if (activeTab === 'tiktok' || platformSlug === 'tiktok') {
    const cfg = PLATFORMS_CONFIG.tiktok;
    title = 'TikTok Video Downloader Without Watermark (HD MP4) | DownMyVid';
    description = cfg.subtitle[lang] || cfg.subtitle.en;
    relativePath = 'tiktok-video-downloader';
  } else if (activeTab === 'instagram' || platformSlug === 'instagram') {
    const cfg = PLATFORMS_CONFIG.instagram;
    title = 'Instagram Video & Reels Downloader (HD MP4) | DownMyVid';
    description = cfg.subtitle[lang] || cfg.subtitle.en;
    relativePath = 'instagram-video-downloader';
  } else if (activeTab === 'facebook' || platformSlug === 'facebook') {
    const cfg = PLATFORMS_CONFIG.facebook;
    title = 'Facebook Video & Reels Downloader (FB HD MP4) | DownMyVid';
    description = cfg.subtitle[lang] || cfg.subtitle.en;
    relativePath = 'facebook-video-downloader';
  } else if (activeTab === 'youtube' || platformSlug === 'youtube') {
    const cfg = PLATFORMS_CONFIG.youtube;
    title = 'YouTube Video & Shorts Downloader (1080p MP4) | DownMyVid';
    description = cfg.subtitle[lang] || cfg.subtitle.en;
    relativePath = 'youtube-video-downloader';
  } else if (activeTab === 'threads' || platformSlug === 'threads') {
    const cfg = PLATFORMS_CONFIG.threads;
    title = 'Threads Video Downloader (HD MP4) | DownMyVid';
    description = cfg.subtitle[lang] || cfg.subtitle.en;
    relativePath = 'threads-video-downloader';
  } else if (activeTab === 'guides') {
    title = 'How to Download Social Media Videos on iPhone, Android & PC | DownMyVid';
    description =
      'Step-by-step guides to save public videos from TikTok, YouTube, Instagram, X, Facebook, and Threads directly on iOS, Android, and PC.';
    relativePath = 'guides';
  } else if (activeTab === 'blog') {
    if (blogPost) {
      title = `${blogPost.title} | DownMyVid`;
      description = blogPost.excerpt;
      relativePath = `blog/${encodeURIComponent(blogPost.slug)}`;
      if (blogPost.imageUrl) ogImage = blogPost.imageUrl;
    } else {
      title = 'DownMyVid Blog | AI, Creator Tools & Tech Updates';
      description = 'Explore the latest articles, tutorials, and analysis on video creators, social platforms, and digital media trends.';
      relativePath = 'blog';
    }
  } else if (activeTab === 'terms') {
    const map: Record<Language, { title: string; desc: string }> = {
      en: {
        title: 'Terms of Service | DownMyVid',
        desc: 'Terms and conditions for using DownMyVid free social media downloader utilities.',
      },
      fr: {
        title: 'Conditions d’Utilisation | DownMyVid',
        desc: 'Conditions d’utilisation des outils gratuits de téléchargement de vidéos DownMyVid.',
      },
      es: {
        title: 'Términos de Servicio | DownMyVid',
        desc: 'Términos y condiciones para el uso de las herramientas gratuitas de DownMyVid.',
      },
      ar: {
        title: 'شروط الخدمة | DownMyVid',
        desc: 'شروط وأحكام استخدام أدوات التنزيل المجانية من DownMyVid.',
      },
    };
    title = map[lang].title;
    description = map[lang].desc;
    relativePath = 'terms';
  } else if (activeTab === 'privacy') {
    const map: Record<Language, { title: string; desc: string }> = {
      en: {
        title: 'Privacy Policy | DownMyVid',
        desc: 'DownMyVid privacy policy: 100% client-side privacy, zero user tracking, Google AdSense cookie disclosures, and zero media logging.',
      },
      fr: {
        title: 'Politique de Confidentialité | DownMyVid',
        desc: 'Politique de confidentialité DownMyVid : respect de la vie privée, aucun stockage média et transparence publicitaire.',
      },
      es: {
        title: 'Política de Privacidad | DownMyVid',
        desc: 'Política de privacidad de DownMyVid: cero rastreo personal, almacenamiento local y transparencia sobre cookies publicitarias.',
      },
      ar: {
        title: 'سياسة الخصوصية | DownMyVid',
        desc: 'سياسة الخصوصية في DownMyVid: حماية الخصوصية وعدم تخزين الملفات وتوضيح ملفات تعريف الارتباط للإعلانات.',
      },
    };
    title = map[lang].title;
    description = map[lang].desc;
    relativePath = 'privacy';
  } else if (activeTab === 'about') {
    const map: Record<Language, { title: string; desc: string }> = {
      en: {
        title: 'About DownMyVid | Privacy-First Social Video Utility & Editorial Team',
        desc: 'Learn what DownMyVid does, our editorial standards, independent status, and direct transparency links.',
      },
      fr: {
        title: 'À propos de DownMyVid | Utilitaire vidéo & équipe éditoriale',
        desc: 'Découvrez la mission de DownMyVid, nos standards éditoriaux, notre indépendance et nos pages légales.',
      },
      es: {
        title: 'Sobre DownMyVid | Utilidad de video y equipo editorial',
        desc: 'Conoce qué hace DownMyVid, nuestros estándares editoriales, independencia y enlaces de transparencia.',
      },
      ar: {
        title: 'حول DownMyVid | أداة تحميل الفيديو ومعاييرنا التحريرية',
        desc: 'تعرّف على رسالة DownMyVid ومعايير النشر التحريرية واستقلالية الخدمة وروابط الشفافية.',
      },
    };
    title = map[lang].title;
    description = map[lang].desc;
    relativePath = 'about';
  } else if (activeTab === 'contact') {
    const map: Record<Language, { title: string; desc: string }> = {
      en: {
        title: 'Contact DownMyVid | Support, Privacy & DMCA Inquiries',
        desc: 'Reach DownMyVid Support (support@downmyvid.com) or Privacy & DMCA Compliance (privacy@downmyvid.com). Response within 24–48 business hours.',
      },
      fr: {
        title: 'Contacter DownMyVid | Support, Confidentialité & DMCA',
        desc: 'Contactez le support DownMyVid (support@downmyvid.com) ou le service confidentialité/DMCA (privacy@downmyvid.com).',
      },
      es: {
        title: 'Contactar a DownMyVid | Soporte, Privacidad y DMCA',
        desc: 'Escríbenos a support@downmyvid.com o privacy@downmyvid.com para soporte, privacidad o avisos DMCA.',
      },
      ar: {
        title: 'اتصل بفريق DownMyVid | الدعم العام والخصوصية و DMCA',
        desc: 'تواصل معنا عبر support@downmyvid.com أو privacy@downmyvid.com لاستفسارات الدعم والخصوصية وحقوق النشر.',
      },
    };
    title = map[lang].title;
    description = map[lang].desc;
    relativePath = 'contact';
  } else if (activeTab === 'disclaimer') {
    const map: Record<Language, { title: string; desc: string }> = {
      en: {
        title: 'Disclaimer & DMCA Copyright Policy | DownMyVid',
        desc: 'No media hosting policy, permitted personal use, non-affiliation statement, and DMCA takedown instructions for copyright holders.',
      },
      fr: {
        title: 'Avertissement & Politique DMCA | DownMyVid',
        desc: 'Aucun hébergement média, usage personnel autorisé, indépendance des plateformes et procédure de retrait DMCA.',
      },
      es: {
        title: 'Descargo de Responsabilidad y Política DMCA | DownMyVid',
        desc: 'Sin alojamiento multimedia, responsabilidad de uso permitido, no afiliación y contacto DMCA para titulares de derechos.',
      },
      ar: {
        title: 'إخلاء المسؤولية وسياسة حقوق النشر (DMCA) | DownMyVid',
        desc: 'سياسة عدم استضافة الوسائط، الاستخدام المسموح به، عدم التبعية لأي منصة، وإرشادات الإبلاغ DMCA.',
      },
    };
    title = map[lang].title;
    description = map[lang].desc;
    relativePath = 'disclaimer';
  } else if (activeTab === 'history') {
    title = 'Saved Downloads | DownMyVid';
    description = 'View your recent local downloads and saved videos.';
    relativePath = 'history';
  } else if (activeTab === 'admin') {
    title = 'Admin Dashboard | DownMyVid';
    description = 'DownMyVid management dashboard.';
    relativePath = 'admin';
  }

  document.title = title;

  // Description
  let descTag = document.querySelector('meta[name="description"]');
  if (!descTag) {
    descTag = document.createElement('meta');
    descTag.setAttribute('name', 'description');
    document.head.appendChild(descTag);
  }
  descTag.setAttribute('content', description);

  // Canonical & Open Graph
  const canonicalUrl = getCanonicalUrl(relativePath, lang);
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (isNotFound) {
    // Missing/404 pages must never point canonical to the homepage
    if (canonicalLink) canonicalLink.remove();
  } else {
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }

  // Open Graph
  const setMeta = (property: string, content: string) => {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', property);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('og:title', title);
  setMeta('og:description', description);
  if (isNotFound) {
    document.querySelector('meta[property="og:url"]')?.remove();
  } else {
    setMeta('og:url', canonicalUrl);
  }
  setMeta('og:image', ogImage);
  setMeta('og:type', blogPost ? 'article' : 'website');
  setMeta('og:site_name', 'DownMyVid');

  // Twitter Card
  const setTwitter = (name: string, content: string) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setTwitter('twitter:card', 'summary_large_image');
  setTwitter('twitter:title', title);
  setTwitter('twitter:description', description);
  setTwitter('twitter:image', ogImage);

  // Bidirectional hreflang links (omit on 404/noindex pages)
  if (isNotFound) {
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  } else {
    const languages: { lang: Language; code: string }[] = [
      { lang: 'en', code: 'en' },
      { lang: 'fr', code: 'fr' },
      { lang: 'es', code: 'es' },
      { lang: 'ar', code: 'ar' },
    ];

    languages.forEach(({ lang: l, code }) => {
      const href = getCanonicalUrl(relativePath, l);
      let link = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', code);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    });

    // x-default hreflang pointing to English canonical
    const defaultHref = getCanonicalUrl(relativePath, 'en');
    let xDefaultLink = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
    if (!xDefaultLink) {
      xDefaultLink = document.createElement('link');
      xDefaultLink.setAttribute('rel', 'alternate');
      xDefaultLink.setAttribute('hreflang', 'x-default');
      document.head.appendChild(xDefaultLink);
    }
    xDefaultLink.setAttribute('href', defaultHref);
  }

  // JSON-LD Structured Data
  let jsonLdScript = document.getElementById('downmyvid-jsonld') as HTMLScriptElement | null;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'downmyvid-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }

  const schemas: any[] = [];

  if (blogPost) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blogPost.title,
      description: blogPost.excerpt,
      image: blogPost.imageUrl || ogImage,
      datePublished: blogPost.publishedAt,
      dateModified: blogPost.updatedAt || blogPost.publishedAt,
      author: {
        '@type': 'Organization',
        name: 'DownMyVid Editorial Team',
        url: BASE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'DownMyVid',
        url: BASE_URL,
        logo: {
          '@type': 'ImageObject',
          url: DEFAULT_OG_IMAGE,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: blogPost.title, item: canonicalUrl },
      ],
    });
  } else if (activeTab === 'blog' && !blogSlug && !isNotFound) {
    const blogPostsSchemaList = (blogPosts || []).slice(0, 20).map((item) => ({
      '@type': 'BlogPosting',
      headline: item.title,
      description: item.excerpt,
      image: item.imageUrl || DEFAULT_OG_IMAGE,
      url: getCanonicalUrl(`blog/${encodeURIComponent(item.slug)}`, lang),
      datePublished: item.publishedAt,
      dateModified: item.updatedAt || item.publishedAt,
      author: {
        '@type': 'Organization',
        name: 'DownMyVid Editorial Team',
        url: BASE_URL,
      },
    }));

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: title,
      description,
      url: canonicalUrl,
      publisher: {
        '@type': 'Organization',
        name: 'DownMyVid',
        url: BASE_URL,
        logo: {
          '@type': 'ImageObject',
          url: DEFAULT_OG_IMAGE,
        },
      },
      ...(blogPostsSchemaList.length > 0 ? { blogPost: blogPostsSchemaList } : {}),
    });

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: canonicalUrl },
      ],
    });
  } else if (
    activeTab === 'guides' ||
    activeTab === 'privacy' ||
    activeTab === 'terms' ||
    activeTab === 'about' ||
    activeTab === 'contact' ||
    activeTab === 'disclaimer'
  ) {
    const pageNameMap: Record<'guides' | 'privacy' | 'terms' | 'about' | 'contact' | 'disclaimer', string> = {
      guides: 'Guides',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      about: 'About DownMyVid',
      contact: 'Contact DownMyVid',
      disclaimer: 'Disclaimer & DMCA Copyright Policy',
    };
    const pageName = pageNameMap[activeTab];
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url: canonicalUrl,
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: pageName, item: canonicalUrl },
      ],
    });
  } else if (activeTab === 'home' || platformSlug || activeTab in PLATFORMS_CONFIG) {
    const isPlatform = platformSlug || (activeTab in PLATFORMS_CONFIG ? (activeTab as PlatformSlug) : null);

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: isPlatform ? `${PLATFORMS_CONFIG[isPlatform].name} Downloader — DownMyVid` : 'DownMyVid',
      url: canonicalUrl,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Windows, macOS, Linux, iOS, Android',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description,
    });

    if (isPlatform) {
      const cfg = PLATFORMS_CONFIG[isPlatform];
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: `${cfg.name} Downloader`, item: canonicalUrl },
        ],
      });

      if (cfg.faqs && cfg.faqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: cfg.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question[lang] || f.question.en,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer[lang] || f.answer.en,
            },
          })),
        });
      }
    }
  }

  if (schemas.length > 0) {
    jsonLdScript.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
  } else {
    jsonLdScript.textContent = '';
  }
}
