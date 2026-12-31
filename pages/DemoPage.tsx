import React, { useEffect } from 'react';
import { AlertCircle, Lock } from 'lucide-react';
import { BrandIcon } from '../components/BrandIcon';
import { useLanguage } from '../contexts/LanguageContext';
import { cloudinaryMedia } from '../data/cloudinaryMedia';
import PrototypeNoticeBanner from '../components/PrototypeNoticeBanner';

const featureCards = [
    {
        title: 'Live Platform Tour',
        description: 'A real-time look at the School Panel dashboard to visualise how risk alerts and emotional insights are presented to your team.',
        icon: 'ChartLine' as const,
    },
    {
        title: 'AnImiKind Academy Preview',
        description: 'A walkthrough of our digital training hub, including CPD-aligned resources for staff and gamified emotional literacy courses for students.',
        icon: 'Graduation' as const,
    },
    {
        title: 'Ecosystem Workflow',
        description: 'How the student app securely connects with your safeguarding system to bridge communication gaps.',
        icon: 'Network' as const,
    },
    {
        title: 'Q&A',
        description: 'A dedicated space to discuss integration, data privacy (GDPR), and alignment with KCSIE requirements.',
        icon: 'HandshakeSimple' as const,
    },
];

const DemoPage: React.FC = () => {
    const { lang } = useLanguage();
    const es = lang === 'es';

    useEffect(() => {
        document.title = lang === 'en'
            ? 'Coming Soon – Commercial Launch Phase – AnImiKind'
            : 'Próximamente – Fase Comercial – AnImiKind';
    }, [lang]);

    return (
        <div className="pt-16">
            <section className="relative w-full min-h-[360px] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#061529] via-[#0b2340] to-[#1d4c73]" />
                <div className="absolute inset-0 opacity-[0.08]">
                    <svg className="w-full h-full" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMid slice">
                        {[[70, 90, 260, 140], [260, 140, 470, 70], [470, 70, 690, 150], [690, 150, 920, 80], [920, 80, 1120, 170], [160, 280, 420, 230], [420, 230, 690, 290]].map(([x1, y1, x2, y2], i) => (
                            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0dc383" strokeWidth="1.2" strokeDasharray="6 10" />
                        ))}
                        {[[70, 90], [260, 140], [470, 70], [690, 150], [920, 80], [1120, 170], [160, 280], [420, 230], [690, 290]].map(([cx, cy], i) => (
                            <circle key={i} cx={cx} cy={cy} r="3.5" fill="#0dc383" />
                        ))}
                    </svg>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 w-full">
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
                        <div className="text-center lg:text-left">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0dc383]/20 border border-[#0dc383]/40 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-6">
                                <BrandIcon name="Calendar" color="green" size={13} weight="bold" />
                                {es ? 'Próximamente · Fase Comercial' : 'Coming Soon · Commercial Phase'}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-5">
                                {es
                                    ? 'Disponible Próximamente — Inicio de la Fase Comercial'
                                    : 'Available Soon — Launching with the Commercial Phase'}
                            </h1>
                                <p className="text-white/90 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                    {es
                                        ? 'Esta funcionalidad se habilitará próximamente cuando inicie la fase comercial de la plataforma AnImiKind. Mientras tanto, descubre los pilares del ecosistema y cómo apoyará el bienestar emocional escolar.'
                                        : 'This feature will be enabled soon when the commercial phase of the AnImiKind platform begins. In the meantime, explore the ecosystem overview and how it is designed to support early identification, safeguarding, and emotional wellbeing in schools.'}
                                </p>
                        </div>

                        <div className="relative flex justify-center lg:justify-end">
                            <div className="absolute inset-0 blur-3xl bg-[#0dc383]/15 rounded-full scale-75" />
                            <img
                                src={cloudinaryMedia.demo.heroImage}
                                alt="AnImiKind Ecosystem Preview"
                                className="relative z-10 w-full max-w-[460px] rounded-[2rem] border border-white/10 shadow-2xl object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <PrototypeNoticeBanner />

            <section className="py-16 bg-[#f4f7fb]">
                <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
                    <div className="relative bg-white rounded-[2.2rem] border-2 border-red-200 shadow-2xl overflow-hidden">
                        {/* Prominent red notice: pilot stage */}
                        <div
                            role="alert"
                            className="bg-gradient-to-r from-red-50 via-red-100/80 to-red-50 border-b-2 border-red-300 px-6 sm:px-10 py-5"
                        >
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
                                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600 text-white text-xs font-extrabold uppercase tracking-wider shrink-0 shadow-sm">
                                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    {es ? 'Guided Demo — Fase Piloto' : 'Guided Demo — Pilot Stage'}
                                </span>
                                <p className="text-sm sm:text-base font-bold text-red-900 leading-snug">
                                    {es
                                        ? 'Las reservas públicas aún no están abiertas. Se pueden concertar recorridos guiados de forma privada con centros educativos interesados en participar en el piloto.'
                                        : 'Public demo booking is not yet open. Guided walkthroughs can be arranged privately with schools interested in taking part in the pilot.'}
                                </p>
                            </div>
                        </div>

                        {/* Visually disabled booking content */}
                        <div className="relative p-8 md:p-12 text-center bg-slate-50/70">
                            <div className="opacity-55 grayscale-[35%] pointer-events-none select-none" aria-disabled="true">
                                <button
                                    type="button"
                                    disabled
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-slate-400 text-white font-bold text-base cursor-not-allowed shadow-none"
                                >
                                    <Lock className="w-4 h-4" aria-hidden="true" />
                                    {es ? 'Disponible en Fase Comercial' : 'Available in Commercial Phase'}
                                </button>

                                <p className="mt-8 text-[#1d4c73]/80 text-base md:text-lg leading-relaxed max-w-4xl mx-auto">
                                    {es
                                        ? 'Conoce en detalle el ecosistema AnImiKind, la solución de salvaguarda proactiva impulsada por IA ética. Descubre cómo nuestra plataforma está diseñada para ayudar a los centros educativos a identificar señales tempranas de malestar emocional y acoso, fortaleciendo el apoyo al alumnado y reduciendo la carga administrativa.'
                                        : 'Explore the AnImiKind ecosystem—the proactive safeguarding solution powered by ethical AI. Discover how our platform is designed to help schools identify early signs of emotional distress and bullying, ensuring robust support for students while reducing administrative workload.'}
                                </p>

                                <div className="relative mt-8 rounded-[2rem] overflow-hidden border border-[#dfe6ee] shadow-lg">
                                    <img
                                        src={cloudinaryMedia.demo.walkthroughImage}
                                        alt="AnImiKind Ecosystem Overview"
                                        className="w-full h-auto object-cover"
                                    />
                                    <div className="absolute inset-0 bg-slate-900/20" />
                                </div>

                                <button
                                    type="button"
                                    disabled
                                    className="mt-8 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-slate-400 text-white font-bold text-base cursor-not-allowed shadow-none"
                                >
                                    <Lock className="w-4 h-4" aria-hidden="true" />
                                    {es ? 'Disponible en Fase Comercial' : 'Available in Commercial Phase'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-20 bg-[#f4f7fb]">
                <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
                    <div className="mb-8 text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#1d4c73]/12 text-[#1d4c73] text-xs font-bold tracking-widest uppercase mb-4">
                            <BrandIcon name="Eye" color="navy" size={13} weight="bold" />
                            {es ? 'Qué incluye el ecosistema:' : 'What the platform covers:'}
                        </span>
                    </div>

                    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
                        {featureCards.map((card, index) => (
                            <div
                                key={card.title}
                                className="bg-white rounded-[1.8rem] border border-[#dfe6ee] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
                            >
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: index % 2 === 0 ? 'rgba(13,195,131,0.12)' : 'rgba(29,76,115,0.1)', border: `1.5px solid ${index % 2 === 0 ? 'rgba(13,195,131,0.3)' : 'rgba(29,76,115,0.2)'}` }}>
                                    <BrandIcon name={card.icon} color={index % 2 === 0 ? 'green' : 'navy'} size={24} weight="duotone" />
                                </div>
                                <h3 className="text-xl font-extrabold text-[#1e2c29] mb-3">{card.title}</h3>
                                <p className="text-sm leading-relaxed text-[#1d4c73]/78">{card.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DemoPage;
