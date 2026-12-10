import React from 'react';
import { ArrowLeft, FileText, Scale, Mail } from 'lucide-react';
import { Language } from '../types';

interface TermsViewProps {
  currentLang: Language;
  onBackToHome: () => void;
}

interface TermsCopy {
  back: string;
  title: string;
  updated: string;
  s1Title: string;
  s1Body: string;
  s2Title: string;
  s2Body: string;
  s2BoxTitle: string;
  s2BoxBody: string;
  s3Title: string;
  s3P1: string;
  s3P2: string;
  s4Title: string;
  s4Body: string;
  s4Note: string;
  s5Title: string;
  s5Intro: string;
  s5Items: string[];
  s6Title: string;
  s6Body: string;
  s7Title: string;
  s7Body: string;
  s8Title: string;
  s8Body: string;
  teamTitle: string;
  emailLabel: string;
  websiteLabel: string;
}

const TERMS_COPY: Record<Language, TermsCopy> = {
  en: {
    back: 'Back to DownMyVid',
    title: 'Terms of Service',
    updated: 'Last Updated: December 2026',
    s1Title: 'Acceptance of Terms',
    s1Body:
      'By accessing and using DownMyVid (downmyvid.com) or its official browser extension, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service, along with our Privacy Policy. If you do not agree with any part of these terms, you must not use our website or services.',
    s2Title: 'Nature & Purpose of the Service',
    s2Body:
      'DownMyVid operates as a free, client-oriented technical utility that enables users to download publicly accessible multimedia content (videos, audio, thumbnails) from supported platforms (including X/Twitter, Instagram, Facebook, TikTok, Threads, and YouTube) exclusively for personal, non-commercial, offline reference and fair use.',
    s2BoxTitle: 'Non-Hosting Platform Architecture:',
    s2BoxBody:
      'DownMyVid does not store, archive, or host any media files or copyrighted material on its servers. The service functions purely as a link parser and media extractor, fetching and piping streams directly from the originating third-party content delivery networks (CDNs).',
    s3Title: 'Intellectual Property & Copyright Compliance',
    s3P1:
      'All trademarks, logos, and copyrights in the media downloaded via DownMyVid belong exclusively to their respective owners, creators, and publishers. Users are solely responsible for ensuring that their downloading and use of any content complies with applicable copyright laws, fair use doctrines, and the terms of service of the respective source platform.',
    s3P2:
      'You agree not to use DownMyVid to infringe upon the intellectual property rights of any person or entity. DownMyVid assumes no liability for copyright infringement or misuse of downloaded files by end users.',
    s4Title: 'DMCA & Copyright Inquiries',
    s4Body:
      'DownMyVid respects the intellectual property rights of copyright holders worldwide. If you are a copyright owner or an authorized representative and wish to request domain-level or link exclusion, please contact our designated contact point:',
    s4Note:
      'Please provide the specific URLs, proof of ownership or authorization, and your contact details. We investigate and resolve legitimate notices within 48 business hours.',
    s5Title: 'Prohibited Uses',
    s5Intro: 'When accessing or using DownMyVid, you agree that you will NOT:',
    s5Items: [
      'Attempt to bypass authentication, paywalls, or privacy restrictions to download non-public media.',
      'Employ automated scripts, bots, scrapers, or flood requests that place an unreasonable load on our infrastructure.',
      'Resell, license, or commercially exploit DownMyVid or downloaded media without explicit authorization from the rights holder.',
      'Decompile, reverse engineer, or attempt to compromise the integrity or security of our services.',
    ],
    s6Title: 'Disclaimer of Warranties',
    s6Body:
      'DownMyVid is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not guarantee that third-party video extractions will remain uninterrupted or error-free, as external platforms frequently modify their internal architectures.',
    s7Title: 'Limitation of Liability',
    s7Body:
      'To the fullest extent permitted by applicable law, in no event shall DownMyVid, its maintainers, developers, or affiliates be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your access to or use of (or inability to access or use) our service.',
    s8Title: 'Contact Information',
    s8Body:
      'If you have any questions, legal inquiries, or compliance notices regarding these Terms of Service, please reach out to our team at:',
    teamTitle: 'DownMyVid Legal & Inquiries',
    emailLabel: 'Email:',
    websiteLabel: 'Website:',
  },
  fr: {
    back: 'Retour à DownMyVid',
    title: 'Conditions d’utilisation',
    updated: 'Dernière mise à jour : décembre 2026',
    s1Title: 'Acceptation des conditions',
    s1Body:
      'En accédant à DownMyVid (downmyvid.com) ou à son extension officielle, vous acceptez sans réserve les présentes Conditions d’utilisation ainsi que notre Politique de confidentialité. Si vous refusez ces termes, veuillez cesser d’utiliser le service.',
    s2Title: 'Nature et objet du service',
    s2Body:
      'DownMyVid est un utilitaire technique gratuit permettant aux utilisateurs de télécharger des médias publiquement accessibles (vidéos, audio, miniatures) depuis les plateformes compatibles (X/Twitter, Instagram, Facebook, TikTok, Threads et YouTube) exclusivement pour un usage personnel hors ligne et non commercial.',
    s2BoxTitle: 'Architecture sans hébergement :',
    s2BoxBody:
      'DownMyVid ne stocke, n’archive et n’héberge aucun fichier média ni contenu protégé sur ses serveurs. Le service extrait uniquement les flux directement depuis les réseaux de diffusion (CDN) d’origine.',
    s3Title: 'Propriété intellectuelle et droit d’auteur',
    s3P1:
      'Toutes les marques, logos et droits d’auteur relatifs aux médias téléchargés via DownMyVid appartiennent exclusivement à leurs propriétaires et créateurs respectifs. Vous êtes seul responsable du respect des lois sur le droit d’auteur et des conditions des plateformes d’origine.',
    s3P2:
      'Vous vous engagez à ne pas utiliser DownMyVid pour porter atteinte aux droits de propriété intellectuelle de tiers. DownMyVid décline toute responsabilité en cas d’usage abusif des fichiers téléchargés.',
    s4Title: 'Demandes DMCA et droits d’auteur',
    s4Body:
      'DownMyVid respecte la propriété intellectuelle des ayants droit. Si vous souhaitez demander l’exclusion d’un lien ou signaler une violation, veuillez contacter notre équipe dédiée :',
    s4Note:
      'Merci d’indiquer les URL exactes, la preuve de vos droits et vos coordonnées. Les demandes valides sont traitées sous 48 heures ouvrées.',
    s5Title: 'Utilisations interdites',
    s5Intro: 'En utilisant DownMyVid, vous acceptez de ne PAS :',
    s5Items: [
      'Contourner des mesures d’authentification, paywalls ou paramètres privés pour obtenir des contenus non publics.',
      'Utiliser des robots, scripts automatisés ou requêtes massives surchargeant notre infrastructure.',
      'Revendre ou exploiter commercialement DownMyVid ou les médias téléchargés sans autorisation écrite des ayants droit.',
      'Décompiler, désassembler ou tenter de compromettre la sécurité de nos services.',
    ],
    s6Title: 'Exclusion de garantie',
    s6Body:
      'DownMyVid est fourni « EN L’ÉTAT » et « SELON DISPONIBILITÉ » sans garantie d’aucune sorte. La disponibilité continue de chaque plateforme tierce dépend des architectures externes.',
    s7Title: 'Limitation de responsabilité',
    s7Body:
      'Dans les limites prévues par la loi applicable, DownMyVid et ses mainteneurs ne sauraient être tenus responsables des dommages directs ou indirects découlant de l’utilisation ou de l’impossibilité d’utiliser le service.',
    s8Title: 'Informations de contact',
    s8Body:
      'Pour toute question juridique ou notification concernant ces Conditions d’utilisation, contactez notre équipe :',
    teamTitle: 'Service Juridique DownMyVid',
    emailLabel: 'E-mail :',
    websiteLabel: 'Site web :',
  },
  es: {
    back: 'Volver a DownMyVid',
    title: 'Términos de Servicio',
    updated: 'Última actualización: diciembre de 2026',
    s1Title: 'Aceptación de los términos',
    s1Body:
      'Al acceder y utilizar DownMyVid (downmyvid.com) o su extensión oficial, aceptas quedar sujeto a estos Términos de Servicio y a nuestra Política de Privacidad. Si no estás de acuerdo con alguna parte, debes dejar de utilizar el servicio.',
    s2Title: 'Naturaleza y propósito del servicio',
    s2Body:
      'DownMyVid es una utilidad técnica gratuita que permite descargar contenido multimedia público (videos, audio, miniaturas) de plataformas compatibles (X/Twitter, Instagram, Facebook, TikTok, Threads y YouTube) exclusivamente para referencia personal sin conexión y uso legítimo.',
    s2BoxTitle: 'Arquitectura sin alojamiento:',
    s2BoxBody:
      'DownMyVid no almacena, archiva ni aloja archivos multimedia ni material protegido en sus servidores. El servicio extrae enlaces y flujos directamente desde las redes de distribución (CDN) de origen.',
    s3Title: 'Propiedad intelectual y derechos de autor',
    s3P1:
      'Todas las marcas registradas y derechos de autor de los medios descargados mediante DownMyVid pertenecen exclusivamente a sus respectivos creadores y titulares. El usuario es el único responsable de cumplir la legislación vigente y las normas de cada plataforma.',
    s3P2:
      'Aceptas no usar DownMyVid para infringir los derechos de propiedad intelectual de terceros. DownMyVid no asume responsabilidad alguna por el uso indebido de archivos descargados.',
    s4Title: 'Consultas DMCA y derechos de autor',
    s4Body:
      'DownMyVid respeta los derechos de propiedad intelectual. Si eres titular de derechos o representante autorizado y deseas solicitar la exclusión de enlaces, escríbenos a:',
    s4Note:
      'Incluye las URL exactas, prueba de titularidad o autorización y tus datos de contacto. Respondemos en 48 horas hábiles.',
    s5Title: 'Usos prohibidos',
    s5Intro: 'Al acceder o utilizar DownMyVid, aceptas NO:',
    s5Items: [
      'Intentar eludir inicios de sesión, muros de pago o restricciones de privacidad para descargar contenido privado.',
      'Emplear scripts automatizados, bots o solicitudes masivas que sobrecarguen nuestra infraestructura.',
      'Revender o explotar comercialmente DownMyVid o el contenido descargado sin autorización del titular de derechos.',
      'Descompilar o intentar comprometer la seguridad o integridad de nuestros servicios.',
    ],
    s6Title: 'Exención de garantías',
    s6Body:
      'DownMyVid se ofrece "TAL CUAL" y "SEGÚN DISPONIBILIDAD" sin garantías de ningún tipo. No garantizamos que las extracciones permanezcan ininterrumpidas ante cambios externos de las plataformas.',
    s7Title: 'Limitación de responsabilidad',
    s7Body:
      'En la máxima medida permitida por la ley aplicable, DownMyVid y sus desarrolladores no serán responsables por daños directos, indirectos, incidentales o consecuentes derivados del uso del servicio.',
    s8Title: 'Información de contacto',
    s8Body:
      'Si tienes dudas legales o avisos de cumplimiento sobre estos Términos de Servicio, contáctanos en:',
    teamTitle: 'Consultas Legales DownMyVid',
    emailLabel: 'Correo:',
    websiteLabel: 'Sitio web:',
  },
  ar: {
    back: 'الرجوع إلى الصفحة الرئيسية',
    title: 'شروط الخدمة',
    updated: 'آخر تحديث: ديسمبر 2026',
    s1Title: 'قبول الشروط',
    s1Body:
      'باستخدامك لموقع DownMyVid (downmyvid.com) أو ملحق المتصفح التابع له، فإنك توافق على الالتزام بشروط الخدمة هذه وجميع القوانين واللوائح المعمول بها. إذا كنت لا توافق على أي من هذه الشروط، فيرجى التوقف فوراً عن استخدام الخدمة.',
    s2Title: 'طبيعة الخدمة والغرض منها',
    s2Body:
      'DownMyVid هي أداة مساعدة تقنية مجانية على الويب تتيح للمستخدمين تنزيل الوسائط المتاحة للجمهور (مقاطع الفيديو، الصوتيات، الصور المصغرة) من منصات التواصل الاجتماعي المدعومة (مثل X/Twitter وInstagram وFacebook وTikTok وThreads وYouTube) للاستخدام الشخصي وغير التجاري في وضع عدم الاتصال.',
    s2BoxTitle: 'خدمة خالية من الاستضافة والتخزين:',
    s2BoxBody:
      'DownMyVid لا تستضيف، ولا تحتفظ، ولا تخزن أي مقاطع فيديو محمية بحقوق الطبع والنشر على خوادمها. تتم معالجة جميع الروابط مباشرة وتدفقها في الوقت الفعلي من شبكات التوزيع الرسمية للمنصات المعنية.',
    s3Title: 'حقوق النشر والملكية الفكرية',
    s3P1:
      'جميع حقوق الملكية الفكرية والعلامات التجارية وحقوق الطبع والنشر الخاصة بمقاطع الفيديو والمحتوى المتاح عبر الخدمة تعود حصرياً إلى منشئي المحتوى والناشرين ومنصات التواصل الاجتماعي المعنية.',
    s3P2:
      'يتحمل المستخدم وحده المسؤولية القانونية الكاملة عن أي انتهاك لحقوق الطبع والنشر ينشأ عن استخدام المحتوى الذي تم تنزيله لأغراض تجارية أو إعادة توزيعه دون تصريح مسبق من صاحب الحقوق.',
    s4Title: 'إخطارات حقوق الطبع والنشر وإزالة المحتوى (DMCA)',
    s4Body:
      'نحن نحترم حقوق الملكية الفكرية للآخرين بشكل صارم. إذا كنت مالكاً لحقوق الطبع والنشر أو وكيلاً معتمداً وترغب في حظر استخراج روابط محددة من موقعنا، يرجى مراسلتنا عبر البريد الإلكتروني المخصص:',
    s4Note:
      'يرجى تقديم تفاصيل واضحة عن عنوان URL وإثبات التفويض القانوني حتى نتمكن من مراجعة الطلب وتنفيذه خلال 48 ساعة عمل.',
    s5Title: 'الاستخدام المحظور',
    s5Intro: 'يُحظر تماماً على المستخدمين القيام بأي مما يلي:',
    s5Items: [
      'محاولة تنزيل محتوى خاص أو مقيد أو غير مصرح به للجمهور.',
      'استخدام أدوات آلية أو برامج روبوت أو طلبات جماعية لإغراق خوادمنا أو إبطاء الخدمة.',
      'إعادة بيع خدمات الموقع أو توزيع الملفات المحمية تجارياً لأغراض ربحية دون إذن.',
      'إجراء هندسة عكسية للموقع أو ملحق المتصفح أو محاولة اختراق تدابير الأمان.',
    ],
    s6Title: 'إخلاء المسؤولية عن الضمانات',
    s6Body:
      'يتم توفير DownMyVid على أساس "كما هو" و"حسب توفره" دون أي ضمانات من أي نوع، صريحة أو ضمنية. نحن لا نضمن أن الخدمة ستكون متوفرة باستمرار دون انقطاع، حيث تخضع التحديثات لتغييرات المنصات الخارجية.',
    s7Title: 'حدود المسؤولية',
    s7Body:
      'لن تكون DownMyVid أو مسؤولوها أو القائمون عليها مسؤولين بأي حال من الأحوال عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية تنشأ عن استخدامك للخدمة أو عدم قدرتك على استخدامها.',
    s8Title: 'التواصل معنا',
    s8Body:
      'إذا كان لديك أي أسئلة أو استفسارات قانونية بخصوص شروط الخدمة هذه، يرجى مراسلتنا مباشرة على:',
    teamTitle: 'الشؤون القانونية والاستفسارات - DownMyVid',
    emailLabel: 'البريد الإلكتروني:',
    websiteLabel: 'الموقع الإلكتروني:',
  },
};

export const TermsView: React.FC<TermsViewProps> = ({ currentLang, onBackToHome }) => {
  const isRtl = currentLang === 'ar';
  const copy = TERMS_COPY[currentLang];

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
          <FileText className="w-7 h-7" />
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
        {/* 1. Acceptance */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">1</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s1Title}
            </h2>
          </div>
          <p>{copy.s1Body}</p>
        </section>

        {/* 2. Nature of Service */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">2</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s2Title}
            </h2>
          </div>
          <p>{copy.s2Body}</p>
          <div className="bg-[#f7f9f9] dark:bg-[#192734] border border-[#eff3f4] dark:border-[#22303c] rounded-2xl p-4 text-xs sm:text-sm text-[#0f1419] dark:text-[#f7f9f9] flex items-start gap-3">
            <Scale className="w-5 h-5 text-[#1d9bf0] shrink-0 mt-0.5" />
            <div>
              <strong className="block mb-1">{copy.s2BoxTitle}</strong>
              {copy.s2BoxBody}
            </div>
          </div>
        </section>

        {/* 3. Intellectual Property and Copyright */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">3</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s3Title}
            </h2>
          </div>
          <p>{copy.s3P1}</p>
          <p>{copy.s3P2}</p>
        </section>

        {/* 4. DMCA & Takedown Notices */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">4</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s4Title}
            </h2>
          </div>
          <p>{copy.s4Body}</p>
          <div className="flex items-center gap-3 bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 border border-[#1d9bf0]/30 rounded-2xl p-4 text-[#0f1419] dark:text-white font-medium">
            <Mail className="w-5 h-5 text-[#1d9bf0]" />
            <a
              href="mailto:privacy@downmyvid.com"
              className="text-[#1d9bf0] hover:underline font-bold"
              dir="ltr"
            >
              privacy@downmyvid.com
            </a>
          </div>
          <p className="text-xs text-[#536471] dark:text-[#8b98a5]">{copy.s4Note}</p>
        </section>

        {/* 5. User Restrictions */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">5</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s5Title}
            </h2>
          </div>
          <p>{copy.s5Intro}</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            {copy.s5Items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </section>

        {/* 6. Disclaimer of Warranties */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">6</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s6Title}
            </h2>
          </div>
          <p>{copy.s6Body}</p>
        </section>

        {/* 7. Limitation of Liability */}
        <section className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] font-bold text-sm flex items-center justify-center shrink-0">7</span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.s7Title}
            </h2>
          </div>
          <p>{copy.s7Body}</p>
        </section>

        {/* 8. Contact Information */}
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
