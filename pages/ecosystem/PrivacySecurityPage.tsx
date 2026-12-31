import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { BrandIcon, IconBadge } from '../../components/BrandIcon';
import PrototypeNoticeBanner from '../../components/PrototypeNoticeBanner';

const PrivacySecurityPage: React.FC = () => {
    const { lang } = useLanguage();
    const es = lang === 'es';

    useEffect(() => {
        document.title = es
            ? 'Seguridad Digital: Privacidad y Seguridad – AnImiKind'
            : 'Digital Safety: Privacy & Security – AnImiKind';
    }, [lang]);

    return (
        <div className="pt-16">

            {/* ══ HERO ══ */}
            <section className="relative w-full min-h-[460px] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#061529] via-[#0b2340] to-[#1d4c73]" />

                {/* Animated floating nodes */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid slice">
                    {[[120, 90], [340, 200], [600, 80], [820, 230], [1050, 110], [200, 340], [700, 370], [980, 310]].map(([cx, cy], i) => (
                        <circle key={`n${i}`} cx={cx} cy={cy} r="5" fill="#0dc383" />
                    ))}
                    {[[120, 90, 340, 200], [340, 200, 600, 80], [600, 80, 820, 230], [820, 230, 1050, 110], [120, 90, 600, 80], [340, 200, 820, 230], [200, 340, 700, 370], [700, 370, 980, 310], [600, 80, 700, 370]].map(([x1, y1, x2, y2], i) => (
                        <line key={`l${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0dc383" strokeWidth="1" strokeDasharray="5 5" />
                    ))}
                </svg>

                {/* Shield watermark */}
                <div className="absolute right-0 top-0 h-full w-[460px] flex items-center justify-center opacity-[0.05] pointer-events-none">
                    <BrandIcon name="ShieldCheck" color="green" size={460} weight="duotone" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 py-20 text-center">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0dc383]/20 border border-[#0dc383]/40 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-6">
                        <BrandIcon name="ShieldCheck" color="green" size={13} weight="bold" />
                        {es ? 'Red de Seguridad Emocional Digital' : 'Digital Emotional Safety Net'}
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5">
                        {es
                            ? <><span className="text-[#0dc383]">Seguridad Digital</span><br />Privacidad y Protección</>
                            : <><span className="text-[#0dc383]">Digital Safety</span><br />Privacy & Protection</>}
                    </h1>
                    <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                        {es
                            ? 'No monitorizamos a los alumnos — los empoderamos. AnimiKind combina Inteligencia Artificial Ética basada en taxonomía, consentimiento activo liderado por el estudiante y salvaguardia con supervisión humana (Human-in-the-Loop) en una red de seguridad digital unificada.'
                            : 'We don’t monitor students — we empower them. AnimiKind combines taxonomy-based Ethical AI, student-led active consent, and human-in-the-loop safeguarding into a unified digital safety net.'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {(es
                            ? ['Safety by Design', 'GDPR · UK GDPR', 'OSA Compliance', 'KCSIE 2026', 'Cifrado de Acceso Cero']
                            : ['Safety by Design', 'GDPR · UK GDPR', 'OSA Compliance', 'KCSIE 2026', 'Zero-Access Encryption']
                        ).map((tag, i) => (
                            <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-semibold">
                                <BrandIcon name="CheckCircle" color="green" size={13} weight="fill" />
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <PrototypeNoticeBanner />

            <style>{`
                @keyframes floatNode { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeSlideUp { animation: fadeSlideUp 0.55s cubic-bezier(0.22,0.68,0,1.2) both; }
            `}</style>

            {/* ══ SECTION 1 — CONTEXT: PARADIGM SHIFT ══ */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                    {/* Introduction outside container */}
                    <div className="max-w-4xl mx-auto text-center mb-12 animate-fadeSlideUp">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/25 text-[#0b8e60] text-xs font-bold tracking-widest uppercase mb-4">
                            {es ? 'El Nuevo Paradigma E-AI' : 'The New E-AI Paradigm'}
                        </span>
                        <p className="text-lg md:text-xl text-[#1e2c29] leading-relaxed font-medium">
                            {es
                                ? 'El nuevo paradigma de la Inteligencia Artificial Emocional (E-AI) de AnimiKind busca romper con los sistemas tradicionales de salvaguardia escolar (basados en el filtrado reactivo por palabras clave) para instaurar un modelo Proactivo basado en un enfoque predictivo, preventivo y centrado en la persona, diseñado esencialmente para la identificación temprana de conductas y situaciones que representen un potencial riesgo asociados al bullying y cyberbullying.'
                                : "AnimiKind's new Emotional Artificial Intelligence (E-AI) paradigm seeks to move beyond traditional school safeguarding systems (reliant on reactive keyword filtering) to establish a Proactive model built on a predictive, preventive, and person-centred approach — designed essentially for the early identification of behaviours and situations representing potential risk associated with bullying and cyberbullying."}
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-0 rounded-[2rem] overflow-hidden shadow-2xl border border-[#e5eaf0]">

                        {/* Left — dark panel */}
                        <div className="bg-[#1d4c73] p-10 lg:p-14 flex flex-col justify-center gap-6">
                            <div className="flex items-center gap-4">
                                <IconBadge name="ShieldCheck" color="green" size="lg" bg="rgba(13,195,131,0.15)" />
                                <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug">
                                    {es
                                        ? 'Del Keyword-Matching a la Prosodia Afectiva'
                                        : 'From Keyword-Matching to Affective Prosody'}
                                </h2>
                            </div>
                            <p className="text-white/90 text-base md:text-lg leading-relaxed">
                                {es
                                    ? 'Los sistemas State-of-the-Art tradicionales basados en palabras clave sufren de un alto volumen de falsos positivos y no logran detectar los casos silenciosos de acoso o angustia.'
                                    : 'Traditional State-of-the-Art keyword-based systems suffer from a high volume of false positives and fail to detect silent cases of bullying or emotional distress.'}
                            </p>
                            <div className="space-y-4">
                                <div className="rounded-2xl bg-[#0dc383]/15 border border-[#0dc383]/30 p-5">
                                    <h3 className="text-[#0dc383] text-sm font-extrabold uppercase tracking-wider mb-1.5">
                                        {es
                                            ? 'Innovación mediante Prosodia Afectiva Longitudinal'
                                            : 'Innovation via Longitudinal Affective Prosody'}
                                    </h3>
                                    <p className="text-white/90 text-sm leading-relaxed">
                                        {es
                                            ? 'AnimiKind utiliza el motor E-AI (modelos fundacionales ajustados con PEFT/LoRA) para evaluar la capa afectiva y los patrones emocionales a lo largo del tiempo, identificando cambios sutiles en el tono o retraimiento emocional.'
                                            : 'AnimiKind uses the E-AI engine (foundational models fine-tuned with PEFT/LoRA) to evaluate the affective layer and emotional patterns over time, identifying subtle shifts in tone or emotional withdrawal.'}
                                    </p>
                                </div>
                                <div className="rounded-2xl bg-white/10 border border-white/20 p-5">
                                    <h3 className="text-[#eec843] text-sm font-extrabold uppercase tracking-wider mb-1.5">
                                        {es
                                            ? 'Reducción de la fricción operativa'
                                            : 'Reducing Operational Friction'}
                                    </h3>
                                    <p className="text-white/90 text-sm leading-relaxed">
                                        {es
                                            ? 'Al analizar el contexto y la evolución longitudinal, el sistema busca filtrar el ruido cotidiano para reducir las falsas alarmas que saturan a los equipos escolares.'
                                            : 'By analysing context and longitudinal evolution, the system seeks to filter everyday noise in order to reduce the false alarms that overwhelm school teams.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right — stat cards */}
                        <div className="bg-[#f4f7fb] p-10 lg:p-14 flex flex-col justify-center gap-4">
                            <h3 className="text-xl font-bold text-[#1e2c29] mb-1">
                                {es ? 'Por qué Importa' : 'Why It Matters'}
                            </h3>
                            {[
                                {
                                    val: es ? '~18,1%' : '~18.1%',
                                    label: es
                                        ? 'Cerca del 18,1% de los niños, niñas y adolescentes que sufren acoso online no se lo cuentan a nadie.'
                                        : 'Around 18.1% of children and young people experiencing online bullying do not tell anyone.',
                                    source: 'ONS, 2024',
                                    icon: 'EyeSlash' as const,
                                    color: 'navy' as const,
                                    badge: null,
                                },
                                {
                                    val: '21%–25%',
                                    label: es
                                        ? 'En Inglaterra, el 21% del alumnado de secundaria (Years 7–13) —y hasta el 25% en Key Stage 3— reportó haber sufrido acoso en los últimos 12 meses.'
                                        : 'In England, 21% of secondary pupils (Years 7–13) — and up to 25% in Key Stage 3 — reported experiencing bullying in the previous 12 months.',
                                    source: 'DfE, 2025',
                                    icon: 'Warning' as const,
                                    color: 'green' as const,
                                    badge: null,
                                },
                                {
                                    val: '55%',
                                    label: es
                                        ? 'Más de la mitad (55%) de los DSLs describen su carga de trabajo como un riesgo estratégico significativo.'
                                        : 'More than half (55%) of DSLs describe their workload as a significant strategic risk.',
                                    source: es ? 'Education News, mayo 2026' : 'Education News, May 2026',
                                    icon: 'ShieldCheck' as const,
                                    color: 'navy' as const,
                                    badge: null,
                                },
                                {
                                    val: es ? 'Hasta 40%' : 'Up to 40%',
                                    label: es
                                        ? 'Objetivo de AnimiKind: recuperar hasta un 40% de capacidad administrativa en los DSLs reduciendo falsos positivos, un indicador que se medirá durante la fase piloto.'
                                        : 'AnimiKind target: reclaim up to 40% of DSL administrative capacity by reducing false positives — an indicator to be measured during the pilot phase.',
                                    source: es ? 'Indicador objetivo · Fase Piloto' : 'Target KPI · Pilot Phase',
                                    icon: 'TrendUp' as const,
                                    color: 'green' as const,
                                    badge: es ? 'Objetivo Piloto' : 'Pilot Target',
                                },
                            ].map((s, i) => (
                                <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-4 border border-[#e5eaf0] shadow-sm hover:shadow-md transition-shadow animate-fadeSlideUp" style={{ animationDelay: `${i * 70}ms` }}>
                                    <div className="mt-0.5 flex-shrink-0">
                                        <IconBadge name={s.icon} color={s.color} size="sm" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-2xl font-extrabold text-[#1e2c29]">{s.val}</span>
                                            {s.badge && (
                                                <span className="px-2.5 py-0.5 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/30 text-[#0b8e60] text-[10px] font-extrabold uppercase tracking-wider">
                                                    {s.badge}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-[#1d4c73]/80 font-medium leading-relaxed mt-1">{s.label}</p>
                                        <p className="text-[11px] text-[#1d4c73]/50 font-semibold mt-1">{s.source}</p>
                                    </div>
                                </div>
                            ))}
                            <p className="text-[11px] text-[#1d4c73]/60 leading-relaxed pt-2 border-t border-[#dfe6ee]">
                                {es
                                    ? 'Fuentes: Office for National Statistics (ONS, 2024); Department for Education (DfE, 2025); Education News (mayo 2026). El indicador de recuperación de capacidad DSL (hasta 40%) corresponde al objetivo a validar durante la fase piloto de AnimiKind.'
                                    : 'Sources: Office for National Statistics (ONS, 2024); Department for Education (DfE, 2025); Education News (May 2026). The DSL administrative capacity target (up to 40%) is a pilot-phase validation metric.'}
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* ══ SECTION 1B — EAI PARADIGM OPERATION (PILOT FOCUS) ══ */}
            <section className="py-20 bg-gradient-to-b from-[#f4f7fb] via-[#f8fafc] to-white border-t border-[#e5eaf0]">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                    {/* Header */}
                    <div className="text-center max-w-4xl mx-auto mb-12 animate-fadeSlideUp">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/25 text-[#0b8e60] text-xs font-bold tracking-widest uppercase mb-4">
                            <BrandIcon name="Brain" color="green" size={13} weight="bold" />
                            {es ? 'Enfoque para Piloto' : 'Pilot Focus'}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e2c29] tracking-tight">
                            {es
                                ? 'Funcionamiento del Paradigma EAI de AnimiKind'
                                : "How AnimiKind's EAI Paradigm Operates"}
                        </h2>
                        <p className="mt-3 text-[#1d4c73]/75 text-base md:text-lg leading-relaxed">
                            {es
                                ? 'Arquitectura operativa diseñada para validación piloto: análisis afectivo longitudinal, valoración no diagnóstica y control humano en cada decisión.'
                                : 'Operational architecture designed for pilot validation: longitudinal affective analysis, non-diagnostic risk framing, and human oversight at every step.'}
                        </p>
                    </div>

                    {/* 3 Foundational Pillars */}
                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        {[
                            {
                                icon: 'TrendUp' as const,
                                color: 'green' as const,
                                accentHex: '#0dc383',
                                title: es ? 'Reducción de la fricción operativa' : 'Reducing Operational Friction',
                                body: es
                                    ? 'El análisis contextual y longitudinal de la IA busca filtrar el ruido cotidiano y reducir de forma significativa las falsas alarmas que saturan a los equipos escolares.'
                                    : 'Contextual and longitudinal AI analysis is designed to filter everyday noise and significantly reduce the false alarms that overwhelm school teams.',
                            },
                            {
                                icon: 'Brain' as const,
                                color: 'navy' as const,
                                accentHex: '#1d4c73',
                                title: es ? 'Modelo de Inteligencia Artificial Ética (EAI)' : 'Ethical Artificial Intelligence (EAI) Model',
                                body: es
                                    ? 'Se fundamenta en la «Taxonomía de conductas y situaciones asociadas a Bullying y Cyberbullying» para evaluar riesgos bajo principios de empatía, objetividad, legalidad y seguridad, emitiendo valoraciones no diagnósticas.'
                                    : 'Grounded in the "Taxonomy of Behaviours and Situations Associated with Bullying and Cyberbullying" to assess potential risks under principles of empathy, objectivity, legality, and safety, issuing non-diagnostic assessments.',
                            },
                            {
                                icon: 'ShieldCheck' as const,
                                color: 'green' as const,
                                accentHex: '#0dc383',
                                title: es ? 'Fase de Detección Temprana' : 'Early Detection Phase',
                                body: es
                                    ? 'Primer paso del flujo operativo de cuatro fases que inicia de forma voluntaria en la aplicación AnimiKind y que será evaluado junto a centros educativos durante la fase piloto.'
                                    : 'The opening stage of a four-phase operational workflow initiated voluntarily inside the AnimiKind App and designed to be validated with schools during the pilot phase.',
                            },
                        ].map((pillar, i) => (
                            <div
                                key={i}
                                className="group bg-white rounded-[1.75rem] p-7 border border-[#e5eaf0] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fadeSlideUp flex flex-col"
                                style={{ animationDelay: `${i * 80}ms` }}
                            >
                                <div className="mb-4">
                                    <IconBadge name={pillar.icon} color={pillar.color} size="md" />
                                </div>
                                <h3 className="text-lg font-extrabold text-[#1e2c29] mb-2.5 leading-snug">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-[#1d4c73]/75 leading-relaxed flex-1">
                                    {pillar.body}
                                </p>
                                <div
                                    className="mt-5 h-[2px] w-10 group-hover:w-full transition-all duration-500 rounded-full"
                                    style={{ background: pillar.accentHex }}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Language-specific EAI Workflow Visual */}
                    <figure className="max-w-5xl mx-auto mb-14 animate-fadeSlideUp">
                        <div className="rounded-[2rem] overflow-hidden bg-white border border-[#e5eaf0] shadow-2xl">
                            <img
                                src={
                                    es
                                        ? 'https://res.cloudinary.com/djybwowo6/image/upload/v1798681684/Screenshot_2026-12-31_at_00.50.10_hceu21.png'
                                        : 'https://res.cloudinary.com/djybwowo6/image/upload/v1798681844/Gemini_Generated_Image_5be5b69ed8b9d0a5_ej4get.jpg'
                                }
                                alt={
                                    es
                                        ? 'Diagrama del flujo operativo de cuatro fases del paradigma EAI de AnimiKind'
                                        : 'Four-phase operational workflow diagram of the AnimiKind EAI paradigm'
                                }
                                loading="eager"
                                decoding="async"
                                className="w-full h-auto block"
                            />
                        </div>
                        <figcaption className="mt-3 text-center text-xs text-[#1d4c73]/60 font-medium">
                            {es
                                ? 'Esquema ilustrativo del flujo operativo en cuatro fases previsto para validación piloto con centros educativos.'
                                : 'Illustrative overview of the four-phase operational workflow prepared for pilot validation with partner schools.'}
                        </figcaption>
                    </figure>

                    {/* 4 Phases of the Operational Workflow */}
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-10">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-[#1d4c73]/10 border border-[#1d4c73]/20 text-[#1d4c73] text-xs font-bold tracking-widest uppercase mb-3">
                                {es ? 'Flujo Operativo · 4 Fases' : 'Operational Workflow · 4 Phases'}
                            </span>
                            <h3 className="text-2xl md:text-3xl font-extrabold text-[#1e2c29] tracking-tight">
                                {es ? 'Las Fases del Flujo Operativo' : 'The Four Operational Phases'}
                            </h3>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                {
                                    num: '01',
                                    badge: 'AnimiKind App',
                                    accentHex: '#0dc383',
                                    icon: 'DeviceMobile' as const,
                                    color: 'green' as const,
                                    title: es ? 'Detección temprana (AnimiKind App)' : 'Early Detection (AnimiKind App)',
                                    body: es
                                        ? 'A través del chat de acompañamiento o el diario emocional, la Inteligencia Artificial Ética (EAI) analiza de forma voluntaria lo que expresa el estudiante y lo contrasta con los criterios de nuestra «Taxonomía de conductas y situaciones asociadas a Bullying y Cyberbullying» para identificar posibles señales de riesgo.'
                                        : 'Through the companion chat or emotional diary, Ethical Artificial Intelligence (EAI) voluntarily analyses what the student expresses and cross-references it against our "Taxonomy of Behaviours and Situations Associated with Bullying and Cyberbullying" to identify potential risk signals.',
                                },
                                {
                                    num: '02',
                                    badge: es ? 'Consentimiento Expreso' : 'Explicit Consent',
                                    accentHex: '#1d4c73',
                                    icon: 'ShieldCheck' as const,
                                    color: 'navy' as const,
                                    title: es ? 'Informe referencial y consentimiento' : 'Referential Report & Consent',
                                    body: es
                                        ? 'Si detecta indicios alineados con algún factor de riesgo, la app genera un reporte argumentado (no diagnóstico), ofrece recomendaciones básicas de bienestar y seguridad, y sugiere compartir el caso con el centro educativo. Nada se envía sin la aceptación expresa del estudiante.'
                                        : 'When cues align with a risk factor, the app generates a reasoned, non-diagnostic referential report, offers foundational wellbeing and safety guidance, and suggests sharing the case with the school. Nothing is sent without the student\'s explicit agreement.',
                                },
                                {
                                    num: '03',
                                    badge: 'School Panel · Human-in-the-Loop',
                                    accentHex: '#0dc383',
                                    icon: 'PresentationChart' as const,
                                    color: 'green' as const,
                                    title: es ? 'Validación y plan de acción (School Panel)' : 'Validation & Action Plan (School Panel)',
                                    body: es
                                        ? 'El personal docente revisa el informe en el panel y decide si procede intervenir. Si activa un protocolo de actuación, la EAI le asiste con recomendaciones seguras y estructuradas paso a paso, manteniendo siempre el control en manos humanas (Human-in-the-Loop).'
                                        : 'School staff review the report in the School Panel and decide whether intervention is appropriate. If an action protocol is activated, EAI assists with safe, structured step-by-step recommendations while keeping full decision-making control in human hands (Human-in-the-Loop).',
                                },
                                {
                                    num: '04',
                                    badge: es ? 'Aprendizaje y Prevención' : 'Learning & Prevention',
                                    accentHex: '#1d4c73',
                                    icon: 'TrendUp' as const,
                                    color: 'navy' as const,
                                    title: es ? 'Seguimiento y medición' : 'Follow-up & Measurement',
                                    body: es
                                        ? 'El centro educativo registra cada acción y su evolución en un solo lugar. La EAI facilita el seguimiento con recordatorios, genera reportes y analiza la efectividad de cada intervención frente a casos anteriores para mejorar la prevención escolar durante la fase piloto.'
                                        : 'The school records every action and its progress in one place. EAI supports follow-up with reminders, generates structured reports, and analyses the effectiveness of each intervention against previous cases to strengthen school prevention during the pilot phase.',
                                },
                            ].map((phase, i) => (
                                <div
                                    key={phase.num}
                                    className="bg-white rounded-[1.75rem] p-7 border-2 shadow-sm hover:shadow-xl transition-all duration-300 animate-fadeSlideUp flex flex-col"
                                    style={{ borderColor: `${phase.accentHex}26`, animationDelay: `${i * 75}ms` }}
                                >
                                    <div className="flex items-center justify-between gap-3 mb-4">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-sm font-extrabold text-white shadow-sm"
                                                style={{ background: phase.accentHex }}
                                            >
                                                {phase.num}
                                            </span>
                                            <span className="px-3 py-1 rounded-full bg-[#f4f7fb] border border-[#dfe6ee] text-[11px] font-bold text-[#1d4c73]">
                                                {phase.badge}
                                            </span>
                                        </div>
                                        <IconBadge name={phase.icon} color={phase.color} size="sm" />
                                    </div>
                                    <h4 className="text-lg font-extrabold text-[#1e2c29] mb-2.5 leading-snug">
                                        {phase.title}
                                    </h4>
                                    <p className="text-sm text-[#1d4c73]/80 leading-relaxed flex-1">
                                        {phase.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ══ SECTION 2 — SAFETY BY DESIGN ══ */}
            <section className="py-20 bg-[#f4f7fb]">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                    <div className="text-center mb-14">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#1d4c73]/10 border border-[#1d4c73]/20 text-[#1d4c73] text-xs font-bold tracking-widest uppercase mb-4">
                            {es ? 'Cumplimiento Estatutario' : 'Statutory Compliance'}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e2c29] tracking-tight">
                            {es ? '"Safety by Design" — Nativo en el Código' : '"Safety by Design" — Native to the Code'}
                        </h2>
                        <p className="mt-3 text-[#1d4c73]/70 max-w-2xl mx-auto">
                            {es
                                ? 'La seguridad digital en AnimiKind es intrínseca a su arquitectura, asegurando que las escuelas cumplan automáticamente con los marcos reguladores del Reino Unido.'
                                : 'Digital safety in AnimiKind is native to its architecture, ensuring schools automatically align with stringent UK regulatory frameworks.'}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: 'Scales' as const, color: 'green' as const,
                                accentHex: '#0dc383',
                                title: es ? 'Ley de Seguridad Online (OSA)' : 'Online Safety Act (OSA)',
                                subtitle: es ? 'Deber de Cuidado + Retirada y Notificación' : 'Duty of Care + Takedown & Reporting',
                                body: es
                                    ? 'El ecosistema cumple el deber de cuidado estatutario mitigando activamente los riesgos. La función de «Reporte con un Clic» (Comunikind) cumple el mandato de Retirada y Notificación de forma inmediata y sin fricción.'
                                    : 'The ecosystem fulfils the statutory Duty of Care by actively mitigating risks. The "One-Click Reporting" function (Comunikind) fulfils the Takedown & Reporting mandate instantly and without friction.',
                                tags: ['OSA 2023', es ? 'Un Clic' : 'One-Click', es ? 'Deber de Cuidado' : 'Duty of Care'],
                            },
                            {
                                icon: 'Certificate' as const, color: 'navy' as const,
                                accentHex: '#1d4c73',
                                title: es ? 'KCSIE y Preparación para Ofsted' : 'KCSIE & Ofsted Readiness',
                                subtitle: es ? 'Evidencia Digital Lista para Inspección' : 'Inspection-Ready Digital Evidence',
                                body: es
                                    ? 'Los motores de detección de riesgos y las herramientas de gestión de casos cronológicos están mapeados directamente a los requisitos de KCSIE, proporcionando las pistas de auditoría digital exactas que los inspectores de Ofsted necesitan para evaluar la provisión de salvaguarda.'
                                    : "The platform's risk-detection engines and chronological case management tools are mapped directly to KCSIE requirements, providing the exact digital audit trails Ofsted inspectors require to evaluate a school's safeguarding provision.",
                                tags: ['KCSIE 2026', 'Ofsted', es ? 'Auditoría Digital' : 'Digital Audit'],
                            },
                            {
                                icon: 'Lock' as const, color: 'green' as const,
                                accentHex: '#0dc383',
                                title: es ? 'Protección de Datos Estricta' : 'Strict Data Protection',
                                subtitle: es ? 'UK GDPR + Código de los Niños' : 'UK GDPR + The Children\'s Code',
                                body: es
                                    ? 'AnimiKind trata los datos de los alumnos como un tesoro sagrado. Emplea Cifrado de Acceso Cero (solo los «Adultos de Confianza» autorizados acceden a los expedientes) y aplica Minimización de Datos estricta conforme al Código de Diseño Apropiado para la Edad.'
                                    : 'AnimiKind treats student data as a sacred trust. It employs Zero-Access Encryption (only authorised "Trusted Adults" can access case files) and enforces strict Data Minimisation in compliance with the Age Appropriate Design Code.',
                                tags: ['UK GDPR', es ? 'Cifrado Cero' : 'Zero-Access', es ? 'Código de los Niños' : "Children's Code"],
                            },
                        ].map((card, i) => (
                            <div
                                key={i}
                                className="group flex flex-col bg-white rounded-[1.75rem] border-2 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fadeSlideUp"
                                style={{ borderColor: `${card.accentHex}44`, animationDelay: `${i * 100}ms` }}
                            >
                                <div className="flex items-center justify-center px-6 py-9" style={{ background: '#1d4c73' }}>
                                    <div
                                        className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                                        style={card.color === 'navy'
                                            ? { background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.25)' }
                                            : { background: `${card.accentHex}22`, border: `2px solid ${card.accentHex}55` }}
                                    >
                                        <BrandIcon name={card.icon} color={card.color === 'navy' ? 'white' : card.color} size={38} weight="duotone" />
                                    </div>
                                </div>
                                <div className="flex flex-col flex-1 px-7 py-6">
                                    <span className="text-[11px] font-extrabold tracking-widest uppercase mb-2" style={{ color: card.accentHex }}>{card.subtitle}</span>
                                    <h3 className="text-lg font-extrabold text-[#1e2c29] mb-3 leading-snug">{card.title}</h3>
                                    <p className="text-[#1d4c73]/70 text-sm leading-relaxed flex-1 mb-5">{card.body}</p>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {card.tags.map((tag, j) => (
                                            <span key={j} className="px-2.5 py-1 rounded-full text-[11px] font-bold border" style={{ color: card.accentHex, background: `${card.accentHex}12`, borderColor: `${card.accentHex}40` }}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="h-[3px] w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" style={{ background: `linear-gradient(to right, ${card.accentHex}, ${card.accentHex}44)` }} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══ SECTION 3 — PROACTIVE DETECTION VIA EAI ══ */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        {/* Text */}
                        <div className="space-y-6">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/20 text-[#0dc383] text-xs font-bold tracking-widest uppercase">
                                {es ? 'Detección Proactiva' : 'Proactive Detection'}
                            </span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e2c29] tracking-tight">
                                {es
                                    ? 'Inteligencia Artificial Ética (EAI): Detección Temprana Basada en Taxonomía'
                                    : 'Ethical Artificial Intelligence (EAI): Taxonomy-Based Early Detection'}
                            </h2>
                            <p className="text-[#1d4c73]/80 leading-relaxed text-base md:text-lg">
                                {es
                                    ? 'Las herramientas tradicionales de seguridad digital suelen depender del filtrado por palabras clave o esperar a que el estudiante presente una queja formal. En esta fase piloto, AnimiKind propone un enfoque distinto: un espacio de acompañamiento voluntario en la AnimiKind App (mediante el chat con la IA y el diario emocional) orientado a identificar posibles indicios de riesgo de forma temprana y no diagnóstica.'
                                    : 'Traditional digital safety tools often rely on keyword filtering or wait for the student to submit a formal complaint. In this pilot phase, AnimiKind proposes a different approach: a voluntary support space within the AnimiKind App (through the AI chat and emotional diary) designed to identify potential early risk cues in a non-diagnostic manner.'}
                            </p>
                            <div className="space-y-4">
                                {[
                                    {
                                        icon: 'Brain' as const, color: 'green' as const,
                                        title: es
                                            ? 'Contraste con Señales de Riesgo («Crisis Silenciosa»)'
                                            : 'Cross-Referencing Risk Cues ("Silent Crisis")',
                                        body: es
                                            ? 'A partir de las interacciones del estudiante, la EAI analiza el contexto y contrasta la información con los criterios base del instrumento propietario «Taxonomía de conductas y situaciones asociadas a Bullying y Cyberbullying». Este proceso busca identificar indicadores sutiles de posible angustia emocional o situaciones compatibles con acoso y ciberacoso, incluso cuando el estudiante tiende a minimizarlos o normalizarlos.'
                                            : 'From the student\'s voluntary interactions, EAI analyses context and cross-references information against the core criteria of our proprietary instrument, the "Taxonomy of Behaviours and Situations Associated with Bullying and Cyberbullying." This process seeks to surface subtle indicators of potential emotional distress or situations consistent with bullying and cyberbullying, even when a student tends to minimise or normalise them.',
                                    },
                                    {
                                        icon: 'Heartbeat' as const, color: 'gold' as const,
                                        title: es
                                            ? 'Informes Referenciales, Soporte y Escalada con Consentimiento'
                                            : 'Referential Reports, Support & Consent-Based Escalation',
                                        body: es
                                            ? 'Cuando se detecta una coincidencia con algún factor de riesgo de la taxonomía, la IA no emite diagnósticos ni ejecuta acciones autónomas: genera un informe referencial y argumentado y abre una incidencia dentro de la app. En paralelo, ofrece pautas básicas de bienestar y autocuidado, y recomienda al estudiante compartir el reporte con el School Panel. La escalada hacia el centro educativo solo se activa con el consentimiento expreso del estudiante, momento en el que el personal docente valida la información y decide si inicia un protocolo de intervención asistido (Human-in-the-Loop).'
                                            : 'When a match with a taxonomy risk factor is detected, the AI neither issues diagnoses nor takes autonomous action: it generates a reasoned referential report and opens a case record inside the app. In parallel, it offers foundational wellbeing and self-care guidance and recommends sharing the report with the School Panel. Escalation to the school is only triggered with the student\'s explicit consent, at which point school staff validate the information and decide whether to initiate an assisted intervention protocol (Human-in-the-Loop).',
                                    },
                                ].map((pt, i) => (
                                    <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-[#f4f7fb] border border-[#e5eaf0] hover:shadow-md transition-shadow animate-fadeSlideUp" style={{ animationDelay: `${i * 100}ms` }}>
                                        <div className="flex-shrink-0">
                                            <IconBadge name={pt.icon} color={pt.color} size="sm" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#1e2c29] text-sm mb-1">{pt.title}</p>
                                            <p className="text-[#1d4c73]/80 text-sm leading-relaxed">{pt.body}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right column: orbiting visual + Taxonomy document shortcut */}
                        <div className="flex flex-col items-center gap-10">
                            {/* Visual: floating shield with EAI nodes */}
                            <div className="relative flex items-center justify-center min-h-[340px] w-full max-w-[380px]">
                                <div className="w-56 h-56 rounded-full bg-gradient-to-br from-[#0dc383]/20 to-[#1d4c73]/10 border-2 border-[#0dc383]/30 flex items-center justify-center shadow-2xl">
                                    <BrandIcon name="Brain" color="green" size={96} weight="duotone" />
                                </div>
                                {/* Orbiting labels */}
                                {[
                                    { label: es ? 'Sentimiento' : 'Sentiment', top: '-4%', left: '50%', translateX: '-50%', delay: '0s' },
                                    { label: es ? 'Riesgo' : 'Risk', top: '42%', left: '96%', translateX: '-25%', delay: '0.4s' },
                                    { label: es ? 'Intervención' : 'Intervention', top: '88%', left: '50%', translateX: '-50%', delay: '0.8s' },
                                    { label: es ? 'Familia' : 'Family', top: '42%', left: '4%', translateX: '-75%', delay: '1.2s' },
                                ].map((node, i) => (
                                    <div
                                        key={i}
                                        className="absolute px-3 py-1.5 rounded-full bg-[#1d4c73] text-white text-xs font-bold shadow-lg animate-fadeSlideUp"
                                        style={{ top: node.top, left: node.left, transform: `translateX(${node.translateX})`, animationDelay: node.delay }}
                                    >
                                        {node.label}
                                    </div>
                                ))}
                                {/* Connector dots */}
                                {[0, 90, 180, 270].map((deg, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-3 h-3 rounded-full bg-[#0dc383] shadow-lg"
                                        style={{
                                            top: `calc(50% + ${Math.sin(deg * Math.PI / 180) * 110}px)`,
                                            left: `calc(50% + ${Math.cos(deg * Math.PI / 180) * 110}px)`,
                                            transform: 'translate(-50%, -50%)',
                                            animation: `floatNode ${2 + i * 0.3}s ease-in-out infinite`,
                                            animationDelay: `${i * 0.4}s`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Direct shortcut card to the Taxonomy manual (ES / EN) */}
                            <div className="w-full max-w-md rounded-[1.75rem] bg-[#f4f7fb] border-2 border-[#0dc383]/30 p-6 shadow-md hover:shadow-xl transition-all animate-fadeSlideUp">
                                <div className="flex items-start gap-3.5 mb-4">
                                    <div className="flex-shrink-0">
                                        <IconBadge name="BookOpen" color="green" size="sm" />
                                    </div>
                                    <div>
                                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#0b8e60] mb-1">
                                            {es ? 'Instrumento de Referencia EAI' : 'EAI Reference Instrument'}
                                        </span>
                                        <h3 className="text-base font-extrabold text-[#1e2c29] leading-snug">
                                            {es
                                                ? 'Taxonomía de conductas y situaciones asociadas a Bullying y Cyberbullying'
                                                : 'Taxonomy of Behaviours and Situations Associated with Bullying and Cyberbullying'}
                                        </h3>
                                    </div>
                                </div>
                                <p className="text-xs text-[#1d4c73]/75 leading-relaxed mb-5">
                                    {es
                                        ? 'Accede al manual completo de criterios base (12 secciones y fuentes académicas y normativas) utilizado para entrenar el enfoque no diagnóstico de la EAI.'
                                        : 'View the full core-criteria manual (12 sections plus academic and statutory sources) guiding AnimiKind’s non-diagnostic EAI framework.'}
                                </p>
                                <div className="flex flex-col sm:flex-row gap-2.5">
                                    <Link
                                        to={es ? '/ecosystem/taxonomy/?doc=es' : '/ecosystem/taxonomy/?doc=en'}
                                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0dc383] text-white font-bold text-xs hover:bg-[#0bb075] shadow-sm hover:shadow-md transition-all"
                                    >
                                        <BrandIcon name="BookOpen" color="white" size={14} weight="bold" />
                                        {es ? 'Ver Taxonomía (ES)' : 'View Taxonomy (EN)'}
                                    </Link>
                                    <Link
                                        to={es ? '/ecosystem/taxonomy/?doc=en' : '/ecosystem/taxonomy/?doc=es'}
                                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#1d4c73]/20 text-[#1d4c73] font-bold text-xs hover:bg-[#1d4c73] hover:text-white transition-all"
                                    >
                                        {es ? 'English Version' : 'Versión Español'}
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ══ SECTION 4 — 7-STEP UNIFIED PROTECTION FLOW ══ */}
            <section className="py-20 bg-[#f4f7fb]">
                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                    <div className="text-center mb-14">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#1d4c73]/10 border border-[#1d4c73]/20 text-[#1d4c73] text-xs font-bold tracking-widest uppercase mb-4">
                            {es ? 'Recorrido Unificado · 7 Pasos' : 'Unified Journey · 7 Steps'}
                        </span>
                        <h2 className="text-3xl font-extrabold text-[#1e2c29] tracking-tight">
                            {es ? 'Sin Silos. Sin Grietas. 360° de Protección.' : 'No Silos. No Gaps. 360° of Protection.'}
                        </h2>
                        <p className="mt-3 text-[#1d4c73]/75 max-w-2xl mx-auto text-sm md:text-base">
                            {es
                                ? 'De la interacción voluntaria en AnimiKind App hasta la gestión humana en el School Panel, cada paso está conectado bajo consentimiento y trazabilidad.'
                                : 'From voluntary interaction in the AnimiKind App to human-led case management in the School Panel, every step is connected through consent and traceability.'}
                        </p>
                    </div>

                        <div className="space-y-5">
                            {[
                                {
                                    num: '01', icon: 'DeviceMobile' as const, color: 'green' as const,
                                    accentHex: '#0dc383', tileBg: 'rgba(13,195,131,0.18)', tileBorder: 'rgba(13,195,131,0.4)',
                                    label: es ? 'Inicio en AnimiKind App' : 'Entry in AnimiKind App',
                                    title: es ? 'Acceso a perfil y funciones' : 'Profile Access & Features',
                                    body: es
                                                ? 'El alumno es el usuario inicial y puede acceder a su perfil en AnimiKind App para utilizar funciones de aprendizaje y soporte sobre bienestar emocional y seguridad.'
                                    : 'The student is the initial user and can access their profile in the AnimiKind App to use learning and support features focused on emotional wellbeing and safety.',
                                tags: es ? ['Usuario inicial', 'AnimiKind App', 'Bienestar y seguridad'] : ['Initial User', 'AnimiKind App', 'Wellbeing & Safety'],
                                        },
                            {
                            num: '02', icon: 'Heartbeat' as const, color: 'gold' as const,
                            accentHex: '#b07d1f', tileBg: 'rgba(238,200,67,0.18)', tileBorder: 'rgba(238,200,67,0.4)',
                            label: es ? 'Acompañamiento Empático' : 'Empathetic Support',
                            title: es ? 'Interacción con la IA «Ani»' : 'Interaction with "Ani" AI',
                            body: es
                            ? 'Permite interactuar en tiempo real para compartir situaciones que afecten su bienestar, recibiendo apoyo motivacional, refuerzo de autoconocimiento y autoconfianza de forma empática, respetuosa y no clínica.'
                            : 'Enables real-time interaction to share situations affecting their wellbeing, receiving motivational support and reinforcement of self-awareness and self-confidence in an empathetic, respectful, and non-clinical way.',
                            tags: es ? ['Tiempo real', 'Apoyo motivacional', 'No clínico'] : ['Real-Time', 'Motivational Support', 'Non-Clinical'],
                                        },
                            {
                            num: '03', icon: 'BookOpen' as const, color: 'white' as const,
                            accentHex: '#1d4c73', tileBg: 'rgba(255,255,255,0.12)', tileBorder: 'rgba(255,255,255,0.25)',
                            label: es ? 'Registro Emocional Voluntario' : 'Voluntary Emotional Log',
                            title: es ? 'Diario Emocional' : 'Emotional Diary',
                            body: es
                            ? 'El usuario puede dejar notas y registrar entradas sobre su percepción emocional o eventos que le impacten.'
                            : 'The user can leave notes and log entries about their emotional perceptions or events that impact them.',
                            tags: es ? ['Notas privadas', 'Percepción emocional', 'Eventos relevantes'] : ['Private Notes', 'Emotional Perception', 'Key Events'],
                                        },
                            {
                            num: '04', icon: 'Brain' as const, color: 'green' as const,
                            accentHex: '#0dc383', tileBg: 'rgba(13,195,131,0.18)', tileBorder: 'rgba(13,195,131,0.4)',
                            label: es ? 'Identificación Temprana EAI' : 'EAI Early Identification',
                            title: es ? 'Detección y Avisos' : 'Detection & Private Prompts',
                            body: es
                            ? 'Si la IAE identifica situaciones que requieran valoración del personal escolar, notifica al alumno en su interfaz de forma privada el motivo y recomendará comunicarlo al personal de la escuela.'
                            : 'If EAI identifies situations that may warrant review by school staff, it notifies the student privately within their interface, explains why, and recommends sharing it with school staff.',
                            tags: es ? ['Aviso privado', 'Motivo explicado', 'Orientación escolar'] : ['Private Notice', 'Clear Rationale', 'School Guidance'],
                                        },
                            {
                                num: '05', icon: 'Network' as const, color: 'gold' as const,
                            accentHex: '#b07d1f', tileBg: 'rgba(238,200,67,0.18)', tileBorder: 'rgba(238,200,67,0.4)',
                            label: es ? 'Autorización del Estudiante' : 'Student Authorisation',
                            title: es ? 'Alertas y «Reporte con un Clic»' : 'Reminders & "One-Click Reporting"',
                            body: es
                            ? 'La app envía recordatorios empáticos sobre la importancia de comunicar los hallazgos y habilita la opción de compartir la información esencial con el School Panel tras la autorización del alumno.'
                            : 'The app sends empathetic reminders about the importance of sharing findings and enables the option to share essential information with the School Panel following the student\'s explicit authorisation.',
                            tags: es ? ['Recordatorios empáticos', '1-Clic', 'Consentimiento expreso'] : ['Empathetic Reminders', 'One-Click', 'Explicit Consent'],
                                        },
                            {
                                num: '06', icon: 'ShieldCheck' as const, color: 'white' as const,
                            accentHex: '#1d4c73', tileBg: 'rgba(255,255,255,0.12)', tileBorder: 'rgba(255,255,255,0.25)',
                            label: es ? 'Documentación Descriptiva' : 'Descriptive Documentation',
                            title: es ? 'Reportes No Diagnósticos' : 'Non-Diagnostic Reports',
                            body: es
                            ? 'Al ser autorizado, el sistema elabora un reporte descriptivo (no diagnóstico) con recomendaciones de atención, evaluación de riesgos y resumen de incidentes para facilitar las intervenciones del personal escolar.'
                            : 'Once authorised, the system generates a descriptive, non-diagnostic report with care guidance, risk framing, and an incident summary to facilitate school staff interventions.',
                            tags: es ? ['No diagnóstico', 'Evaluación de riesgos', 'Resumen de incidentes'] : ['Non-Diagnostic', 'Risk Framing', 'Incident Summary'],
                                        },
                            {
                                num: '07', icon: 'PresentationChart' as const, color: 'green' as const,
                            accentHex: '#0dc383', tileBg: 'rgba(13,195,131,0.18)', tileBorder: 'rgba(13,195,131,0.4)',
                            label: es ? 'Supervisión Humana Escolar' : 'Human School Oversight',
                            title: es ? 'Gestión en el School Panel' : 'Management in the School Panel',
                            body: es
                            ? 'La IA, gracias al backend y la vinculación previa de AnimiKind App con el School Panel del centro educativo, crea y envía una alerta para el administrador del panel en la escuela, quien puede revisar el caso o derivarlo según la configuración asignada en la plataforma.'
                            : 'Through the backend and prior linking of the AnimiKind App with the school\'s School Panel, the AI creates and sends an alert to the school\'s panel administrator, who can review the case or route it according to the school\'s platform configuration.',
                            tags: es ? ['Backend vinculado', 'Alerta al administrador', 'Human-in-the-Loop'] : ['Linked Backend', 'Admin Alert', 'Human-in-the-Loop'],
                                        },
                                    ].map((card, i) => (
                            <div
                                key={card.num}
                                className="grid lg:grid-cols-[auto_1fr] gap-0 rounded-[2rem] overflow-hidden border-2 bg-white shadow-lg hover:shadow-2xl transition-shadow animate-fadeSlideUp"
                                style={{ borderColor: `${card.accentHex}33`, animationDelay: `${i * 60}ms` }}
                            >
                                        <div className="flex flex-col items-center justify-center px-8 py-8 gap-3" style={{ background: '#1d4c73', minWidth: '150px' }}>
                                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: card.tileBg, border: `2px solid ${card.tileBorder}` }}>
                                                <BrandIcon name={card.icon} color={card.color} size={28} weight="duotone" />
                                            </div>
                                            <span className="font-extrabold text-2xl" style={{ color: card.accentHex === '#1d4c73' ? '#ffffff' : card.accentHex === '#b07d1f' ? '#eec843' : '#0dc383' }}>{card.num}</span>
                                        </div>
                                            <div className="p-6 lg:p-8">
                                                <span className="text-[11px] font-extrabold tracking-widest uppercase mb-1 block" style={{ color: card.accentHex }}>{card.label}</span>
                                                <h3 className="text-xl font-extrabold text-[#1e2c29] mb-2.5">{card.title}</h3>
                                                <p className="text-[#1d4c73]/80 text-sm leading-relaxed mb-4">{card.body}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {card.tags.map((tag, j) => (
                                                        <span key={j} className="px-2.5 py-1 rounded-full text-[11px] font-bold border" style={{ color: card.accentHex, background: `${card.accentHex}12`, borderColor: `${card.accentHex}40` }}>{tag}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    </div>

                                    {/* Language-specific diagram below the 7 steps */}
                                    <figure className="max-w-5xl mx-auto mt-14 animate-fadeSlideUp">
                                        <div className="rounded-[2rem] overflow-hidden bg-white border border-[#e5eaf0] shadow-2xl">
                                            <img
                                                src={
                                                    es
                                                        ? 'https://res.cloudinary.com/djybwowo6/image/upload/v1798712871/Gemini_Generated_Image_81ae1fb5b3057f45_gbaidb.jpg'
                                                        : 'https://res.cloudinary.com/djybwowo6/image/upload/v1798712869/Gemini_Generated_Image_72ee4723f8db4794_kqbncy.jpg'
                                                }
                                                alt={
                                                    es
                                                        ? 'Diagrama del recorrido unificado de 7 pasos entre AnimiKind App y School Panel'
                                                        : 'Diagram of the 7-step unified journey connecting AnimiKind App and School Panel'
                                                }
                                                loading="eager"
                                                decoding="async"
                                                className="w-full h-auto block"
                                            />
                                        </div>
                                    </figure>
                                </div>
                            </section>

                            {/* ══ SECTION 5 — ETHICAL AI (PILOT APPROACH) ══ */}
                            <section className="py-20 bg-white">
                                <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                                    <div className="text-center mb-14">
                                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/20 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-4">
                                            {es ? 'IA Ética y el Factor Humano · Enfoque Piloto' : 'Ethical AI & The Human Factor · Pilot Approach'}
                                        </span>
                                        <h2 className="text-3xl font-extrabold text-[#1e2c29] tracking-tight">
                                            {es ? '"El Factor Humano es Irremplazable"' : '"The Human Factor is Irreplaceable"'}
                                        </h2>
                                            <p className="mt-3 text-[#1d4c73]/75 max-w-2xl mx-auto">
                                                {es
                                                ? 'Un principio rector en el diseño piloto de AnimiKind para la seguridad digital es que la IA debe apoyar a los profesionales humanos, nunca sustituirlos.'
                                            : 'A guiding principle of AnimiKind\'s pilot-stage design for digital safety is that AI must support human professionals — never replace them.'}
                                            </p>
                                    </div>

                                    <div className="grid md:grid-cols-3 gap-8">
                                        {[
                                            {
                                                icon: 'UsersThree' as const, color: 'green' as const, accentHex: '#0dc383',
                                                title: es ? 'Aumentación de la Inteligencia' : 'Intelligence Augmentation',
                                                body: es
                                                ? 'En este enfoque piloto, la IA está concebida y delimitada para no emitir diagnósticos ni tomar decisiones clínicas o disciplinarias. Su propósito es acercar información contextualizada y estructurada a docentes y familias para que puedan valorar e intervenir con mayor respaldo humano, un principio que se evaluará junto a los centros participantes.'
                                                : 'Within this pilot approach, the AI is designed and bounded not to issue diagnoses or make clinical or disciplinary decisions. Its purpose is to surface structured, contextualised information to educators and families so they can assess and respond with stronger human judgement — a model to be evaluated alongside participating schools.',
                                        },
                                        {
                                            icon: 'Scales' as const, color: 'navy' as const, accentHex: '#1d4c73',
                                        title: es ? 'Algoritmos No Discriminatorios' : 'Non-Discriminatory Algorithms',
                                        body: es
                                        ? 'Para avanzar hacia una seguridad digital equitativa desde la etapa de prototipo y piloto, el proyecto contempla revisiones y pruebas progresivas orientadas a identificar y mitigar posibles sesgos de género, origen, idioma o contexto, buscando una protección justa e inclusiva para todo el alumnado.'
                                        : 'To work towards equitable digital safety from the prototype and pilot stages onwards, the project incorporates ongoing reviews and testing aimed at identifying and mitigating potential biases linked to gender, background, language, or context — aiming for fair, inclusive protection for every pupil.',
                                        },
                                        {
                                            icon: 'Eye' as const, color: 'green' as const, accentHex: '#0dc383',
                                        title: es ? 'Transparencia Total' : 'Full Transparency',
                                        body: es
                                        ? 'El proyecto rechaza los modelos opacos de «Caja Negra». Los criterios con los que la EAI clasifica y pondera las señales de riesgo se documentan de forma abierta y explicable —a partir de nuestra taxonomía de referencia— para que escuelas, familias y especialistas puedan revisarlos y contrastarlos durante el piloto.'
                                        : 'The project rejects opaque "Black Box" models. The criteria by which EAI classifies and weights risk cues are openly documented and explainable — anchored in our reference taxonomy — so schools, families, and safeguarding specialists can review and test them throughout the pilot.',
                                        },
                                    ].map((card, i) => (
                                        <div
                                            key={i}
                                            className="group p-8 rounded-[1.75rem] bg-[#f4f7fb] border-2 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fadeSlideUp"
                                            style={{ borderColor: `${card.accentHex}33`, animationDelay: `${i * 100}ms` }}
                                        >
                                            <div className="flex items-center gap-4 mb-5">
                                                <IconBadge name={card.icon} color={card.color} size="md" />
                                                <h3 className="text-lg font-extrabold text-[#1e2c29] leading-snug">{card.title}</h3>
                                            </div>
                                            <p className="text-[#1d4c73]/80 text-sm leading-relaxed">{card.body}</p>
                                            <div className="mt-5 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-full" style={{ background: card.accentHex }} />
                                        </div>
                                    ))}
                                    </div>
                                </div>
                            </section>

                            {/* ── Image below Human Factor cards ── */}
                            <section className="py-10 bg-white">
                                <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
                                    <div className="animate-fadeSlideUp">
                                        <img
                                            src="https://res.cloudinary.com/djybwowo6/image/upload/v1773856987/ani5_vntbba.png"
                                            alt={es ? 'Ilustración de Ani y el factor humano en AnimiKind' : 'Ani and the human factor in AnimiKind'}
                                            className="w-full h-auto rounded-[2rem] shadow-2xl border border-[#e5eaf0]"
                                        />
                                    </div>
                                </div>
                            </section>

                            {/* ══ SECTION 6 — CTA ══ */}
                            <section className="py-20 bg-[#f4f7fb]">
                                <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
                                    <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">

                                        {/* Top dark band */}
                                        <div className="bg-gradient-to-br from-[#061529] via-[#0f2d50] to-[#1d4c73] px-10 pt-14 pb-20 text-center relative overflow-hidden">
                                            {/* Background network dots */}
                                            <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 900 280" preserveAspectRatio="xMidYMid slice">
                                                {[[80, 60], [220, 140], [400, 50], [600, 130], [780, 70], [160, 220], [480, 200], [720, 240]].map(([cx, cy], i) => (
                                                    <circle key={i} cx={cx} cy={cy} r="4" fill="#0dc383" />
                                                ))}
                                                {[[80, 60, 220, 140], [220, 140, 400, 50], [400, 50, 600, 130], [600, 130, 780, 70], [80, 60, 400, 50], [220, 140, 600, 130], [160, 220, 480, 200], [480, 200, 720, 240]].map(([x1, y1, x2, y2], i) => (
                                                    <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0dc383" strokeWidth="1" strokeDasharray="4 6" />
                                                ))}
                                            </svg>

                                            {/* Shield icon */}
                                            <div className="flex justify-center mb-5 relative z-10">
                                                <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl" style={{ background: 'rgba(13,195,131,0.18)', border: '2px solid rgba(13,195,131,0.4)' }}>
                                                    <BrandIcon name="ShieldCheck" color="green" size={42} weight="duotone" />
                                                </div>
                                            </div>

                                            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 relative z-10">
                                                {es ? '¿Listo para una Protección Real de 360°?' : 'Ready for Real 360° Protection?'}
                                            </h2>
                                            <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto relative z-10">
                                                {es
                                                    ? 'Descubre cómo el ecosistema de seguridad digital de AnimiKind puede proteger a tus alumnos mientras cumple con todos los marcos reguladores del Reino Unido.'
                                                    : "Discover how the AnimiKind digital safety ecosystem can protect your students while fulfilling all UK regulatory frameworks."}
                                            </p>
                                        </div>

                                        {/* Bottom white band — buttons + compliance strips */}
                                        <div className="bg-white px-10 pt-10 pb-12 flex flex-col items-center gap-8">
                                            {/* Action button */}
                                            <div className="flex justify-center">
                                                <Link
                                                    to="/ecosystem/unified-safeguarding/"
                                                    className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-[#1d4c73] text-white font-bold text-base hover:bg-[#0f2d50] transition-all transform hover:-translate-y-1 shadow-md"
                                                >
                                                    <BrandIcon name="Network" color="green" size={18} weight="bold" />
                                                    {es ? 'Ver Protección Unificada' : 'View Unified Safeguarding'}
                                                </Link>
                                            </div>

                                            {/* Compliance badges row */}
                                            <div className="flex flex-wrap justify-center gap-3">
                                                {['UK GDPR', 'OSA 2023', 'KCSIE 2026', "Children's Code", 'CPD #788968', 'Ofsted Ready'].map((badge, i) => (
                                                    <span key={i} className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#f4f7fb] border border-[#e5eaf0] text-[#1d4c73] text-xs font-bold shadow-sm">
                                                        <BrandIcon name="CheckCircle" color="green" size={12} weight="fill" />
                                                        {badge}
                                                    </span>
                                                ))}
                                            </div>

                                            <p className="text-[#1d4c73]/40 text-xs text-center">
                                                {es ? 'AnimiKind — Red de Seguridad Emocional Digital · 360° · Diseñado para el sector educativo del RU' : 'AnimiKind — Digital Emotional Safety Net · 360° · Designed for the UK Education Sector'}
                                            </p>
                                        </div>

                                    </div>
                                </div>
                            </section>

                        </div>
                        );
};

                        export default PrivacySecurityPage;
