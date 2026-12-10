import React from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  EyeOff,
  Database,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { Language } from '../types';

interface PrivacyViewProps {
  currentLang: Language;
  onBackToHome: () => void;
}

interface PrivacyCopy {
  back: string;
  title: string;
  updated: string;
  s1Title: string;
  s1Body: string;
  badge1Title: string;
  badge1Desc: string;
  badge2Title: string;
  badge2Desc: string;
  badge3Title: string;
  badge3Desc: string;
  s2Title: string;
  s2Intro: string;
  s2UrlLabel: string;
  s2UrlDesc: string;
  s2LogsLabel: string;
  s2LogsDesc: string;
  s3Title: string;
  s3Intro: string;
  s3Li1: string;
  s3Li2: string;
  s3Li3: string;
  s4Title: string;
  s4Intro: string;
  s4Li1: string;
  s4Li2: string;
  s4Li3: string;
  s5Title: string;
  s5Body: string;
  s6Title: string;
  s6Body: string;
  s7Title: string;
  s7P1: string;
  s7P2: string;
  s7P3Before: string;
  s7AdsSettingsLabel: string;
  s7Or: string;
  s7AboutAdsLabel: string;
  s8Title: string;
  s8Body: string;
  teamTitle: string;
  emailLabel: string;
  websiteLabel: string;
}

const PRIVACY_COPY: Record<Language, PrivacyCopy> = {
  en: {
    back: 'Back to DownMyVid',
    title: 'Privacy Policy',
    updated: 'Last Updated: December 2026',
    s1Title: 'Our Privacy-First Commitment',
    s1Body:
      'At DownMyVid (downmyvid.com), your privacy is our core priority. Our website and Chrome extension are built on a strict Privacy-First and Zero-Tracking philosophy. We do not require registration, we do not build user behavioral profiles, and we never sell your personal data to data brokers.',
    badge1Title: 'Zero Trackers',
    badge1Desc: 'No invasive user fingerprinting or account profiling',
    badge2Title: 'No Sign-Up Required',
    badge2Desc: '100% anonymous & instant access',
    badge3Title: 'Zero Media Storage',
    badge3Desc: 'Videos stream directly from source CDNs',
    s2Title: 'Information We Process',
    s2Intro: 'To provide video extraction functionality, DownMyVid processes only the absolute technical minimum:',
    s2UrlLabel: 'Submitted URLs:',
    s2UrlDesc:
      'When you submit a video URL, our system parses it ephemerally to retrieve available resolutions and direct stream links. We do not store, index, or link submitted URLs to your IP address or personal identity.',
    s2LogsLabel: 'Ephemeral Server Logs:',
    s2LogsDesc:
      'Standard transient web server logs (such as request timestamps and HTTP status codes) are used solely for diagnostic health, DDoS mitigation, and rate limiting. These logs are automatically rotated and purged.',
    s3Title: 'Local Storage & Browser Preferences',
    s3Intro:
      'DownMyVid’s core downloader utility does not set personal tracking cookies and uses standard client-side browser localStorage exclusively on your own device for:',
    s3Li1: 'Your UI theme preference (Dark Mode / Light Mode / System default).',
    s3Li2: 'Your selected language preference (English, French, Spanish, Arabic) and cookie consent choice.',
    s3Li3:
      'Your local recent downloads history (stored strictly on your machine, accessible only to you, and clearable at any time with one click).',
    s4Title: 'Chrome Extension Privacy Standards',
    s4Intro: 'Our official DownMyVid Chrome Extension strictly follows Google Chrome Web Store privacy requirements:',
    s4Li1: 'Zero data collection: The extension does not collect, transmit, or monitor your web browsing history.',
    s4Li2:
      'Strictly scoped permissions: Content scripts run only on supported social platforms to inject the 3D download button beneath active video players.',
    s4Li3: 'Zero third-party analytics, zero advertising SDKs, and zero telemetry.',
    s5Title: 'Third-Party Platforms',
    s5Body:
      'DownMyVid parses publicly accessible media from third-party platforms (X/Twitter, Instagram, Facebook, TikTok, YouTube, and Threads). These platforms maintain their own independent terms and privacy practices. DownMyVid is not affiliated with, endorsed by, or sponsored by any of these social media companies.',
    s6Title: 'Your Rights (GDPR & CCPA Compliance)',
    s6Body:
      'Under global data protection regulations (including the EU GDPR and California CCPA), you have rights regarding access, deletion, and transparency. Because DownMyVid maintains no user accounts, database profiles, or persistent identity logs, we hold virtually zero identifiable personal data about you. Your local preferences can be cleared at any time directly through your browser settings.',
    s7Title: 'Advertising & Third-Party Cookies',
    s7P1:
      'Third-party vendors, including Google (Google AdSense), may use cookies to serve ads based on a user’s prior visits to this website or other websites.',
    s7P2:
      'Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to DownMyVid and/or other sites on the Internet.',
    s7P3Before: 'Users may opt out of personalized advertising by visiting ',
    s7AdsSettingsLabel: 'Google Ads Settings (adssettings.google.com)',
    s7Or: ' or by visiting ',
    s7AboutAdsLabel: 'aboutads.info/choices',
    s8Title: 'Privacy Inquiries & Contact',
    s8Body:
      'If you have any questions, requests, or privacy concerns regarding this policy, please reach out directly to our dedicated contact email:',
    teamTitle: 'DownMyVid Privacy Team',
    emailLabel: 'Email:',
    websiteLabel: 'Website:',
  },
  fr: {
    back: 'Retour à DownMyVid',
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : décembre 2026',
    s1Title: 'Notre engagement axé sur la confidentialité',
    s1Body:
      'Chez DownMyVid (downmyvid.com), votre vie privée est notre priorité absolue. Notre site et notre extension Chrome reposent sur un principe strict de confidentialité sans inscription, sans création de profil utilisateur et sans revente de données personnelles.',
    badge1Title: 'Zéro profilage',
    badge1Desc: 'Aucune empreinte invasive ni compte utilisateur obligatoire',
    badge2Title: 'Sans inscription',
    badge2Desc: 'Accès instantané et anonyme à 100 %',
    badge3Title: 'Aucun stockage média',
    badge3Desc: 'Les flux proviennent directement des CDN sources',
    s2Title: 'Données techniques traitées',
    s2Intro: 'Pour extraire les vidéos publiques, DownMyVid ne traite que le strict minimum technique :',
    s2UrlLabel: 'Liens vidéo soumis :',
    s2UrlDesc:
      'Lorsque vous soumettez une URL vidéo, notre système l’analyse de manière éphémère pour afficher les résolutions disponibles. Nous n’archivons ni n’associons ces URLs à votre adresse IP.',
    s2LogsLabel: 'Journaux serveur temporaires :',
    s2LogsDesc:
      'Des journaux techniques standards transitoires servent uniquement à la protection anti-DDoS et à la stabilité du service, puis sont purgés automatiquement.',
    s3Title: 'Stockage local et préférences du navigateur',
    s3Intro:
      'L’outil de téléchargement DownMyVid utilise uniquement le stockage local (localStorage) de votre navigateur sur votre propre appareil pour :',
    s3Li1: 'Votre thème d’affichage (Mode sombre / Mode clair / Système).',
    s3Li2: 'Votre langue sélectionnée (français, anglais, espagnol, arabe) et vos préférences de cookies.',
    s3Li3: 'Votre historique local de téléchargements récents (supprimable à tout moment en un clic).',
    s4Title: 'Confidentialité de l’extension Chrome',
    s4Intro: 'L’extension officielle DownMyVid respecte strictement les règles du Chrome Web Store :',
    s4Li1: 'Aucune collecte de votre historique de navigation ou donnée personnelle.',
    s4Li2: 'Autorisations limitées uniquement aux lecteurs vidéo des plateformes prises en charge.',
    s4Li3: 'Aucune télémétrie ni outil de suivi publicitaire intégré dans l’extension.',
    s5Title: 'Plateformes et services tiers',
    s5Body:
      'DownMyVid analyse des médias accessibles publiquement depuis des plateformes tierces (X/Twitter, Instagram, Facebook, TikTok, YouTube, Threads). Ces services disposent de leurs propres politiques de confidentialité et ne sont pas affiliés à DownMyVid.',
    s6Title: 'Vos droits (RGPD & CCPA)',
    s6Body:
      'Conformément au RGPD européen et au CCPA californien, vous disposez de droits d’accès, de rectification et d’effacement. DownMyVid ne conservant aucun compte ni profil nominatif sur ses serveurs, vous pouvez effacer vos préférences locales à tout moment depuis votre navigateur.',
    s7Title: 'Publicité et cookies tiers',
    s7P1:
      'Des fournisseurs tiers, y compris Google (Google AdSense), peuvent utiliser des cookies pour diffuser des annonces en fonction des visites antérieures d’un utilisateur sur ce site Web ou sur d’autres sites Web.',
    s7P2:
      'L’utilisation de cookies publicitaires par Google lui permet, ainsi qu’à ses partenaires, de diffuser des annonces auprès des utilisateurs en fonction de leur visite sur DownMyVid et/ou d’autres sites sur Internet.',
    s7P3Before:
      'Vous pouvez désactiver la publicité personnalisée à tout moment via les ',
    s7AdsSettingsLabel: 'Paramètres des annonces Google (adssettings.google.com)',
    s7Or: ' ou sur ',
    s7AboutAdsLabel: 'aboutads.info/choices',
    s8Title: 'Contact et demandes liées à la confidentialité',
    s8Body:
      'Pour toute question ou demande concernant cette politique de confidentialité, contactez directement notre équipe dédiée :',
    teamTitle: 'Équipe Confidentialité DownMyVid',
    emailLabel: 'E-mail :',
    websiteLabel: 'Site web :',
  },
  es: {
    back: 'Volver a DownMyVid',
    title: 'Política de Privacidad',
    updated: 'Última actualización: diciembre de 2026',
    s1Title: 'Nuestro compromiso con la privacidad',
    s1Body:
      'En DownMyVid (downmyvid.com), tu privacidad es nuestra prioridad principal. Tanto nuestro sitio web como la extensión de Chrome funcionan sin registro obligatorio, sin perfiles de usuario y sin venta de datos personales.',
    badge1Title: 'Sin rastreo personal',
    badge1Desc: 'Sin perfiles invasivos ni huellas digitales de usuario',
    badge2Title: 'Sin registro',
    badge2Desc: 'Acceso inmediato y 100 % anónimo',
    badge3Title: 'Cero almacenamiento multimedia',
    badge3Desc: 'Los videos se descargan directo desde los CDN de origen',
    s2Title: 'Información que procesamos',
    s2Intro: 'Para extraer enlaces de video, DownMyVid solo procesa el mínimo técnico indispensable:',
    s2UrlLabel: 'Enlaces enviados:',
    s2UrlDesc:
      'Al pegar una URL de video, nuestro sistema la analiza de forma efímera para mostrar las calidades disponibles. No guardamos ni vinculamos esos enlaces con tu dirección IP.',
    s2LogsLabel: 'Registros temporales del servidor:',
    s2LogsDesc:
      'Registros transitorios estándar se utilizan únicamente para diagnósticos de red, límites de tasa y mitigación DDoS, y se eliminan automáticamente.',
    s3Title: 'Almacenamiento local y preferencias',
    s3Intro:
      'La herramienta principal de DownMyVid utiliza localStorage estándar en tu propio navegador únicamente para:',
    s3Li1: 'Tu preferencia de tema visual (Oscuro / Claro / Sistema).',
    s3Li2: 'Tu idioma elegido (español, inglés, francés, árabe) y tu preferencia de cookies.',
    s3Li3: 'Tu historial reciente guardado localmente en tu dispositivo (puedes borrarlo cuando quieras).',
    s4Title: 'Privacidad de la extensión de Chrome',
    s4Intro: 'La extensión oficial de DownMyVid cumple con las políticas de privacidad de Chrome Web Store:',
    s4Li1: 'Cero recopilación de tu historial de navegación.',
    s4Li2: 'Permisos limitados únicamente para mostrar el botón de descarga junto a los reproductores compatibles.',
    s4Li3: 'Cero telemetría ni SDKs publicitarios dentro de la extensión.',
    s5Title: 'Plataformas de terceros',
    s5Body:
      'DownMyVid analiza contenido público de plataformas externas (X/Twitter, Instagram, Facebook, TikTok, YouTube y Threads). Cada plataforma mantiene sus propias políticas independientes y DownMyVid no está afiliado a ninguna de ellas.',
    s6Title: 'Tus derechos (RGPD y CCPA)',
    s6Body:
      'De acuerdo con el RGPD europeo y la ley CCPA de California, tienes derecho de acceso y eliminación. Al no almacenar cuentas de usuario ni perfiles personales, puedes limpiar tus datos locales directamente desde tu navegador.',
    s7Title: 'Publicidad y cookies de terceros',
    s7P1:
      'Los proveedores externos, incluido Google (Google AdSense), pueden utilizar cookies para publicar anuncios basados en visitas anteriores del usuario a este sitio web o a otros sitios web.',
    s7P2:
      'El uso de cookies publicitarias por parte de Google le permite a Google y a sus socios mostrar anuncios a los usuarios en función de su visita a DownMyVid y/o a otros sitios en Internet.',
    s7P3Before:
      'Puedes inhabilitar la publicidad personalizada visitando la ',
    s7AdsSettingsLabel: 'Configuración de anuncios de Google (adssettings.google.com)',
    s7Or: ' o en ',
    s7AboutAdsLabel: 'aboutads.info/choices',
    s8Title: 'Contacto sobre privacidad',
    s8Body:
      'Si tienes preguntas, solicitudes o inquietudes sobre esta Política de Privacidad, escríbenos directamente a nuestro correo oficial:',
    teamTitle: 'Equipo de Privacidad de DownMyVid',
    emailLabel: 'Correo:',
    websiteLabel: 'Sitio web:',
  },
  ar: {
    back: 'الرجوع إلى الصفحة الرئيسية',
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: ديسمبر 2026',
    s1Title: 'التزامنا بحماية خصوصيتك',
    s1Body:
      'في DownMyVid (downmyvid.com)، نعتبر خصوصيتك حقاً أساسياً. تم تصميم موقعنا وملحق المتصفح التابع لنا وفق مبدأ "الخصوصية أولاً": لا نطلب منك إنشاء حساب، ولا ننشئ ملفات تعريف سلوكية، ولا نبيع بياناتك الشخصية لأي جهة.',
    badge1Title: 'بدون تتبع شخصي',
    badge1Desc: 'لا توجد بصمة متصفح أو تتبع للهوية',
    badge2Title: 'بدون تسجيل',
    badge2Desc: 'استخدام مباشر وفوري 100%',
    badge3Title: 'بدون تخزين ملفات',
    badge3Desc: 'يتم جلب الوسائط مباشرة من شبكات CDN الأصلية',
    s2Title: 'البيانات التي تتم معالجتها',
    s2Intro: 'لكي تعمل أداة التنزيل بكفاءة، نتعامل فقط مع الحد الأدنى من المعلومات التقنية الضرورية:',
    s2UrlLabel: 'روابط مقاطع الفيديو المدخلة:',
    s2UrlDesc:
      'عند إدخال رابط منشور، نقوم بمعالجته لحظياً لاستخراج خيارات الجودة المتاحة (MP4/MP3). لا نقوم بربط هذا الرابط بعنوان IP الخاص بك أو حفظه في قاعدة بيانات دائمة.',
    s2LogsLabel: 'سجلات الخادم المؤقتة:',
    s2LogsDesc:
      'قد تسجل خوادمنا سجلات وصول مؤقتة فقط للحماية من الهجمات الخبيثة (DDoS) وإدارة استقرار الشبكة، ويتم حذفها وتدويرها تلقائياً.',
    s3Title: 'التخزين المحلي وتفضيلات المتصفح',
    s3Intro:
      'لا تعتمد أداة التنزيل الأساسية في DownMyVid على ملفات تتبع شخصية، بل تستخدم التخزين المحلي الآمن (localStorage) في متصفحك على جهازك فقط لحفظ:',
    s3Li1: 'تفضيل المظهر (الوضع الداكن / الفاتح / التلقائي).',
    s3Li2: 'تفضيل اللغة المختارة (العربية، الإنجليزية، الفرنسية، الإسبانية) واختيار موافقة الكوكيز.',
    s3Li3: 'سجل التنزيلات الأخيرة الخاص بك (محفوظ محلياً على جهازك ويمكنك مسحه في أي وقت بنقرة واحدة).',
    s4Title: 'خصوصية ملحق متصفح كروم (Chrome Extension)',
    s4Intro: 'يلتزم ملحق المتصفح DownMyVid بأعلى معايير الخصوصية لمتجر Google Chrome (Manifest V3):',
    s4Li1: 'لا يتم جمع أو نقل أي سجل تصفح أو بيانات شخصية.',
    s4Li2: 'تقتصر الأذونات حصرياً على إدراج زر التنزيل أسفل مشغلات الفيديو في المواقع المدعومة فقط.',
    s4Li3: 'لا يتضمن الملحق أي أدوات تحليلات أو حزم إعلانية أو قياس عن بُعد.',
    s5Title: 'المنصات والخدمات التابعة لجهات خارجية',
    s5Body:
      'تتفاعل خدمتنا مع الوسائط العامة من منصات مثل X (تويتر) وإنستغرام وفيسبوك وتيك توك ويوتيوب وثريدز. تخضع هذه المنصات لسياسات الخصوصية الخاصة بكل منها، ولا ترتبط DownMyVid بأي من هذه الشركات.',
    s6Title: 'حقوق المستخدمين (GDPR و CCPA)',
    s6Body:
      'بموجب اللائحة العامة لحماية البيانات (GDPR) وقانون خصوصية المستهلك في كاليفورنيا (CCPA)، يحق لك معرفة البيانات وحذفها. ونظراً لأننا لا نخزن حسابات أو سجلات هوية دائمة، يمكنك مسح تفضيلاتك المحلية في أي وقت من خلال إعدادات متصفحك.',
    s7Title: 'الإعلانات وملفات تعريف الارتباط التابعة لجهات خارجية',
    s7P1:
      'قد يستخدم الموردون الخارجيون، بمن فيهم شركة Google (Google AdSense)، ملفات تعريف الارتباط لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو لمواقع ويب أخرى.',
    s7P2:
      'يتيح استخدام Google لملفات تعريف الارتباط الإعلانية لها ولشركائها عرض إعلانات للمستخدمين استناداً إلى زيارتهم لموقع DownMyVid و/أو مواقع أخرى على الإنترنت.',
    s7P3Before: 'يمكن للمستخدمين إلغاء الاشتراك في الإعلانات المخصصة من خلال زيارة ',
    s7AdsSettingsLabel: 'إعدادات إعلانات Google (adssettings.google.com)',
    s7Or: ' أو زيارة ',
    s7AboutAdsLabel: 'aboutads.info/choices',
    s8Title: 'التواصل بخصوص الخصوصية',
    s8Body:
      'إذا كانت لديك أي استفسارات أو طلبات بخصوص سياسة الخصوصية هذه أو حقوق البيانات، يرجى مراسلتنا مباشرة عبر البريد الإلكتروني المخصص:',
    teamTitle: 'فريق الخصوصية في DownMyVid',
    emailLabel: 'البريد الإلكتروني:',
    websiteLabel: 'الموقع الإلكتروني:',
  },
};

export const PrivacyView: React.FC<PrivacyViewProps> = ({ currentLang, onBackToHome }) => {
  const isRtl = currentLang === 'ar';
  const copy = PRIVACY_COPY[currentLang];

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

      {/* Main Header Card */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="w-14 h-14 rounded-2xl bg-[#e8f5fe] dark:bg-[#1d9bf0]/15 text-[#1d9bf0] flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ShieldCheck className="w-7 h-7" />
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
        {/* 1. Core Commitment */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">1</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s1Title}
            </h2>
          </div>
          <p>{copy.s1Body}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-[#f7f9f9] dark:bg-[#192734] p-4 rounded-2xl border border-[#eff3f4] dark:border-[#22303c] text-center">
              <EyeOff className="w-5 h-5 text-[#1d9bf0] mx-auto mb-2" />
              <strong className="block text-xs sm:text-sm text-[#0f1419] dark:text-white mb-1">
                {copy.badge1Title}
              </strong>
              <span className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {copy.badge1Desc}
              </span>
            </div>
            <div className="bg-[#f7f9f9] dark:bg-[#192734] p-4 rounded-2xl border border-[#eff3f4] dark:border-[#22303c] text-center">
              <UserCheck className="w-5 h-5 text-[#1d9bf0] mx-auto mb-2" />
              <strong className="block text-xs sm:text-sm text-[#0f1419] dark:text-white mb-1">
                {copy.badge2Title}
              </strong>
              <span className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {copy.badge2Desc}
              </span>
            </div>
            <div className="bg-[#f7f9f9] dark:bg-[#192734] p-4 rounded-2xl border border-[#eff3f4] dark:border-[#22303c] text-center">
              <Database className="w-5 h-5 text-[#1d9bf0] mx-auto mb-2" />
              <strong className="block text-xs sm:text-sm text-[#0f1419] dark:text-white mb-1">
                {copy.badge3Title}
              </strong>
              <span className="text-xs text-[#536471] dark:text-[#8b98a5]">
                {copy.badge3Desc}
              </span>
            </div>
          </div>
        </section>

        {/* 2. What We Process */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">2</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s2Title}
            </h2>
          </div>
          <p>{copy.s2Intro}</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>
              <strong>{copy.s2UrlLabel}</strong> {copy.s2UrlDesc}
            </li>
            <li>
              <strong>{copy.s2LogsLabel}</strong> {copy.s2LogsDesc}
            </li>
          </ul>
        </section>

        {/* 3. Local Storage & Preferences */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">3</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s3Title}
            </h2>
          </div>
          <p>{copy.s3Intro}</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>{copy.s3Li1}</li>
            <li>{copy.s3Li2}</li>
            <li>{copy.s3Li3}</li>
          </ul>
        </section>

        {/* 4. Chrome Extension Privacy */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">4</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s4Title}
            </h2>
          </div>
          <p>{copy.s4Intro}</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>{copy.s4Li1}</li>
            <li>{copy.s4Li2}</li>
            <li>{copy.s4Li3}</li>
          </ul>
        </section>

        {/* 5. Third-Party Platforms */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">5</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s5Title}
            </h2>
          </div>
          <p>{copy.s5Body}</p>
        </section>

        {/* 6. User Rights (GDPR & CCPA) */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">6</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s6Title}
            </h2>
          </div>
          <p>{copy.s6Body}</p>
        </section>

        {/* 7. Advertising & Third-Party Cookies (Google AdSense Compliance) */}
        <section className="space-y-3 bg-[#f7f9f9] dark:bg-[#192734] border border-[#eff3f4] dark:border-[#22303c] rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/15 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">7</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s7Title}
            </h2>
          </div>
          <p>{copy.s7P1}</p>
          <p>{copy.s7P2}</p>
          <p>
            {copy.s7P3Before}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1d9bf0] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>{copy.s7AdsSettingsLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {copy.s7Or}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1d9bf0] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <span>{copy.s7AboutAdsLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            .
          </p>
        </section>

        {/* 8. Contact Us */}
        <section className="space-y-3 pt-4 border-t border-[#eff3f4] dark:border-[#2f3336]">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">8</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s8Title}
            </h2>
          </div>
          <p>{copy.s8Body}</p>
          <div className="bg-[#f7f9f9] dark:bg-[#192734] rounded-2xl p-4 text-xs sm:text-sm">
            <p className="font-semibold text-[#0f1419] dark:text-white">{copy.teamTitle}</p>
            <p className="mt-1">
              {copy.emailLabel}{' '}
              <a
                href="mailto:privacy@downmyvid.com"
                className="text-[#1d9bf0] hover:underline font-bold"
                dir="ltr"
              >
                privacy@downmyvid.com
              </a>
            </p>
            <p className="mt-1 text-[#536471] dark:text-[#8b98a5]">
              {copy.websiteLabel} https://downmyvid.com
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
