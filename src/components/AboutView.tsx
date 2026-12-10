import React from 'react';
import {
  ArrowLeft,
  Info,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Link2,
  ExternalLink,
} from 'lucide-react';
import { ActiveTab, Language } from '../types';
import { getLocalizedPath } from './Navbar';

interface AboutViewProps {
  currentLang: Language;
  onBackToHome: () => void;
  onNavigateTab?: (tab: ActiveTab) => void;
}

interface AboutCopy {
  back: string;
  title: string;
  subtitle: string;
  s1Title: string;
  s1Body: string;
  s1Badge1Title: string;
  s1Badge1Desc: string;
  s1Badge2Title: string;
  s1Badge2Desc: string;
  s1Badge3Title: string;
  s1Badge3Desc: string;
  s2Title: string;
  s2BodyBefore: string;
  s2BlogLabel: string;
  s2BodyAfter: string;
  s3Title: string;
  s3Body: string;
  s4Title: string;
  s4Body: string;
  linkContact: string;
  linkDisclaimer: string;
  linkPrivacy: string;
  linkTerms: string;
}

const ABOUT_COPY: Record<Language, AboutCopy> = {
  en: {
    back: 'Back to DownMyVid',
    title: 'About DownMyVid',
    subtitle: 'A fast, free, privacy-first web utility built for creators and everyday users.',
    s1Title: 'What DownMyVid Does',
    s1Body:
      'DownMyVid is a fast, free, privacy-first web utility for saving publicly accessible social media videos and audio clips for personal offline viewing and creator reference—with zero sign-up, zero software installation, and zero deceptive ad redirects.',
    s1Badge1Title: 'Privacy-First',
    s1Badge1Desc: 'No accounts, no user profiling, and local-only history controls.',
    s1Badge2Title: 'Multi-Platform',
    s1Badge2Desc: 'Supports public links from X, TikTok, Instagram, Facebook, Threads, and YouTube.',
    s1Badge3Title: 'Clean Experience',
    s1Badge3Desc: 'Zero pop-under traps, zero deceptive redirects, and fast direct delivery.',
    s2Title: 'Our Editorial Standards',
    s2BodyBefore: 'Beyond our downloader utility, the ',
    s2BlogLabel: 'DownMyVid Blog',
    s2BodyAfter:
      ' publishes human-reviewed guides, creator-tool breakdowns, platform policy updates, and social-platform workflow tutorials written and verified by the DownMyVid Editorial Team.',
    s3Title: 'Independent Utility',
    s3Body:
      'DownMyVid is an independent web utility and is not affiliated with, endorsed by, sponsored by, or connected to X Corp, ByteDance (TikTok), Google (YouTube), or Meta (Instagram, Facebook, Threads). All platform trademarks remain the property of their respective owners.',
    s4Title: 'Contact & Transparency Links',
    s4Body:
      'Explore our policies, copyright guidelines, and direct support channels below:',
    linkContact: 'Contact Us',
    linkDisclaimer: 'Disclaimer & DMCA',
    linkPrivacy: 'Privacy Policy',
    linkTerms: 'Terms of Service',
  },
  fr: {
    back: 'Retour à DownMyVid',
    title: 'À propos de DownMyVid',
    subtitle: 'Un utilitaire web rapide, gratuit et respectueux de la vie privée pour les créateurs.',
    s1Title: 'Ce que fait DownMyVid',
    s1Body:
      'DownMyVid est un utilitaire web gratuit, rapide et axé sur la confidentialité permettant d’enregistrer des vidéos sociales accessibles publiquement pour un visionnage personnel hors ligne et comme référence pour les créateurs — sans inscription et sans redirections publicitaires trompeuses.',
    s1Badge1Title: 'Confidentialité d’abord',
    s1Badge1Desc: 'Aucun compte requis, aucun profilage et historique stocké uniquement en local.',
    s1Badge2Title: 'Multi-plateformes',
    s1Badge2Desc: 'Compatible avec les liens publics de X, TikTok, Instagram, Facebook, Threads et YouTube.',
    s1Badge3Title: 'Expérience claire',
    s1Badge3Desc: 'Zéro pop-up trompeur, zéro redirection abusive et extraction directe rapide.',
    s2Title: 'Nos standards éditoriaux',
    s2BodyBefore: 'En complément de notre outil de téléchargement, le ',
    s2BlogLabel: 'Blog DownMyVid',
    s2BodyAfter:
      ' publie des guides vérifiés par des humains, des analyses d’outils pour créateurs et des tutoriels pratiques rédigés et relus par la rédaction de DownMyVid (DownMyVid Editorial Team).',
    s3Title: 'Utilitaire indépendant',
    s3Body:
      'DownMyVid est un outil indépendant qui n’est ni affilié, ni sponsorisé, ni approuvé par X Corp, ByteDance, Google ou Meta. Toutes les marques citées appartiennent à leurs propriétaires respectifs.',
    s4Title: 'Liens de contact et de transparence',
    s4Body:
      'Consultez nos engagements légaux, notre politique DMCA et nos canaux d’assistance ci-dessous :',
    linkContact: 'Nous contacter',
    linkDisclaimer: 'Avertissement & DMCA',
    linkPrivacy: 'Politique de confidentialité',
    linkTerms: 'Conditions d’utilisation',
  },
  es: {
    back: 'Volver a DownMyVid',
    title: 'Sobre DownMyVid',
    subtitle: 'Una utilidad web rápida, gratuita y enfocada en la privacidad.',
    s1Title: 'Qué hace DownMyVid',
    s1Body:
      'DownMyVid es una utilidad web rápida, gratuita y centrada en la privacidad para guardar videos públicos de redes sociales para su visualización personal sin conexión y referencia para creadores, sin registro y sin redirecciones publicitarias engañosas.',
    s1Badge1Title: 'Privacidad primero',
    s1Badge1Desc: 'Sin cuentas, sin seguimiento personal y con historial guardado solo localmente.',
    s1Badge2Title: 'Multiplataforma',
    s1Badge2Desc: 'Compatible con enlaces públicos de X, TikTok, Instagram, Facebook, Threads y YouTube.',
    s1Badge3Title: 'Uso limpio',
    s1Badge3Desc: 'Cero ventanas emergentes engañosas y descarga directa en alta definición.',
    s2Title: 'Nuestros estándares editoriales',
    s2BodyBefore: 'Además de la herramienta de descarga, el ',
    s2BlogLabel: 'Blog de DownMyVid',
    s2BodyAfter:
      ' publica guías revisadas por personas, análisis de herramientas para creadores y tutoriales de flujo de trabajo en redes sociales redactados por el Equipo Editorial de DownMyVid.',
    s3Title: 'Utilidad independiente',
    s3Body:
      'DownMyVid es una herramienta independiente que no está afiliada, respaldada ni patrocinada por X Corp, ByteDance, Google ni Meta. Todas las marcas comerciales pertenecen a sus respectivos propietarios.',
    s4Title: 'Enlaces de contacto y transparencia',
    s4Body:
      'Consulta nuestras políticas, normas de derechos de autor y canales de contacto directo:',
    linkContact: 'Contáctanos',
    linkDisclaimer: 'Descargo y DMCA',
    linkPrivacy: 'Política de privacidad',
    linkTerms: 'Términos de servicio',
  },
  ar: {
    back: 'الرجوع إلى الصفحة الرئيسية',
    title: 'حول DownMyVid',
    subtitle: 'أداة ويب مجانية وسريعة تضع خصوصيتك أولاً لحفظ المقاطع العامة بسهولة.',
    s1Title: 'ما الذي يقدمه DownMyVid',
    s1Body:
      'يُعد DownMyVid أداة ويب مجانية وسريعة تركز على الخصوصية لحفظ مقاطع الفيديو المتاحة للجمهور من منصات التواصل الاجتماعي للمشاهدة الشخصية دون اتصال وللاستخدام المرجعي لصناع المحتوى — بدون تسجيل حساب وبدون أي تحويلات إعلانية مضللة.',
    s1Badge1Title: 'الخصوصية أولاً',
    s1Badge1Desc: 'بدون حسابات، بدون تتبع سلوكي، ومع سجل تنزيلات محفوظ محلياً على جهازك فقط.',
    s1Badge2Title: 'دعم متعدد المنصات',
    s1Badge2Desc: 'يدعم الروابط العامة من إكس (تويتر)، تيك توك، إنستغرام، فيسبوك، ثريدز ويوتيوب.',
    s1Badge3Title: 'تجربة نظيفة وسريعة',
    s1Badge3Desc: 'خالٍ تماماً من النوافذ المنبثقة المزعجة أو الروابط الوهمية.',
    s2Title: 'معاييرنا التحريرية',
    s2BodyBefore: 'إلى جانب أداة التنزيل، تنشر ',
    s2BlogLabel: 'مدونة DownMyVid',
    s2BodyAfter:
      ' أدلة مراجعة بشرياً، وشروحات لأدوات صناع المحتوى، ودروساً عملية لمنصات التواصل الاجتماعي يكتبها ويدققها فريق التحرير في DownMyVid.',
    s3Title: 'أداة مستقلة',
    s3Body:
      'DownMyVid هي أداة تقنية مستقلة غير تابعة ولا مدعومة ولا مرتبطة بشركات X Corp أو ByteDance أو Google أو Meta. تبقى جميع العلامات التجارية ملكاً لأصحابها المعنيين.',
    s4Title: 'روابط التواصل والشفافية',
    s4Body:
      'اطّلع على سياساتنا، وإرشادات حقوق النشر، وقنوات التواصل المباشرة أدناه:',
    linkContact: 'اتصل بنا',
    linkDisclaimer: 'إخلاء المسؤولية و DMCA',
    linkPrivacy: 'سياسة الخصوصية',
    linkTerms: 'شروط الخدمة',
  },
};

export const AboutView: React.FC<AboutViewProps> = ({
  currentLang,
  onBackToHome,
  onNavigateTab,
}) => {
  const isRtl = currentLang === 'ar';
  const copy = ABOUT_COPY[currentLang];

  const handleTabLink = (e: React.MouseEvent, tab: ActiveTab) => {
    if (!onNavigateTab) return;
    e.preventDefault();
    onNavigateTab(tab);
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className={`max-w-4xl mx-auto py-10 px-4 sm:px-6 ${isRtl ? 'rtl' : 'ltr'}`}>
      {/* Back to Home Button */}
      <div className="mb-8">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1d9bf0] hover:text-[#1a8cd8] dark:text-[#1d9bf0] dark:hover:text-[#78c5f8] transition-colors cursor-pointer"
        >
          <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          {copy.back}
        </button>
      </div>

      {/* Main Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="w-14 h-14 rounded-2xl bg-[#e8f5fe] dark:bg-[#1d9bf0]/15 text-[#1d9bf0] flex items-center justify-center mx-auto mb-4 shadow-sm">
          <Info className="w-7 h-7" />
        </div>
        <h1 className={`text-3xl sm:text-4xl ${isRtl ? 'font-extrabold' : 'font-black'} text-[#0f1419] dark:text-white tracking-tight mb-3`}>
          {copy.title}
        </h1>
        <p className="text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
          {copy.subtitle}
        </p>
      </div>

      {/* Content Document Card */}
      <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-10 shadow-xs space-y-8 text-sm sm:text-base text-[#536471] dark:text-[#8b98a5] leading-relaxed transition-colors">
        {/* 1. What DownMyVid Does */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s1Title}
            </h2>
          </div>
          <p>{copy.s1Body}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="bg-[#f7f9f9] dark:bg-[#192734] p-4 rounded-2xl border border-[#eff3f4] dark:border-[#22303c]">
              <strong className="block text-xs sm:text-sm text-[#0f1419] dark:text-white mb-1">
                {copy.s1Badge1Title}
              </strong>
              <span className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {copy.s1Badge1Desc}
              </span>
            </div>
            <div className="bg-[#f7f9f9] dark:bg-[#192734] p-4 rounded-2xl border border-[#eff3f4] dark:border-[#22303c]">
              <strong className="block text-xs sm:text-sm text-[#0f1419] dark:text-white mb-1">
                {copy.s1Badge2Title}
              </strong>
              <span className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {copy.s1Badge2Desc}
              </span>
            </div>
            <div className="bg-[#f7f9f9] dark:bg-[#192734] p-4 rounded-2xl border border-[#eff3f4] dark:border-[#22303c]">
              <strong className="block text-xs sm:text-sm text-[#0f1419] dark:text-white mb-1">
                {copy.s1Badge3Title}
              </strong>
              <span className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {copy.s1Badge3Desc}
              </span>
            </div>
          </div>
        </section>

        {/* 2. Our Editorial Standards */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s2Title}
            </h2>
          </div>
          <p>
            {copy.s2BodyBefore}
            <a
              href={getLocalizedPath('blog', currentLang)}
              onClick={(e) => handleTabLink(e, 'blog')}
              className="text-[#1d9bf0] font-bold hover:underline inline-flex items-center gap-1"
            >
              <span>{copy.s2BlogLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {copy.s2BodyAfter}
          </p>
        </section>

        {/* 3. Independent Utility */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s3Title}
            </h2>
          </div>
          <p>{copy.s3Body}</p>
        </section>

        {/* 4. Contact & Transparency Links */}
        <section className="space-y-4 pt-4 border-t border-[#eff3f4] dark:border-[#2f3336]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <Link2 className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s4Title}
            </h2>
          </div>
          <p>{copy.s4Body}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={getLocalizedPath('contact', currentLang)}
              onClick={(e) => handleTabLink(e, 'contact')}
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm font-bold text-[#0f1419] dark:text-white hover:border-[#1d9bf0] hover:text-[#1d9bf0] transition-colors"
            >
              <span>{copy.linkContact}</span>
              <span className="text-xs font-medium text-[#536471] dark:text-[#8b98a5]" dir="ltr">
                {getLocalizedPath('contact', currentLang)}
              </span>
            </a>
            <a
              href={getLocalizedPath('disclaimer', currentLang)}
              onClick={(e) => handleTabLink(e, 'disclaimer')}
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm font-bold text-[#0f1419] dark:text-white hover:border-[#1d9bf0] hover:text-[#1d9bf0] transition-colors"
            >
              <span>{copy.linkDisclaimer}</span>
              <span className="text-xs font-medium text-[#536471] dark:text-[#8b98a5]" dir="ltr">
                {getLocalizedPath('disclaimer', currentLang)}
              </span>
            </a>
            <a
              href={getLocalizedPath('privacy', currentLang)}
              onClick={(e) => handleTabLink(e, 'privacy')}
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm font-bold text-[#0f1419] dark:text-white hover:border-[#1d9bf0] hover:text-[#1d9bf0] transition-colors"
            >
              <span>{copy.linkPrivacy}</span>
              <span className="text-xs font-medium text-[#536471] dark:text-[#8b98a5]" dir="ltr">
                {getLocalizedPath('privacy', currentLang)}
              </span>
            </a>
            <a
              href={getLocalizedPath('terms', currentLang)}
              onClick={(e) => handleTabLink(e, 'terms')}
              className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm font-bold text-[#0f1419] dark:text-white hover:border-[#1d9bf0] hover:text-[#1d9bf0] transition-colors"
            >
              <span>{copy.linkTerms}</span>
              <span className="text-xs font-medium text-[#536471] dark:text-[#8b98a5]" dir="ltr">
                {getLocalizedPath('terms', currentLang)}
              </span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
