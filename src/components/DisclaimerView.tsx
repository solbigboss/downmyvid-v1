import React from 'react';
import { ArrowLeft, ShieldAlert, ServerOff, Scale, AlertTriangle, Mail } from 'lucide-react';
import { ActiveTab, Language } from '../types';
import { getLocalizedPath } from './Navbar';

interface DisclaimerViewProps {
  currentLang: Language;
  onBackToHome: () => void;
  onNavigateTab?: (tab: ActiveTab) => void;
}

interface DisclaimerCopy {
  back: string;
  title: string;
  updated: string;
  s1Title: string;
  s1Body: string;
  s2Title: string;
  s2Body: string;
  s3Title: string;
  s3Body: string;
  s4Title: string;
  s4Body: string;
  s4Note: string;
  contactPageLink: string;
}

const DISCLAIMER_COPY: Record<Language, DisclaimerCopy> = {
  en: {
    back: 'Back to DownMyVid',
    title: 'Disclaimer & DMCA Copyright Policy',
    updated: 'Last Updated: December 2026',
    s1Title: 'No Media Hosting',
    s1Body:
      'DownMyVid does not host, store, archive, or cache copyrighted video or audio files on its servers. All downloads are retrieved directly from publicly accessible third-party URLs requested by the user in real time.',
    s2Title: 'Permitted Use & User Responsibility',
    s2Body:
      'Users are solely responsible for ensuring they have the legal right or explicit permission to download and use any content (such as their own original uploads, Creative Commons or public-domain media, or authorized personal offline viewing) and must comply with all applicable copyright laws and third-party platform terms of service.',
    s3Title: 'Non-Affiliation',
    s3Body:
      'DownMyVid is an independent utility and is not endorsed by, sponsored by, or affiliated with X (Twitter), TikTok (ByteDance), YouTube (Google), Instagram, Facebook, or Threads (Meta). All trademarks and service marks belong exclusively to their respective owners.',
    s4Title: 'DMCA Takedown & Rights-Holder Contact',
    s4Body:
      'DownMyVid respects intellectual property rights. If you are a copyright owner or authorized agent requesting URL or domain-level exclusion, please email our designated compliance team with the specific URLs and ownership details for prompt review:',
    s4Note:
      'Please include the exact source URLs, proof of ownership or authorization, and your contact details. Legitimate notices are reviewed within 24–48 business hours.',
    contactPageLink: 'Or use our Contact page',
  },
  fr: {
    back: 'Retour à DownMyVid',
    title: 'Avertissement & Politique DMCA',
    updated: 'Dernière mise à jour : décembre 2026',
    s1Title: 'Aucun hébergement de médias',
    s1Body:
      'DownMyVid n’héberge, ne stocke et ne met en cache aucun fichier vidéo ou audio protégé sur ses serveurs. Tous les téléchargements sont extraits directement depuis les URL publiques tierces demandées par l’utilisateur.',
    s2Title: 'Utilisation autorisée et responsabilité',
    s2Body:
      'L’utilisateur est seul responsable de s’assurer qu’il dispose des droits ou de l’autorisation nécessaires pour télécharger et utiliser un contenu (ses propres créations, médias sous licence Creative Commons / domaine public, ou copie privée autorisée) et doit respecter les lois sur le droit d’auteur ainsi que les conditions des plateformes sources.',
    s3Title: 'Absence d’affiliation',
    s3Body:
      'DownMyVid est un outil indépendant et n’est ni approuvé ni affilié à X (Twitter), TikTok (ByteDance), YouTube (Google), Instagram, Facebook ou Threads (Meta). Toutes les marques appartiennent à leurs propriétaires respectifs.',
    s4Title: 'Procédure DMCA & Contact ayants droit',
    s4Body:
      'DownMyVid respecte la propriété intellectuelle. Si vous êtes titulaire de droits d’auteur ou représentant autorisé et souhaitez signaler un contenu ou demander le blocage d’une URL, écrivez à notre adresse dédiée :',
    s4Note:
      'Veuillez joindre les URL exactes concernées, un justificatif de propriété ou de mandat ainsi que vos coordonnées. Les demandes légitimes sont traitées sous 24 à 48 heures ouvrées.',
    contactPageLink: 'Ou via la page Contact',
  },
  es: {
    back: 'Volver a DownMyVid',
    title: 'Descargo de Responsabilidad y Política DMCA',
    updated: 'Última actualización: diciembre de 2026',
    s1Title: 'Sin alojamiento de archivos multimedia',
    s1Body:
      'DownMyVid no aloja, almacena ni guarda en caché archivos de video o audio con derechos de autor en sus servidores. Todas las descargas se obtienen directamente desde URLs públicas de terceros solicitadas por el usuario.',
    s2Title: 'Uso permitido y responsabilidad del usuario',
    s2Body:
      'Los usuarios son los únicos responsables de asegurarse de contar con el derecho o permiso correspondiente para descargar y utilizar cualquier contenido (como contenido propio, material Creative Commons o de dominio público, o visualización personal autorizada) y deben cumplir con las leyes de derechos de autor y términos de cada plataforma.',
    s3Title: 'No afiliación',
    s3Body:
      'DownMyVid es una utilidad independiente y no está respaldada ni afiliada a X (Twitter), TikTok (ByteDance), YouTube (Google), Instagram, Facebook ni Threads (Meta). Todas las marcas comerciales pertenecen a sus respectivos dueños.',
    s4Title: 'Contacto DMCA y titulares de derechos',
    s4Body:
      'DownMyVid respeta los derechos de propiedad intelectual. Si eres titular de derechos de autor o representante autorizado y deseas solicitar la exclusión de enlaces específicos, contáctanos por correo electrónico para una revisión rápida:',
    s4Note:
      'Incluye las URLs exactas, comprobante de titularidad o autorización y tus datos de contacto. Respondemos solicitudes válidas en 24–48 horas hábiles.',
    contactPageLink: 'O visita nuestra página de Contacto',
  },
  ar: {
    back: 'الرجوع إلى الصفحة الرئيسية',
    title: 'إخلاء المسؤولية وسياسة حقوق النشر (DMCA)',
    updated: 'آخر تحديث: ديسمبر 2026',
    s1Title: 'عدم استضافة أي ملفات وسائط',
    s1Body:
      'لا يستضيف موقع DownMyVid ولا يخزن أو يحفظ مؤقتاً أي ملفات فيديو أو صوت محمية بحقوق الطبع والنشر على خوادمه. يتم جلب جميع التنزيلات مباشرة من الروابط العامة التابعة لجهات خارجية التي يطلبها المستخدم لحظياً.',
    s2Title: 'الاستخدام المصرح به ومسؤولية المستخدم',
    s2Body:
      'يتحمل المستخدم وحده المسؤولية الكاملة عن التأكد من امتلاكه الحق القانوني أو الإذن الصريح لتنزيل واستخدام أي محتوى (مثل محتواه الخاص، أو وسائط المشاع الإبداعي / الملكية العامة، أو المشاهدة الشخصية المصرح بها)، ويجب عليه الالتزام بقوانين حقوق النشر وشروط الخدمة الخاصة بكل منصة.',
    s3Title: 'عدم الانتماء أو التبعية',
    s3Body:
      'يُعد DownMyVid أداة تقنية مستقلة غير معتمدة ولا تابعة لشركات X (تويتر) أو تيك توك (ByteDance) أو يوتيوب (Google) أو إنستغرام أو فيسبوك أو ثريدز (Meta). جميع العلامات التجارية تعود ملكيتها لأصحابها المعنيين.',
    s4Title: 'إخطارات DMCA والتواصل لأصحاب الحقوق',
    s4Body:
      'يحترم DownMyVid حقوق الملكية الفكرية للجميع. إذا كنت مالكاً لحقوق النشر أو وكيلاً معتمداً وترغب في الإبلاغ عن رابط أو طلب استبعاده، يرجى مراسلتنا مع تضمين الروابط وإثبات الملكية للمراجعة السريعة:',
    s4Note:
      'يرجى تزويدنا بالروابط الدقيقة المعنية وإثبات الملكية أو التفويض القانوني وبيانات التواصل. تتم مراجعة الطلبات المشروعة خلال 24 إلى 48 ساعة عمل.',
    contactPageLink: 'أو عبر صفحة الاتصال',
  },
};

export const DisclaimerView: React.FC<DisclaimerViewProps> = ({
  currentLang,
  onBackToHome,
  onNavigateTab,
}) => {
  const isRtl = currentLang === 'ar';
  const copy = DISCLAIMER_COPY[currentLang];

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
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className={`text-3xl sm:text-4xl ${isRtl ? 'font-extrabold' : 'font-black'} text-[#0f1419] dark:text-white tracking-tight mb-3`}>
          {copy.title}
        </h1>
        <p className="text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
          {copy.updated}
        </p>
      </div>

      {/* Content Document Card */}
      <div className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-10 shadow-xs space-y-8 text-sm sm:text-base text-[#536471] dark:text-[#8b98a5] leading-relaxed transition-colors">
        {/* 1. No Media Hosting */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <ServerOff className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s1Title}
            </h2>
          </div>
          <p>{copy.s1Body}</p>
        </section>

        {/* 2. Permitted Use & User Responsibility */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <Scale className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s2Title}
            </h2>
          </div>
          <p>{copy.s2Body}</p>
        </section>

        {/* 3. Non-Affiliation */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s3Title}
            </h2>
          </div>
          <p>{copy.s3Body}</p>
        </section>

        {/* 4. DMCA Takedown & Rights-Holder Contact */}
        <section className="space-y-3 pt-4 border-t border-[#eff3f4] dark:border-[#2f3336]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s4Title}
            </h2>
          </div>
          <p>{copy.s4Body}</p>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 border border-[#1d9bf0]/30 rounded-2xl p-4 text-[#0f1419] dark:text-white">
            <div className="flex items-center gap-2.5 font-medium">
              <Mail className="w-5 h-5 text-[#1d9bf0] shrink-0" />
              <a
                href="mailto:privacy@downmyvid.com"
                className="text-[#1d9bf0] hover:underline font-bold"
                dir="ltr"
              >
                privacy@downmyvid.com
              </a>
            </div>
            <a
              href={getLocalizedPath('contact', currentLang)}
              onClick={(e) => {
                if (!onNavigateTab) return;
                e.preventDefault();
                onNavigateTab('contact');
              }}
              className="text-xs font-bold text-[#1d9bf0] hover:underline"
            >
              {copy.contactPageLink} →
            </a>
          </div>
          <p className="text-xs text-[#536471] dark:text-[#8b98a5]">{copy.s4Note}</p>
        </section>
      </div>
    </div>
  );
};
