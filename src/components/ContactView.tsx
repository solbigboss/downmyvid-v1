import React, { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  MessageSquare,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { Language } from '../types';

interface ContactViewProps {
  currentLang: Language;
  onBackToHome: () => void;
}

type ContactTopic = 'support' | 'bug' | 'dmca' | 'editorial';

interface ContactCopy {
  back: string;
  title: string;
  subtitle: string;
  channelsHeading: string;
  generalLabel: string;
  generalDesc: string;
  privacyLabel: string;
  privacyDesc: string;
  responseLabel: string;
  responseValue: string;
  responseHoursNote: string;
  formHeading: string;
  formIntro: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  topicLabel: string;
  topics: Record<ContactTopic, string>;
  messageLabel: string;
  messagePlaceholder: string;
  submitBtn: string;
  validationName: string;
  validationEmail: string;
  validationMessage: string;
  successTitle: string;
  successDesc: string;
  mailtoFallbackBtn: string;
  sendAnotherBtn: string;
}

const CONTACT_COPY: Record<Language, ContactCopy> = {
  en: {
    back: 'Back to DownMyVid',
    title: 'Contact DownMyVid',
    subtitle: 'Questions, bug reports, privacy requests, or DMCA inquiries—reach our team directly.',
    channelsHeading: 'Direct Contact Channels',
    generalLabel: 'General Support',
    generalDesc: 'Technical help, broken video URLs, and general questions.',
    privacyLabel: 'Privacy & DMCA Inquiries',
    privacyDesc: 'Data privacy requests, copyright notices, and takedown reviews.',
    responseLabel: 'Expected Response Time',
    responseValue: '24–48 business hours',
    responseHoursNote: 'Monday – Friday',
    formHeading: 'Send Us a Message',
    formIntro:
      'Fill out the form below to prepare your inquiry. Because DownMyVid operates with zero server-side personal data collection, your message opens cleanly via your email client when needed.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email Address',
    emailPlaceholder: 'you@example.com',
    topicLabel: 'Topic',
    topics: {
      support: 'General Support',
      bug: 'Bug Report',
      dmca: 'Copyright / DMCA',
      editorial: 'Editorial / Press',
    },
    messageLabel: 'Message',
    messagePlaceholder: 'Include the page URL, platform name, or details about your inquiry...',
    submitBtn: 'Prepare & Send Inquiry',
    validationName: 'Please enter your name (at least 2 characters).',
    validationEmail: 'Please enter a valid email address.',
    validationMessage: 'Please enter a message of at least 10 characters.',
    successTitle: 'Inquiry Ready to Send',
    successDesc:
      'Thank you! We validated your inquiry details below. Click the button to launch your email client directly, or email us anytime at',
    mailtoFallbackBtn: 'Open in Email App',
    sendAnotherBtn: 'Write Another Message',
  },
  fr: {
    back: 'Retour à DownMyVid',
    title: 'Contacter DownMyVid',
    subtitle: 'Questions, signalement de bugs, confidentialité ou demandes DMCA — contactez notre équipe.',
    channelsHeading: 'Canaux de contact directs',
    generalLabel: 'Support général',
    generalDesc: 'Aide technique, liens vidéo non reconnus et questions générales.',
    privacyLabel: 'Confidentialité & DMCA',
    privacyDesc: 'Demandes liées aux données personnelles et avis de droits d’auteur.',
    responseLabel: 'Délai de réponse habituel',
    responseValue: '24 à 48 heures ouvrées',
    responseHoursNote: 'Lundi – Vendredi',
    formHeading: 'Envoyer un message',
    formIntro:
      'Remplissez le formulaire ci-dessous pour préparer votre demande. DownMyVid ne stocke pas vos messages sur des serveurs tiers.',
    nameLabel: 'Nom complet',
    namePlaceholder: 'Votre nom',
    emailLabel: 'Adresse e-mail',
    emailPlaceholder: 'vous@exemple.com',
    topicLabel: 'Sujet',
    topics: {
      support: 'Support général',
      bug: 'Signalement de bug',
      dmca: 'Droits d’auteur / DMCA',
      editorial: 'Éditorial / Presse',
    },
    messageLabel: 'Message',
    messagePlaceholder: 'Précisez le lien concerné, la plateforme ou les détails de votre demande...',
    submitBtn: 'Préparer l’envoi',
    validationName: 'Veuillez saisir votre nom (au moins 2 caractères).',
    validationEmail: 'Veuillez saisir une adresse e-mail valide.',
    validationMessage: 'Veuillez rédiger un message d’au moins 10 caractères.',
    successTitle: 'Votre message est prêt',
    successDesc:
      'Merci ! Vos informations ont été vérifiées. Cliquez ci-dessous pour ouvrir votre messagerie, ou écrivez-nous directement à',
    mailtoFallbackBtn: 'Ouvrir dans votre messagerie',
    sendAnotherBtn: 'Rédiger un autre message',
  },
  es: {
    back: 'Volver a DownMyVid',
    title: 'Contactar a DownMyVid',
    subtitle: 'Dudas, reporte de errores, privacidad o avisos DMCA: escribe directamente a nuestro equipo.',
    channelsHeading: 'Canales de contacto directo',
    generalLabel: 'Soporte general',
    generalDesc: 'Ayuda técnica, enlaces con fallos y consultas generales.',
    privacyLabel: 'Privacidad y DMCA',
    privacyDesc: 'Solicitudes de privacidad de datos y avisos de derechos de autor.',
    responseLabel: 'Tiempo de respuesta estimado',
    responseValue: '24–48 horas hábiles',
    responseHoursNote: 'Lunes – Viernes',
    formHeading: 'Envíanos un mensaje',
    formIntro:
      'Completa el formulario para preparar tu consulta. Para proteger tu privacidad, puedes enviarla directamente desde tu cliente de correo.',
    nameLabel: 'Nombre completo',
    namePlaceholder: 'Tu nombre',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@ejemplo.com',
    topicLabel: 'Tema',
    topics: {
      support: 'Soporte general',
      bug: 'Reporte de error',
      dmca: 'Derechos de autor / DMCA',
      editorial: 'Editorial / Prensa',
    },
    messageLabel: 'Mensaje',
    messagePlaceholder: 'Incluye el enlace afectado, la plataforma o los detalles de tu consulta...',
    submitBtn: 'Preparar y enviar mensaje',
    validationName: 'Por favor ingresa tu nombre (mínimo 2 caracteres).',
    validationEmail: 'Por favor ingresa un correo electrónico válido.',
    validationMessage: 'Por favor escribe un mensaje de al menos 10 caracteres.',
    successTitle: 'Consulta lista para enviar',
    successDesc:
      '¡Gracias! Hemos validado los datos de tu mensaje. Haz clic abajo para abrir tu aplicación de correo o escríbenos directamente a',
    mailtoFallbackBtn: 'Abrir en aplicación de correo',
    sendAnotherBtn: 'Enviar otro mensaje',
  },
  ar: {
    back: 'الرجوع إلى الصفحة الرئيسية',
    title: 'اتصل بفريق DownMyVid',
    subtitle: 'للاستفسارات العامة، الإبلاغ عن الأعطال، طلبات الخصوصية، أو إخطارات حقوق النشر (DMCA).',
    channelsHeading: 'قنوات التواصل المباشرة',
    generalLabel: 'الدعم العام',
    generalDesc: 'المساعدة التقنية، مشاكل الروابط، والاستفسارات العامة.',
    privacyLabel: 'الخصوصية وحقوق النشر (DMCA)',
    privacyDesc: 'طلبات الخصوصية وإخطارات إزالة المحتوى وحقوق الملكية الفكرية.',
    responseLabel: 'وقت الاستجابة المتوقع',
    responseValue: 'خلال 24 إلى 48 ساعة عمل',
    responseHoursNote: 'من الاثنين إلى الجمعة',
    formHeading: 'أرسل لنا رسالة',
    formIntro:
      'املأ النموذج التالي لتجهيز رسالتك. حفاظاً على خصوصيتك دون تخزين بياناتك على خوادم إضافية، يتم إرسال الرسالة مباشرة عبر تطبيق البريد الإلكتروني.',
    nameLabel: 'الاسم الكامل',
    namePlaceholder: 'اكتب اسمك',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'you@example.com',
    topicLabel: 'الموضوع',
    topics: {
      support: 'دعم عام',
      bug: 'الإبلاغ عن خطأ تقني',
      dmca: 'حقوق النشر / DMCA',
      editorial: 'التحرير والصحافة',
    },
    messageLabel: 'الرسالة',
    messagePlaceholder: 'اذكر رابط الصفحة أو اسم المنصة وتفاصيل استفسارك...',
    submitBtn: 'تجهيز وإرسال الرسالة',
    validationName: 'يرجى إدخال الاسم (حرفان على الأقل).',
    validationEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    validationMessage: 'يرجى كتابة رسالة لا تقل عن 10 أحرف.',
    successTitle: 'رسالتك جاهزة للإرسال',
    successDesc:
      'شكراً لتواصلك معنا! تم التحقق من بيانات رسالتك. اضغط على الزر أدناه لفتح تطبيق البريد، أو راسلنا مباشرة عبر:',
    mailtoFallbackBtn: 'فتح تطبيق البريد الإلكتروني',
    sendAnotherBtn: 'إرسال رسالة أخرى',
  },
};

export const ContactView: React.FC<ContactViewProps> = ({ currentLang, onBackToHome }) => {
  const isRtl = currentLang === 'ar';
  const copy = CONTACT_COPY[currentLang];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('support');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [recipientEmail, setRecipientEmail] = useState('support@downmyvid.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      // Honeypot bot guard: show polite confirmation silently without opening mailto
      if (honeypot.trim().length > 0) {
        setRecipientEmail('support@downmyvid.com');
        setSubmittedMailto('mailto:support@downmyvid.com');
        return;
      }

      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      const trimmedMessage = message.trim();

      if (trimmedName.length < 2) {
        setErrorMsg(copy.validationName);
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
      if (!emailValid) {
        setErrorMsg(copy.validationEmail);
        return;
      }

      if (trimmedMessage.length < 10) {
        setErrorMsg(copy.validationMessage);
        return;
      }

      const targetEmail = topic === 'dmca' ? 'privacy@downmyvid.com' : 'support@downmyvid.com';
      const subject = `[DownMyVid - ${copy.topics[topic]}] Inquiry from ${trimmedName}`;
      const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${copy.topics[topic]}\n\nMessage:\n${trimmedMessage}`;
      const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setRecipientEmail(targetEmail);
      setSubmittedMailto(mailtoHref);
    } catch {
      setRecipientEmail('support@downmyvid.com');
      setSubmittedMailto('mailto:support@downmyvid.com');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('support');
    setMessage('');
    setErrorMsg(null);
    setSubmittedMailto(null);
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
          <Mail className="w-7 h-7" />
        </div>
        <h1 className={`text-3xl sm:text-4xl ${isRtl ? 'font-extrabold' : 'font-black'} text-[#0f1419] dark:text-white tracking-tight mb-3`}>
          {copy.title}
        </h1>
        <p className="text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5]">
          {copy.subtitle}
        </p>
      </div>

      <div className="space-y-6">
        {/* Direct Branded Contact Channels */}
        <section className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white mb-5">
            {copy.channelsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#f7f9f9] dark:bg-[#192734] border border-[#eff3f4] dark:border-[#22303c] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#1d9bf0] font-bold text-sm mb-1.5">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{copy.generalLabel}</span>
              </div>
              <a
                href="mailto:support@downmyvid.com"
                className="text-sm font-bold text-[#0f1419] dark:text-white hover:text-[#1d9bf0] hover:underline break-all"
                dir="ltr"
              >
                support@downmyvid.com
              </a>
              <p className="text-xs text-[#536471] dark:text-[#8b98a5] mt-1.5">
                {copy.generalDesc}
              </p>
            </div>

            <div className="bg-[#f7f9f9] dark:bg-[#192734] border border-[#eff3f4] dark:border-[#22303c] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#1d9bf0] font-bold text-sm mb-1.5">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{copy.privacyLabel}</span>
              </div>
              <a
                href="mailto:privacy@downmyvid.com"
                className="text-sm font-bold text-[#0f1419] dark:text-white hover:text-[#1d9bf0] hover:underline break-all"
                dir="ltr"
              >
                privacy@downmyvid.com
              </a>
              <p className="text-xs text-[#536471] dark:text-[#8b98a5] mt-1.5">
                {copy.privacyDesc}
              </p>
            </div>

            <div className="bg-[#f7f9f9] dark:bg-[#192734] border border-[#eff3f4] dark:border-[#22303c] rounded-2xl p-4">
              <div className="flex items-center gap-2 text-[#00ba7c] font-bold text-sm mb-1.5">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{copy.responseLabel}</span>
              </div>
              <p className="text-sm font-bold text-[#0f1419] dark:text-white">
                {copy.responseValue}
              </p>
              <p className="text-xs text-[#536471] dark:text-[#8b98a5] mt-1.5">
                {copy.responseHoursNote}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="bg-white dark:bg-[#15202b] border border-[#cfd9de] dark:border-[#2f3336] rounded-3xl p-6 sm:p-10 shadow-xs">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-8 h-8 rounded-lg bg-[#e8f5fe] dark:bg-[#1d9bf0]/10 text-[#1d9bf0] flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" />
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-[#0f1419] dark:text-white">
              {copy.formHeading}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#536471] dark:text-[#8b98a5] mb-6">
            {copy.formIntro}
          </p>

          {submittedMailto ? (
            <div
              role="status"
              className="rounded-2xl bg-[#e8f5fe]/60 dark:bg-[#192734] border border-[#1d9bf0]/30 p-6 space-y-4"
            >
              <div className="flex items-center gap-2.5 text-[#00ba7c] font-bold text-base">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{copy.successTitle}</span>
              </div>
              <p className="text-sm text-[#536471] dark:text-[#cfd9de]">
                {copy.successDesc}{' '}
                <a
                  href={`mailto:${recipientEmail}`}
                  className="text-[#1d9bf0] font-bold hover:underline"
                  dir="ltr"
                >
                  {recipientEmail}
                </a>
                .
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={submittedMailto}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white text-sm font-bold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{copy.mailtoFallbackBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 rounded-xl border border-[#cfd9de] dark:border-[#2f3336] text-xs sm:text-sm font-bold text-[#0f1419] dark:text-white hover:bg-[#eff3f4] dark:hover:bg-[#1e2732] transition-colors cursor-pointer"
                >
                  {copy.sendAnotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Hidden honeypot field for spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#0f1419] dark:text-white mb-1.5"
                  >
                    {copy.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm text-[#0f1419] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1d9bf0]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-[#0f1419] dark:text-white mb-1.5"
                  >
                    {copy.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm text-[#0f1419] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1d9bf0]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-bold text-[#0f1419] dark:text-white mb-1.5"
                >
                  {copy.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as ContactTopic)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm text-[#0f1419] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1d9bf0]"
                >
                  <option value="support">{copy.topics.support}</option>
                  <option value="bug">{copy.topics.bug}</option>
                  <option value="dmca">{copy.topics.dmca}</option>
                  <option value="editorial">{copy.topics.editorial}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#0f1419] dark:text-white mb-1.5"
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#f7f9f9] dark:bg-[#192734] border border-[#cfd9de] dark:border-[#2f3336] text-sm text-[#0f1419] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1d9bf0]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white text-sm font-bold transition-colors shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{copy.submitBtn}</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};
