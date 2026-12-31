import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Globe, List, Printer } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import PrototypeNoticeBanner from '../../components/PrototypeNoticeBanner';
import MarkdownArticle, { slugifyHeading } from '../../components/MarkdownArticle';
import { BrandIcon } from '../../components/BrandIcon';
import taxonomyEsMd from '../../content/documents/taxonomy-es.md?raw';
import taxonomyEnMd from '../../content/documents/taxonomy-en.md?raw';

interface TocItem {
    id: string;
    label: string;
}

function extractH2Headings(markdown: string): TocItem[] {
    const items: TocItem[] = [];
    for (const rawLine of markdown.replace(/\r\n/g, '\n').split('\n')) {
        const match = rawLine.trim().match(/^##\s+(.+)$/);
        if (match) {
            const label = match[1].trim();
            items.push({ id: slugifyHeading(label), label });
        }
    }
    return items;
}

const TaxonomyPage: React.FC = () => {
    const { lang } = useLanguage();
    const [searchParams, setSearchParams] = useSearchParams();
    const docParam = searchParams.get('doc');

    const [docLang, setDocLang] = useState<'es' | 'en'>(
        docParam === 'es' || docParam === 'en' ? docParam : lang
    );

    // Sync with global language switcher unless user explicitly picked ?doc=...
    useEffect(() => {
        if (docParam === 'es' || docParam === 'en') {
            setDocLang(docParam);
        } else {
            setDocLang(lang);
        }
    }, [lang, docParam]);

    const es = docLang === 'es';
    const activeMarkdown = es ? taxonomyEsMd : taxonomyEnMd;

    useEffect(() => {
        document.title = es
            ? 'Taxonomía de Bullying y Cyberbullying – AnImiKind'
            : 'Taxonomy of Bullying & Cyberbullying – AnImiKind';
    }, [es]);

    const tocItems = useMemo(() => extractH2Headings(activeMarkdown), [activeMarkdown]);

    const handleSelectDocLang = (next: 'es' | 'en') => {
        setDocLang(next);
        setSearchParams({ doc: next }, { replace: true });
    };

    return (
        <div className="pt-16">
            {/* ══ HERO ══ */}
            <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#061529] via-[#0b2340] to-[#1d4c73] text-white">
                <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMid slice">
                    {Array.from({ length: 8 }).map((_, c) =>
                        Array.from({ length: 4 }).map((_, r) => (
                            <circle key={`${c}-${r}`} cx={c * 175 + 80} cy={r * 90 + 40} r="3" fill="#0dc383" />
                        ))
                    )}
                </svg>

                <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 py-14 md:py-16">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <Link
                            to="/ecosystem/privacy-security/"
                            className="inline-flex items-center gap-2 text-xs font-bold text-[#0dc383] hover:underline"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            {es ? 'Volver a Seguridad Digital: Privacidad y Seguridad' : 'Back to Digital Safety: Privacy & Security'}
                        </Link>

                        {/* Document Language Switcher + Print */}
                        <div className="flex flex-wrap items-center gap-2.5">
                            <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/20">
                                <button
                                    type="button"
                                    onClick={() => handleSelectDocLang('es')}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                        es
                                            ? 'bg-[#0dc383] text-white shadow-sm'
                                            : 'text-white/80 hover:text-white'
                                    }`}
                                >
                                    Español
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSelectDocLang('en')}
                                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                        !es
                                            ? 'bg-[#0dc383] text-white shadow-sm'
                                            : 'text-white/80 hover:text-white'
                                    }`}
                                >
                                    English
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-white/90 hover:bg-white/20 transition-colors cursor-pointer"
                            >
                                <Printer className="w-3.5 h-3.5" />
                                {es ? 'Imprimir / PDF' : 'Print / PDF'}
                            </button>
                        </div>
                    </div>

                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0dc383]/20 border border-[#0dc383]/40 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-4">
                        <BrandIcon name="ShieldCheck" color="green" size={13} weight="bold" />
                        {es ? 'Instrumento Base · Inteligencia Artificial Ética (EAI)' : 'Core Reference Instrument · Ethical AI (EAI)'}
                    </span>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 max-w-4xl">
                        {es
                            ? 'Taxonomía de conductas y situaciones asociadas a Bullying y Cyberbullying'
                            : 'Taxonomy of Behaviours and Situations Associated with Bullying and Cyberbullying'}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80 mb-6">
                        <span className="font-bold text-white">
                            {es ? 'Elaborado por: Ernesto Mendoza Maldonado' : 'Prepared by: Ernesto Mendoza Maldonado'}
                        </span>
                        <span className="hidden sm:inline text-white/40">·</span>
                        <span>
                            {es
                                ? 'Abogado, Máster en Derecho Penal Internacional y en Neurociencias del Comportamiento'
                                : 'Lawyer, Master in International Criminal Law and Behavioural Neuroscience'}
                        </span>
                    </div>

                    <div className="rounded-2xl bg-white/10 border border-white/20 p-5 max-w-4xl">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#eec843] mb-2">
                            {es ? 'Julio de 2026 – Revisado en Septiembre de 2026' : 'July 2026 – Revised September 2026'}
                        </p>
                        <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                            {es
                                ? 'Este manual contiene las pautas y el criterio base para el entrenamiento del modelo de «Inteligencia Artificial Ética» (EAI) integrado en las herramientas del Ecosistema AnimiKind: AnimiKind-App y School Panel. Su objetivo es construir un marco de instrucciones claras con límites estrictamente definidos para una Interacción Empática, un soporte equilibrado, respuestas basadas en conclusiones «No diagnósticas» y un desempeño alineado a los principios de objetividad, imparcialidad, legalidad, seguridad y protección por parte de la IA durante la ejecución de tareas de Detección Proactiva de señales de riesgo de bullying y cyberbullying en entornos escolares.'
                                : 'This manual sets out the core guidelines and criteria for training the "Ethical Artificial Intelligence" (EAI) model integrated into the AnimiKind Ecosystem tools: AnimiKind-App and School Panel. Its objective is to establish a clear framework of instructions with strictly defined boundaries for empathetic interaction, balanced support, non-diagnostic conclusions, and AI performance aligned with objectivity, impartiality, legality, safety, and safeguarding during proactive early-risk detection of bullying and cyberbullying in school environments.'}
                        </p>
                    </div>
                </div>
            </section>

            <PrototypeNoticeBanner />

            {/* ══ BODY + STICKY TOC ══ */}
            <section className="py-12 md:py-16 bg-[#f4f7fb]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-[290px_1fr] gap-8 items-start">
                        {/* Sticky Table of Contents */}
                        <aside className="lg:sticky lg:top-24 bg-white rounded-[1.75rem] border border-[#dfe6ee] shadow-sm p-6">
                            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#edf2f7]">
                                <List className="w-4 h-4 text-[#0dc383]" />
                                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#1d4c73]">
                                    {es ? 'Contenido del Manual' : 'Manual Contents'}
                                </h2>
                            </div>
                            <nav aria-label={es ? 'Índice de la taxonomía' : 'Taxonomy table of contents'}>
                                <ul className="space-y-1.5">
                                    {tocItems.map((item) => (
                                        <li key={item.id}>
                                            <a
                                                href={`#${item.id}`}
                                                className="block px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1d4c73]/80 hover:bg-[#eff9f4] hover:text-[#0b8e60] transition-colors leading-snug"
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>

                            <div className="mt-5 pt-4 border-t border-[#edf2f7] flex items-center justify-between gap-2 text-[11px] text-[#1d4c73]/60">
                                <span className="inline-flex items-center gap-1 font-semibold">
                                    <Globe className="w-3.5 h-3.5 text-[#0dc383]" />
                                    {es ? 'Versión Español' : 'English Version'}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => handleSelectDocLang(es ? 'en' : 'es')}
                                    className="font-bold text-[#0b8e60] hover:underline cursor-pointer"
                                >
                                    {es ? 'Ver en English →' : 'View in Español →'}
                                </button>
                            </div>
                        </aside>

                        {/* Document Content Card */}
                        <article className="bg-white rounded-[2rem] border border-[#dfe6ee] shadow-lg p-6 sm:p-10 md:p-12">
                            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-2 border-b border-[#edf2f7]">
                                <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0b8e60]">
                                    <BookOpen className="w-4 h-4" />
                                    {es ? 'Documento Completo · 12 Secciones' : 'Full Document · 12 Sections'}
                                </span>
                                <span className="text-xs font-semibold text-[#1d4c73]/60">
                                    {es ? 'Uso referencial y no diagnóstico · Fase Piloto' : 'Non-diagnostic reference criteria · Pilot Stage'}
                                </span>
                            </div>

                            <MarkdownArticle content={activeMarkdown} />

                            <div className="mt-12 pt-8 border-t border-[#e5eaf0] flex flex-col sm:flex-row items-center justify-between gap-4">
                                <Link
                                    to="/ecosystem/privacy-security/"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1d4c73] text-white font-bold text-sm hover:bg-[#0b2340] transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    {es ? 'Volver a Privacidad y Seguridad' : 'Back to Privacy & Security'}
                                </Link>
                                <Link
                                    to="/contact/"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0dc383] text-white font-bold text-sm hover:bg-[#0bb075] transition-colors"
                                >
                                    {es ? 'Consultas sobre el Piloto' : 'Pilot & Partnership Enquiries'}
                                </Link>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TaxonomyPage;
