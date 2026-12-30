import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { BrandIcon } from '../components/BrandIcon';
import PrototypeNoticeBanner from '../components/PrototypeNoticeBanner';

const PRIVACY_POLICY_URL = '/Legal/privacy-policy.html';
const CONTACT_ENDPOINT = '/api/contact';

const SCHOOL_TYPE_OPTIONS = [
    { value: 'Primary', labelEn: 'Primary', labelEs: 'Primaria' },
    { value: 'Secondary', labelEn: 'Secondary', labelEs: 'Secundaria' },
    { value: 'Special Needs', labelEn: 'Special Needs (SEND)', labelEs: 'Educación Especial (SEND)' },
    { value: 'Multi-Phase/Combined', labelEn: 'Multi-Phase / Combined', labelEs: 'Centro Combinado / Multi-etapa' },
    { value: 'International School', labelEn: 'International School', labelEs: 'Colegio Internacional' },
] as const;

const SCHOOL_SIZE_OPTIONS = [
    { value: '0-250', labelEn: '0–250 pupils', labelEs: '0–250 alumnos' },
    { value: '251-500', labelEn: '251–500 pupils', labelEs: '251–500 alumnos' },
    { value: '501-1000', labelEn: '501–1,000 pupils', labelEs: '501–1.000 alumnos' },
    { value: '1001-1500', labelEn: '1,001–1,500 pupils', labelEs: '1.001–1.500 alumnos' },
    { value: '1501-2000', labelEn: '1,501–2,000 pupils', labelEs: '1.501–2.000 alumnos' },
    { value: '2001+', labelEn: '2,001+ pupils', labelEs: 'Más de 2.000 alumnos' },
] as const;

const CONTACT_METHOD_OPTIONS = [
    { value: 'Phone', labelEn: 'Phone', labelEs: 'Teléfono' },
    { value: 'Email', labelEn: 'Email', labelEs: 'Correo electrónico' },
    { value: 'No Preference', labelEn: 'No Preference', labelEs: 'Sin preferencia' },
] as const;

const MARKETING_CONSENT_VALUE = 'Yes, I would like to receive emails with updates, news and promotions from Animikind Ecosystem (optional)';
const PRIVACY_CONSENT_VALUE = 'Yes, I agree.';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactFormState = {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    jobTitle: string;
    schoolName: string;
    schoolType: string;
    schoolSize: string;
    contactMethod: string;
    message: string;
    marketingConsent: boolean;
    privacyConsent: boolean;
};

type RequiredFieldKey = 'firstName' | 'lastName' | 'email' | 'schoolName' | 'message' | 'privacyConsent';

const REQUIRED_FIELDS_ORDER: RequiredFieldKey[] = [
    'firstName',
    'lastName',
    'email',
    'schoolName',
    'message',
    'privacyConsent',
];

const initialFormState: ContactFormState = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    jobTitle: '',
    schoolName: '',
    schoolType: '',
    schoolSize: '',
    contactMethod: '',
    message: '',
    marketingConsent: false,
    privacyConsent: false,
};

const initialTouched: Record<RequiredFieldKey, boolean> = {
    firstName: false,
    lastName: false,
    email: false,
    schoolName: false,
    message: false,
    privacyConsent: false,
};

const fieldLabelClass = 'mb-2 block text-sm font-bold text-[#1e2c29]';
const baseFieldClass = 'w-full rounded-2xl border bg-white px-4 py-3.5 text-sm text-[#1e2c29] shadow-sm outline-none transition-all placeholder:text-[#1d4c73]/40';
const normalFieldBorder = 'border-[#d7e2ea] focus:border-[#0dc383] focus:ring-4 focus:ring-[#0dc383]/10';
const errorFieldBorder = 'border-red-500 bg-red-50/40 focus:border-red-600 focus:ring-4 focus:ring-red-500/10';
const fieldClass = `${baseFieldClass} ${normalFieldBorder}`;
const checkboxClass = 'mt-1 h-5 w-5 rounded border border-[#c8d7e2] text-[#0dc383] focus:ring-[#0dc383]';

const ContactPage: React.FC = () => {
    const { lang } = useLanguage();
    const es = lang === 'es';
    const [formData, setFormData] = useState<ContactFormState>(initialFormState);
    const [touched, setTouched] = useState<Record<RequiredFieldKey, boolean>>(initialTouched);
    const [submitAttempted, setSubmitAttempted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [submitSuccess, setSubmitSuccess] = useState('');

    useEffect(() => {
        document.title = es ? 'Contáctanos – AnImiKind' : 'Contact Us – AnImiKind';
}, [es]);

const fieldErrors = useMemo<Record<RequiredFieldKey, string>>(() => {
    const emailTrimmed = formData.email.trim();
    return {
        firstName: formData.firstName.trim()
            ? ''
            : (es ? 'Por favor, introduce tu nombre.' : 'Please enter your first name.'),
        lastName: formData.lastName.trim()
            ? ''
            : (es ? 'Por favor, introduce tus apellidos.' : 'Please enter your last name.'),
        email: !emailTrimmed
            ? (es ? 'Por favor, introduce tu correo electrónico.' : 'Please enter your email address.')
            : !EMAIL_REGEX.test(emailTrimmed)
                ? (es ? 'Introduce una dirección de correo electrónico válida (ej. nombre@centro.org).' : 'Please enter a valid email address (e.g. name@school.org).')
                : '',
        schoolName: formData.schoolName.trim()
            ? ''
            : (es ? 'Por favor, indica el nombre de tu centro u organización.' : 'Please enter your school or organisation name.'),
        message: formData.message.trim()
            ? ''
            : (es ? 'Por favor, escribe un breve mensaje indicando cómo podemos ayudarte.' : 'Please write a brief message telling us how we can help.'),
        privacyConsent: formData.privacyConsent
            ? ''
            : (es ? 'Debes aceptar la Política de Privacidad para poder enviar el formulario.' : 'You must agree to the Privacy Policy before submitting.'),
    };
}, [formData, es]);

const getVisibleError = (field: RequiredFieldKey): string =>
    (submitAttempted || touched[field]) ? fieldErrors[field] : '';

const getInputClass = (field: RequiredFieldKey): string =>
    `${baseFieldClass} ${getVisibleError(field) ? errorFieldBorder : normalFieldBorder}`;

const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSubmitError('');
    setSubmitSuccess('');
};

const handleFieldBlur = (field: RequiredFieldKey) => {
    setTouched((current) => ({ ...current, [field]: true }));
};

const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setFormData((current) => ({ ...current, [name]: checked }));
    if (name === 'privacyConsent') {
        setTouched((current) => ({ ...current, privacyConsent: true }));
    }
    setSubmitError('');
    setSubmitSuccess('');
};

const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);
    setTouched({
        firstName: true,
        lastName: true,
        email: true,
        schoolName: true,
        message: true,
        privacyConsent: true,
    });

        const firstInvalidField = REQUIRED_FIELDS_ORDER.find((field) => Boolean(fieldErrors[field]));
        if (firstInvalidField) {
            const missingCount = REQUIRED_FIELDS_ORDER.filter((field) => Boolean(fieldErrors[field])).length;
            setSubmitError(
                es
                    ? `Por favor, revisa ${missingCount === 1 ? 'el campo obligatorio pendiente' : `los ${missingCount} campos obligatorios pendientes`} marcados en rojo.`
                    : `Please review ${missingCount === 1 ? 'the highlighted required field' : `the ${missingCount} highlighted required fields`} below.`,
            );
            const el = document.getElementById(firstInvalidField);
            if (el) {
                el.focus();
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        setIsSubmitting(true);
        setSubmitError('');
        setSubmitSuccess('');

            try {
                const response = await fetch(CONTACT_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        First_Name: formData.firstName.trim(),
                        Last_Name: formData.lastName.trim(),
                        Email: formData.email.trim(),
                        Phone_Number: formData.phoneNumber.trim(),
                        Job_Title: formData.jobTitle.trim(),
                        School_Name: formData.schoolName.trim(),
                        School_Type: formData.schoolType,
                        School_Size: formData.schoolSize,
                        Contact_Method: formData.contactMethod,
                        Your_Message: formData.message.trim(),
                        Publi_Consent: formData.marketingConsent ? MARKETING_CONSENT_VALUE : '',
                        Data_Privacy_Consent: formData.privacyConsent ? PRIVACY_CONSENT_VALUE : '',
                    }),
                });

                const result = await response.json().catch(() => null);

                if (!response.ok || !result?.ok) {
                    throw new Error(
                        result?.error ||
                        (es
                            ? 'No se pudo enviar el formulario en este momento. Inténtalo de nuevo más tarde.'
                            : 'Unable to submit the form right now.'),
                    );
                }

            setSubmitSuccess(
                es
                    ? '¡Gracias! Tu mensaje se ha enviado correctamente. El KindTeam te responderá muy pronto.'
                    : 'Thank you. Your message has been sent successfully.',
            );
            setFormData(initialFormState);
            setTouched(initialTouched);
            setSubmitAttempted(false);
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : (es
                        ? 'No se pudo enviar el formulario en este momento.'
                        : 'Unable to submit the form right now.'),
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="pt-16">
            <style>{`
                @keyframes fadeSlideUp {from {opacity:0; transform:translateY(28px);} to {opacity:1; transform:translateY(0);} }
                .animate-fadeSlideUp {animation: fadeSlideUp 0.55s cubic-bezier(0.22,0.68,0,1.2) both; }
            `}</style>

            <section className="relative w-full min-h-[280px] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#061529] via-[#0f2d50] to-[#1d4c73]" />
                <svg className="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 1200 280" preserveAspectRatio="xMidYMid slice">
                    {[[120, 60], [360, 160], [620, 55], [860, 155], [1080, 70], [200, 230], [560, 215], [900, 240]].map(([cx, cy], i) => (
                        <circle key={i} cx={cx} cy={cy} r="3.5" fill="#0dc383" />
                    ))}
                </svg>
                <div className="absolute right-0 top-0 h-full flex items-center opacity-[0.05] pointer-events-none">
                    <BrandIcon name="Envelope" color="green" size={380} weight="duotone" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 py-16 text-center w-full">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0dc383]/20 border border-[#0dc383]/40 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-5">
                        <BrandIcon name="Envelope" color="green" size={13} weight="bold" />
                        KindTeam
                    </span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                        {es ? 'Ponte en Contacto' : 'Get in Touch'}
                    </h1>
                    <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
                        {es
                            ? 'Ya seas líder escolar, responsable de salvaguarda o profesional de la educación — estamos aquí para ayudarte.'
                            : "Whether you're a school leader, safeguarding officer, or education professional — we're here to help."}
                    </p>
                </div>
            </section>

            <PrototypeNoticeBanner />

                                            <section className="py-16 bg-[#f4f7fb]">
                                                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                                                    <div className="grid lg:grid-cols-[340px_1fr] gap-10 items-start">
                                                        <div className="space-y-6 animate-fadeSlideUp">
                                                            <div className="bg-white rounded-[1.75rem] shadow-lg border border-[#e5eaf0] p-7 space-y-5">
                                                                <h2 className="text-lg font-extrabold text-[#1e2c29]">
                                                                    {es ? 'Información de contacto' : 'Contact information'}
                                                                </h2>
                                                                {[
                                                                    { icon: 'Envelope' as const, color: 'green' as const, label: es ? 'Correo electrónico' : 'Email', value: 'info@animikindsolutions.com' },
                                                                    { icon: 'MapPin' as const, color: 'navy' as const, label: es ? 'Ubicación' : 'Location', value: es ? 'Reino Unido' : 'United Kingdom' },
                                                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(13,195,131,0.12)', border: '1.5px solid rgba(13,195,131,0.3)' }}>
                                            <BrandIcon name={item.icon} color={item.color} size={16} weight="bold" />
                                        </div>
                                        <div>
                                            <p className="text-[#1d4c73]/60 text-xs font-semibold">{item.label}</p>
                                            <p className="text-[#1e2c29] text-sm font-bold mt-0.5">{item.value}</p>
                                        </div>
                                    </div>
                                ))}

                                <div className="pt-3 border-t border-[#e5eaf0]">
                                    <p className="text-[#1d4c73]/50 text-xs font-semibold mb-3">{es ? 'Redes sociales' : 'Social media'}</p>
                                    <div className="flex gap-3">
                                        {[
                                            { href: 'https://www.facebook.com/animikindecosystem', label: 'Facebook', hoverBg: '#1877F2', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
                                            { href: 'https://instagram.com/animikind', label: 'Instagram', hoverBg: '#E4405F', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" /></svg> },
                                            { href: 'https://www.linkedin.com/company/animikind/posts/', label: 'LinkedIn', hoverBg: '#0A66C2', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg> },
                                        ].map((s, i) => (
                                            <a
                                                key={i}
                                                href={s.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={s.label}
                                                title={s.label}
                                                className="w-9 h-9 rounded-xl bg-[#f4f7fb] border border-[#e5eaf0] flex items-center justify-center text-[#1d4c73] hover:text-white transition-all"
                                                style={{ '--hover-bg': s.hoverBg } as React.CSSProperties}
                                                onMouseEnter={(e) => (e.currentTarget.style.background = s.hoverBg)}
                                                onMouseLeave={(e) => (e.currentTarget.style.background = '')}
                                            >
                                                {s.icon}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-[#0b2340] to-[#1d4c73] rounded-[1.75rem] shadow-xl border border-white/10 p-7 text-white">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(13,195,131,0.2)', border: '1.5px solid rgba(13,195,131,0.4)' }}>
                                        <BrandIcon name="ShieldCheck" color="green" size={18} weight="bold" />
                                    </div>
                                    <h3 className="text-base font-extrabold">{es ? 'Fase Piloto y Alianzas' : 'Pilot & Partnership Stage'}</h3>
                                </div>
                                <p className="text-white/80 text-sm leading-relaxed mb-5">
                                    {es
                                        ? 'AnimiKind se prepara actualmente para su validación piloto. Utiliza el formulario para consultas sobre participación en el piloto, alianzas o colaboración.'
                                        : 'AnimiKind is currently preparing for pilot validation. Use the form on this page for pilot participation, partnership, or collaboration enquiries.'}
                                </p>
                                <Link
                                    to="/ecosystem/unified-safeguarding/"
                                    className="block w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-[#0dc383] to-[#0aa872] text-white font-bold text-sm hover:shadow-2xl hover:shadow-[#0dc383]/40 transition-all hover:-translate-y-0.5 active:scale-95"
                                >
                                    {es ? 'Explorar el Ecosistema →' : 'Explore the Ecosystem →'}
                                </Link>
                                <p className="text-white/60 text-xs text-center mt-3">{es ? 'Validación Piloto RU · Colaboración Escolar' : 'UK Pilot Validation · School Partnerships'}</p>
                            </div>

                            <div className="bg-white rounded-[1.5rem] border border-[#e5eaf0] p-5">
                                <p className="text-[#1d4c73]/50 text-xs font-bold tracking-widest uppercase mb-3">{es ? 'Cumplimiento legal' : 'Legal compliance'}</p>
                                <div className="flex flex-wrap gap-2">
                                    {['UK GDPR', 'OSA 2023', 'KCSIE 2026', 'CPD #788968'].map((b, i) => (
                                        <span key={i} className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#f4f7fb] border border-[#e5eaf0] text-[#1d4c73] text-[11px] font-bold">
                                            <BrandIcon name="CheckCircle" color="green" size={11} weight="fill" />
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-[2rem] shadow-xl border border-[#e5eaf0] overflow-hidden animate-fadeSlideUp" style={{ animationDelay: '80ms' }}>
                            <div className="bg-gradient-to-r from-[#0b2340] to-[#1d4c73] px-8 py-5 flex items-center gap-3">
                                <BrandIcon name="Megaphone" color="green" size={20} weight="bold" />
                                <div>
                                    <h2 className="text-white font-extrabold text-base">{es ? 'Envíanos un mensaje' : 'Send us a message'}</h2>
                                    <p className="text-white/75 text-xs">{es ? 'Respondemos en menos de 24 horas' : 'We respond within 24 hours'}</p>
                                </div>
                            </div>

                            <div className="p-6 sm:p-8 bg-[radial-gradient(circle_at_top,_rgba(13,195,131,0.08),_transparent_34%),linear-gradient(180deg,#ffffff_0%,#f8fbfd_100%)]">
                                <div className="mb-8">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe7dd] bg-[#eff9f4] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#0b8e60]">
                                        <BrandIcon name="CheckCircle" color="green" size={12} weight="fill" />
                                        {es ? 'Formulario de Contacto Profesional' : 'Professional Contact Form'}
                                    </span>
                                    <h3 className="mt-4 text-2xl font-extrabold text-[#1e2c29]">
                                        {es ? 'Consultas sobre piloto, alianzas y colaboración' : 'Pilot, partnership and collaboration enquiries'}
                                    </h3>
                                </div>

                                {submitSuccess && (
                                    <div role="status" className="mb-6 rounded-2xl border border-[#b8ead3] bg-[#effbf4] px-4 py-3 text-sm font-medium text-[#156f4f]">
                                        {submitSuccess}
                                    </div>
                                )}

                                {submitError && (
                                    <div role="alert" className="mb-6 rounded-2xl border border-[#f3c8c8] bg-[#fff6f6] px-4 py-3 text-sm font-medium text-[#b44747]">
                                        {submitError}
                                    </div>
                                )}

                                <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                                    {/* Required Core Details */}
                                    <div className="grid gap-5 md:grid-cols-2">
                                        <div>
                                            <label className={fieldLabelClass} htmlFor="firstName">
                                                {es ? 'Nombre' : 'First Name'} <span className="text-[#0dc383]">*</span>
                                            </label>
                                            <input
                                                id="firstName"
                                                name="firstName"
                                                type="text"
                                                className={getInputClass('firstName')}
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                onBlur={() => handleFieldBlur('firstName')}
                                                required
                                                aria-invalid={Boolean(getVisibleError('firstName'))}
                                                aria-describedby={getVisibleError('firstName') ? 'firstName-error' : undefined}
                                            />
                                            {getVisibleError('firstName') && (
                                                <p id="firstName-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">
                                                    {getVisibleError('firstName')}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className={fieldLabelClass} htmlFor="lastName">
                                                {es ? 'Apellidos' : 'Last Name'} <span className="text-[#0dc383]">*</span>
                                            </label>
                                            <input
                                                id="lastName"
                                                name="lastName"
                                                type="text"
                                                className={getInputClass('lastName')}
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                onBlur={() => handleFieldBlur('lastName')}
                                                required
                                                aria-invalid={Boolean(getVisibleError('lastName'))}
                                                aria-describedby={getVisibleError('lastName') ? 'lastName-error' : undefined}
                                            />
                                            {getVisibleError('lastName') && (
                                                <p id="lastName-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">
                                                    {getVisibleError('lastName')}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className={fieldLabelClass} htmlFor="email">
                                                {es ? 'Correo electrónico' : 'Email'} <span className="text-[#0dc383]">*</span>
                                            </label>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                className={getInputClass('email')}
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                onBlur={() => handleFieldBlur('email')}
                                                required
                                                aria-invalid={Boolean(getVisibleError('email'))}
                                                aria-describedby={getVisibleError('email') ? 'email-error' : undefined}
                                            />
                                            {getVisibleError('email') && (
                                                <p id="email-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">
                                                    {getVisibleError('email')}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className={fieldLabelClass} htmlFor="schoolName">
                                                {es ? 'Centro u organización' : 'School / Organisation'} <span className="text-[#0dc383]">*</span>
                                            </label>
                                            <input
                                                id="schoolName"
                                                name="schoolName"
                                                type="text"
                                                className={getInputClass('schoolName')}
                                                value={formData.schoolName}
                                                onChange={handleInputChange}
                                                onBlur={() => handleFieldBlur('schoolName')}
                                                required
                                                aria-invalid={Boolean(getVisibleError('schoolName'))}
                                                aria-describedby={getVisibleError('schoolName') ? 'schoolName-error' : undefined}
                                            />
                                            {getVisibleError('schoolName') && (
                                                <p id="schoolName-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">
                                                    {getVisibleError('schoolName')}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className={fieldLabelClass} htmlFor="message">
                                            {es ? '¿Cómo podemos ayudarte?' : 'How can we help?'} <span className="text-[#0dc383]">*</span>
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            className={`${getInputClass('message')} resize-y min-h-[144px]`}
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            onBlur={() => handleFieldBlur('message')}
                                            required
                                            aria-invalid={Boolean(getVisibleError('message'))}
                                            aria-describedby={getVisibleError('message') ? 'message-error' : undefined}
                                        />
                                        {getVisibleError('message') && (
                                            <p id="message-error" role="alert" className="mt-2 text-xs font-semibold text-red-600">
                                                {getVisibleError('message')}
                                            </p>
                                        )}
                                    </div>

                                    {/* Optional Additional Details */}
                                    <div className="rounded-[1.6rem] border border-[#e1e8ee] bg-[#f8fbfd] p-5 space-y-5">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#1d4c73]/70">
                                                {es ? 'Información adicional (opcional)' : 'Additional details (optional)'}
                                            </p>
                                            <span className="text-xs text-[#1d4c73]/60">
                                                {es ? 'Nos ayuda a contextualizar nuestra respuesta' : 'Helps us tailor our response'}
                                            </span>
                                        </div>
                                        <div className="grid gap-5 md:grid-cols-2">
                                            <div>
                                                <label className={fieldLabelClass} htmlFor="phoneNumber">
                                                    {es ? 'Teléfono' : 'Phone Number'}{' '}
                                                    <span className="text-xs font-medium text-[#1d4c73]/50">({es ? 'opcional' : 'optional'})</span>
                                                </label>
                                                <input id="phoneNumber" name="phoneNumber" type="tel" className={fieldClass} value={formData.phoneNumber} onChange={handleInputChange} />
                                            </div>
                                            <div>
                                                <label className={fieldLabelClass} htmlFor="jobTitle">
                                                    {es ? 'Cargo' : 'Job Title'}{' '}
                                                    <span className="text-xs font-medium text-[#1d4c73]/50">({es ? 'opcional' : 'optional'})</span>
                                                </label>
                                                <input id="jobTitle" name="jobTitle" type="text" className={fieldClass} value={formData.jobTitle} onChange={handleInputChange} />
                                            </div>
                                            <div>
                                                <label className={fieldLabelClass} htmlFor="schoolType">
                                                    {es ? 'Tipo de centro' : 'School Type'}{' '}
                                                    <span className="text-xs font-medium text-[#1d4c73]/50">({es ? 'opcional' : 'optional'})</span>
                                                </label>
                                                <select id="schoolType" name="schoolType" className={fieldClass} value={formData.schoolType} onChange={handleInputChange}>
                                                    <option value="">{es ? 'Seleccionar tipo de centro' : 'Select school type'}</option>
                                                    {SCHOOL_TYPE_OPTIONS.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {es ? option.labelEs : option.labelEn}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className={fieldLabelClass} htmlFor="schoolSize">
                                                    {es ? 'Tamaño del centro' : 'School Size'}{' '}
                                                    <span className="text-xs font-medium text-[#1d4c73]/50">({es ? 'opcional' : 'optional'})</span>
                                                </label>
                                                <select id="schoolSize" name="schoolSize" className={fieldClass} value={formData.schoolSize} onChange={handleInputChange}>
                                                    <option value="">{es ? 'Seleccionar tamaño' : 'Select school size'}</option>
                                                    {SCHOOL_SIZE_OPTIONS.map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {es ? option.labelEs : option.labelEn}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className={fieldLabelClass} htmlFor="contactMethod">
                                                {es ? 'Método de contacto preferido' : 'Preferred Contact Method'}{' '}
                                                <span className="text-xs font-medium text-[#1d4c73]/50">({es ? 'opcional' : 'optional'})</span>
                                            </label>
                                            <select id="contactMethod" name="contactMethod" className={fieldClass} value={formData.contactMethod} onChange={handleInputChange}>
                                                <option value="">{es ? 'Seleccionar método de contacto' : 'Select a contact method'}</option>
                                                {CONTACT_METHOD_OPTIONS.map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {es ? option.labelEs : option.labelEn}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className={`space-y-4 rounded-[1.6rem] border p-5 transition-colors ${getVisibleError('privacyConsent') ? 'border-red-400 bg-red-50/40' : 'border-[#e1e8ee] bg-white/80'}`}>
                                        <div>
                                            <label className="flex items-start gap-3">
                                                <input
                                                    id="privacyConsent"
                                                    name="privacyConsent"
                                                    type="checkbox"
                                                    className={checkboxClass}
                                                    checked={formData.privacyConsent}
                                                    onChange={handleCheckboxChange}
                                                    required
                                                    aria-invalid={Boolean(getVisibleError('privacyConsent'))}
                                                    aria-describedby={getVisibleError('privacyConsent') ? 'privacyConsent-error' : undefined}
                                                />
                                                <span className="text-sm leading-relaxed text-[#1d4c73]">
                                                    {es ? (
                                                        <>
                                                            Sí, acepto el tratamiento de mis datos personales con el fin de responder a mi consulta. Entiendo que mi información será gestionada conforme a la{' '}
                                                            <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#1d4c73] underline decoration-[#0dc383]/60 underline-offset-4">
                                                                Política de Privacidad
                                                            </a>
                                                            {' '}y que puedo solicitar la eliminación de mis datos en cualquier momento escribiendo a info@animikindsolutions.com. <span className="text-[#0dc383] font-bold">*</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            Yes, I agree to the processing of my personal data for the purpose of responding to my inquiry. I understand that my information will be handled in accordance with the{' '}
                                                            <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[#1d4c73] underline decoration-[#0dc383]/60 underline-offset-4">
                                                                Privacy Policy
                                                            </a>
                                                            {' '}and that I can request the deletion of my data at any time by contacting info@animikindsolutions.com. <span className="text-[#0dc383] font-bold">*</span>
                                                        </>
                                                    )}
                                                </span>
                                            </label>
                                            {getVisibleError('privacyConsent') && (
                                                <p id="privacyConsent-error" role="alert" className="mt-2 ml-8 text-xs font-semibold text-red-600">
                                                    {getVisibleError('privacyConsent')}
                                                </p>
                                            )}
                                        </div>

                                        <label className="flex items-start gap-3">
                                            <input
                                                id="marketingConsent"
                                                name="marketingConsent"
                                                type="checkbox"
                                                className={checkboxClass}
                                                checked={formData.marketingConsent}
                                                onChange={handleCheckboxChange}
                                            />
                                            <span className="text-sm leading-relaxed text-[#1d4c73]/80">
                                                {es
                                                    ? 'Sí, me gustaría recibir correos con novedades, noticias y actualizaciones de AnimiKind Ecosystem '
                                                    : 'Yes, I would like to receive emails with updates, news and promotions from Animikind Ecosystem '}
                                                <span className="text-xs font-medium text-[#1d4c73]/50">({es ? 'opcional' : 'optional'})</span>
                                            </span>
                                        </label>
                                    </div>

                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                        <p className="text-xs leading-relaxed text-[#1d4c73]/60">
                                            {es
                                                ? 'Solo son obligatorios los campos marcados con * (nombre, correo, organización, mensaje) y el consentimiento de privacidad.'
                                                : 'Only fields marked with * (name, email, organisation, message) and the privacy consent are required.'}
                                        </p>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold transition-all ${
                                                isSubmitting
                                                    ? 'cursor-not-allowed bg-[#d8e3ea] text-[#7e97aa]'
                                                    : 'cursor-pointer bg-gradient-to-r from-[#0dc383] to-[#0aa872] text-white shadow-lg shadow-[#0dc383]/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#0dc383]/35 active:scale-[0.99]'
                                            }`}
                                        >
                                            {isSubmitting ? (es ? 'Enviando...' : 'Sending...') : (es ? 'Enviar' : 'Submit')}
                                            <BrandIcon name="ArrowRight" color={isSubmitting ? '#7e97aa' : 'white'} size={15} weight="bold" />
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
                                                                );
};

                                                                export default ContactPage;
