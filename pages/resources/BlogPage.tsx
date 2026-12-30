import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpDown, BookOpen, Calendar, Clock, Layers, List, Search, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { BrandIcon } from '../../components/BrandIcon';
import PrototypeNoticeBanner from '../../components/PrototypeNoticeBanner';
import { BLOG_CATEGORIES, BlogCategoryId, BlogPost } from '../../types/blog';
import { formatBlogDate, getAllBlogPosts, getCategoryMeta } from '../../data/blogLoader';

const AUTHOR_AVATAR_URL =
    'https://res.cloudinary.com/djybwowo6/image/upload/v1773593013/ernestoprifilepic_ceyp8f.png';

function getLocalizedPost(post: BlogPost, lang: 'en' | 'es') {
    if (lang === 'es' && post.es) return post.es;
    return post.en;
}

const TheKindBlogPage: React.FC = () => {
    const { lang } = useLanguage();
    const location = useLocation();
    const es = lang === 'es';

    const [selectedCategory, setSelectedCategory] = useState<BlogCategoryId | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
    const [indexGrouping, setIndexGrouping] = useState<'chronological' | 'category'>('chronological');

    useEffect(() => {
        document.title = es ? 'TheKindBlog – AnImiKind' : 'TheKindBlog – AnImiKind';
    }, [es]);

    // Smoothly scroll to #article-index or #published-articles when navigated with a hash
    useEffect(() => {
        if (!location.hash) return;
        const targetId = location.hash.replace('#', '');
        const el = document.getElementById(targetId);
        if (el) {
            setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
        }
    }, [location.hash]);

    const allPosts = useMemo(() => getAllBlogPosts(), []);

    const activeCategoryCount = useMemo(
        () => new Set(allPosts.map((p) => p.category)).size,
        [allPosts]
    );

    const filteredPosts = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const matches = allPosts.filter((post) => {
            if (selectedCategory !== 'all' && post.category !== selectedCategory) {
                return false;
            }
            if (!q) return true;
            const localized = getLocalizedPost(post, lang);
            const catMeta = getCategoryMeta(post.category);
            return (
                localized.title.toLowerCase().includes(q) ||
                localized.excerpt.toLowerCase().includes(q) ||
                post.author.toLowerCase().includes(q) ||
                post.tags.some((t) => t.toLowerCase().includes(q)) ||
                catMeta.labelEn.toLowerCase().includes(q) ||
                catMeta.labelEs.toLowerCase().includes(q)
            );
        });
        return sortOrder === 'oldest' ? [...matches].reverse() : matches;
    }, [allPosts, selectedCategory, searchQuery, lang, sortOrder]);

    const showFeaturedSplit =
        selectedCategory === 'all' && !searchQuery.trim() && sortOrder === 'newest' && filteredPosts.length > 0;
    const featuredPost = showFeaturedSplit ? filteredPosts[0] : null;
    const gridPosts = featuredPost
        ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
        : filteredPosts;

    const postsGroupedByCategory = useMemo(() => {
        return BLOG_CATEGORIES.map((cat) => ({
            category: cat,
            posts: allPosts.filter((p) => p.category === cat.id),
        })).filter((group) => group.posts.length > 0);
    }, [allPosts]);

    const topics = es
        ? [
            { id: 'safeguarding' as const, icon: 'ShieldCheck', title: 'Salvaguarda y Protección', desc: 'Estándares británicos de salvaguarda, marcos legales y cuidado pastoral proactivo en las escuelas.' },
            { id: 'wellbeing' as const, icon: 'Heart', title: 'Bienestar Emocional', desc: 'Construir resiliencia emocional, fomentar entornos de apoyo y cuidar la salud mental.' },
            { id: 'emotional-ai' as const, icon: 'Brain', title: 'IA Emocional en la Educación', desc: 'Cómo nuestra protección proactiva 360° impulsada por IA Emocional revoluciona la detección temprana.' },
            { id: 'school-community' as const, icon: 'UsersThree', title: 'Comunidad Escolar', desc: 'Apoyo a estudiantes, docentes y familias con estrategias prácticas para una cultura de aprendizaje positiva.' },
            { id: 'edtech' as const, icon: 'Sparkle', title: 'Innovación y EdTech', desc: 'Explorando la intersección de ciencias conductuales, tecnología sanitaria y cumplimiento normativo.' },
            { id: 'reflections' as const, icon: 'BookOpen', title: 'Reflexiones', desc: 'Perspectivas que desafían el statu quo y van más allá del cumplimiento reactivo.' },
        ]
        : [
            { id: 'safeguarding' as const, icon: 'ShieldCheck', title: 'Safeguarding & Child Protection', desc: 'British safeguarding standards, statutory frameworks, and proactive pastoral care in schools.' },
            { id: 'wellbeing' as const, icon: 'Heart', title: 'Emotional Wellbeing', desc: 'Building emotional resilience, fostering supportive environments, and nurturing mental health.' },
            { id: 'emotional-ai' as const, icon: 'Brain', title: 'Emotional-AI in Education', desc: 'How our proactive 360° protection—driven by sophisticated Emotional AI—is revolutionising early detection.' },
            { id: 'school-community' as const, icon: 'UsersThree', title: 'School Community', desc: 'Supporting students, teachers, and families with practical strategies for a positive learning culture.' },
            { id: 'edtech' as const, icon: 'Sparkle', title: 'Innovation & EdTech', desc: 'Exploring the intersection of behavioural sciences, health technology, and regulatory compliance.' },
            { id: 'reflections' as const, icon: 'BookOpen', title: 'Reflective Insights', desc: 'Thought-provoking perspectives that challenge the status quo and move beyond reactive box-ticking.' },
        ];

    const activeTopics = useMemo(
        () =>
            topics
                .map((topic) => ({
                    ...topic,
                    count: allPosts.filter((p) => p.category === topic.id).length,
                }))
                .filter((topic) => topic.count > 0),
        [topics, allPosts]
    );

    const handleTopicSelect = (catId: BlogCategoryId) => {
        setSelectedCategory(catId);
        setSearchQuery('');
        const el = document.getElementById('published-articles');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="pt-16">
            <style>{`
                @keyframes fadeSlideUp { from { opacity:0; transform:translateY(24px);} to { opacity:1; transform:translateY(0);} }
                .animate-fsu { animation: fadeSlideUp 0.55s cubic-bezier(0.22,0.68,0,1.2) both; }
            `}</style>

            {/* ══ HERO ══ */}
            <section className="relative w-full min-h-[380px] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#061529] via-[#0b2340] to-[#0a3d28]" />

                {/* Dot grid */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 1200 380" preserveAspectRatio="xMidYMid slice">
                    {Array.from({ length: 8 }).map((_, c) => Array.from({ length: 5 }).map((_, r) => (
                        <circle key={`${c}-${r}`} cx={c * 175 + 80} cy={r * 80 + 40} r="3" fill="#0dc383" />
                    )))}
                </svg>

                <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 py-16 text-center w-full">
                    {/* Badge */}
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0dc383]/20 border border-[#0dc383]/40 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-5 animate-fsu">
                        <div className="w-1.5 h-1.5 bg-[#0dc383] rounded-full animate-pulse" />
                        {es ? 'Blog de AnimiKind' : 'AnimiKind Blog'}
                    </span>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-3 animate-fsu" style={{ animationDelay: '60ms' }}>
                        <span className="text-[#0dc383]">The</span>Kind<span className="text-[#eec843]">Blog</span>
                    </h1>

                    {/* Tagline */}
                        <p className="text-xl md:text-2xl text-white/90 italic font-medium mb-4 animate-fsu" style={{ animationDelay: '100ms' }}>
                            {es ? '"Un Santuario de Cuidado"' : '"A Sanctuary of Care"'}
                        </p>

                            <p className="text-white/80 text-base md:text-lg max-w-3xl mx-auto leading-relaxed animate-fsu" style={{ animationDelay: '140ms' }}>
                                {es
                                    ? 'Análisis, investigación y reflexiones sobre bienestar emocional, salvaguarda e IA Emocional en la educación. Escrito por Ernesto Mendoza, CEO y Fundador de AnimiKind Limited.'
                                    : 'Insights, research, and reflective perspectives on emotional wellbeing, safeguarding, and Emotional-AI in education. Written by Ernesto Mendoza, CEO & Founder of AnimiKind Limited.'}
                            </p>

                            {/* Editorial Quick Stats + In-page Jump Links */}
                            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-white/80 animate-fsu" style={{ animationDelay: '180ms' }}>
                                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                                    <BookOpen className="w-3.5 h-3.5 text-[#0dc383]" />
                                    {es ? `${allPosts.length} Artículos Publicados` : `${allPosts.length} Published Articles`}
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                                    <Layers className="w-3.5 h-3.5 text-[#eec843]" />
                                    {es ? `${activeCategoryCount} Categorías` : `${activeCategoryCount} Topics`}
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                                    {es ? 'Lectura Bilingüe EN / ES' : 'Bilingual Reading EN / ES'}
                                </span>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 animate-fsu" style={{ animationDelay: '220ms' }}>
                                <a
                                    href="#article-index"
                                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0dc383] text-white font-bold text-sm hover:shadow-lg hover:shadow-[#0dc383]/30 transition-all hover:-translate-y-0.5"
                                >
                                    <List className="w-4 h-4" />
                                    {es ? 'Índice de Artículos' : 'Article Index'}
                                </a>
                                <a
                                    href="#published-articles"
                                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 border border-white/25 text-white font-bold text-sm hover:bg-white/20 transition-all hover:-translate-y-0.5"
                                >
                                    {es ? 'Últimas Publicaciones' : 'Latest Articles'}
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </section>

                    <PrototypeNoticeBanner />

                    {/* ══ PUBLISHED ARTICLES ══ */}
                    <section id="published-articles" className="py-16 bg-[#f4f7fb] scroll-mt-20">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            {/* Header + Search */}
                            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                                <div>
                                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/25 text-[#0b8e60] text-xs font-bold tracking-widest uppercase mb-3">
                                        {es ? 'Publicaciones' : 'Published Articles'}
                                    </span>
                                    <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e2c29] tracking-tight">
                                        {es ? 'Últimas Reflexiones y Análisis' : 'Latest Insights & Articles'}
                                    </h2>
                                </div>

                                {/* Search & Sort Controls */}
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                                    <div className="relative flex-1 sm:w-72">
                                        <Search className="w-4 h-4 text-[#1d4c73]/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder={es ? 'Buscar artículos o temas...' : 'Search articles or topics...'}
                                            className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#d7e2ea] text-sm text-[#1e2c29] placeholder:text-[#1d4c73]/40 shadow-sm outline-none focus:border-[#0dc383] focus:ring-4 focus:ring-[#0dc383]/12 transition-all"
                                        />
                                        {searchQuery && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchQuery('')}
                                                aria-label={es ? 'Limpiar búsqueda' : 'Clear search'}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#1d4c73]/45 hover:text-[#1d4c73]"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))}
                                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white border border-[#d7e2ea] text-xs font-bold text-[#1d4c73] hover:border-[#0dc383] hover:text-[#0b8e60] shadow-sm transition-all shrink-0 cursor-pointer"
                                    >
                                        <ArrowUpDown className="w-3.5 h-3.5" />
                                        {sortOrder === 'newest'
                                            ? (es ? 'Más recientes' : 'Newest first')
                                            : (es ? 'Más antiguos' : 'Oldest first')}
                                    </button>
                                </div>
                            </div>

                            {/* Category Filter Pills */}
                            <div className="flex flex-wrap gap-2 mb-10">
                                <button
                                    type="button"
                                    onClick={() => setSelectedCategory('all')}
                                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${selectedCategory === 'all'
                                            ? 'bg-[#0b2340] text-white shadow-md'
                                            : 'bg-white text-[#1d4c73] border border-[#d7e2ea] hover:border-[#0dc383] hover:text-[#0b8e60]'
                                        }`}
                                >
                                    {es ? `Todos (${allPosts.length})` : `All (${allPosts.length})`}
                                </button>
                                {BLOG_CATEGORIES.map((cat) => {
                                    const count = allPosts.filter((p) => p.category === cat.id).length;
                                    if (count === 0) return null;
                                    const active = selectedCategory === cat.id;
                                    return (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${active
                                                    ? 'bg-[#0dc383] text-white shadow-md'
                                                    : 'bg-white text-[#1d4c73] border border-[#d7e2ea] hover:border-[#0dc383] hover:text-[#0b8e60]'
                                                }`}
                                        >
                                            {es ? cat.labelEs : cat.labelEn} ({count})
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Featured Article */}
                            {featuredPost && (() => {
                                const localized = getLocalizedPost(featuredPost, lang);
                                const catMeta = getCategoryMeta(featuredPost.category);
                                return (
                                    <article className="mb-10 bg-white rounded-[2rem] border border-[#dfe6ee] shadow-lg hover:shadow-2xl transition-all overflow-hidden animate-fsu">
                                        <div className="grid lg:grid-cols-[1.1fr_1fr] items-stretch">
                                            <Link
                                                to={`/resources/blog/${featuredPost.slug}/`}
                                                className="block relative min-h-[260px] lg:min-h-[360px] overflow-hidden bg-[#0b2340]"
                                            >
                                                <img
                                                    src={featuredPost.coverImage}
                                                    alt={localized.coverAlt}
                                                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                                                />
                                                <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#0b2340]/90 text-[#eec843] text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-sm">
                                                    {es ? 'Último Artículo' : 'Latest Article'}
                                                </span>
                                            </Link>

                                            <div className="p-7 sm:p-10 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#1d4c73]/65 mb-4">
                                                        <span className="px-3 py-1 rounded-full bg-[#0dc383]/12 text-[#0b8e60] font-bold">
                                                            {es ? catMeta.labelEs : catMeta.labelEn}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1">
                                                            <Calendar className="w-3.5 h-3.5" />
                                                            {formatBlogDate(featuredPost.publishedAt, lang)}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1">
                                                            <Clock className="w-3.5 h-3.5" />
                                                            {localized.readingTimeMinutes} {es ? 'min de lectura' : 'min read'}
                                                        </span>
                                                    </div>

                                                    <Link to={`/resources/blog/${featuredPost.slug}/`}>
                                                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1e2c29] tracking-tight leading-snug mb-4 hover:text-[#0dc383] transition-colors">
                                                            {localized.title}
                                                        </h3>
                                                    </Link>

                                                    <p className="text-[#1d4c73]/80 text-base leading-relaxed mb-6">
                                                        {localized.excerpt}
                                                    </p>
                                                </div>

                                                <div className="pt-5 border-t border-[#e5eaf0] flex items-center justify-between gap-4">
                                                    <div className="flex items-center gap-3">
                                                        {featuredPost.author.toLowerCase().includes('ernesto') ? (
                                                            <img
                                                                src={AUTHOR_AVATAR_URL}
                                                                alt={featuredPost.author}
                                                                className="w-10 h-10 rounded-full object-cover border border-[#dfe6ee]"
                                                            />
                                                        ) : (
                                                            <div className="w-10 h-10 rounded-full bg-[#1d4c73] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                                                                {featuredPost.author
                                                                    .split(' ')
                                                                    .map((w) => w[0])
                                                                    .slice(0, 2)
                                                                    .join('')
                                                                    .toUpperCase()}
                                                            </div>
                                                        )}
                                                        <div>
                                                            <p className="text-xs font-extrabold text-[#1e2c29]">{featuredPost.author}</p>
                                                            <p className="text-[11px] text-[#1d4c73]/60">
                                                                {es ? featuredPost.authorRoleEs : featuredPost.authorRoleEn}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <Link
                                                        to={`/resources/blog/${featuredPost.slug}/`}
                                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0dc383] text-white font-bold text-sm hover:bg-[#0bb075] hover:shadow-lg hover:shadow-[#0dc383]/25 transition-all shrink-0"
                                                    >
                                                        {es ? 'Leer artículo' : 'Read Article'}
                                                        <ArrowRight className="w-4 h-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })()}

                            {/* Article Grid */}
                            {gridPosts.length > 0 ? (
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                                    {gridPosts.map((post, i) => {
                                        const localized = getLocalizedPost(post, lang);
                                        const catMeta = getCategoryMeta(post.category);
                                        return (
                                            <article
                                                key={post.slug}
                                                className="group flex flex-col bg-white rounded-[1.75rem] border border-[#dfe6ee] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fsu"
                                                style={{ animationDelay: `${i * 50}ms` }}
                                            >
                                                <Link
                                                    to={`/resources/blog/${post.slug}/`}
                                                    className="block aspect-[16/10] overflow-hidden bg-[#0b2340]"
                                                >
                                                    <img
                                                        src={post.coverImage}
                                                        alt={localized.coverAlt}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                        loading="lazy"
                                                    />
                                                </Link>

                                                <div className="p-6 flex flex-col flex-1">
                                                    <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold text-[#1d4c73]/60 mb-3">
                                                        <span className="px-2.5 py-1 rounded-full bg-[#0dc383]/12 text-[#0b8e60] font-bold">
                                                            {es ? catMeta.labelEs : catMeta.labelEn}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1">
                                                            <Clock className="w-3 h-3" />
                                                            {localized.readingTimeMinutes} min
                                                        </span>
                                                    </div>

                                                    <Link to={`/resources/blog/${post.slug}/`}>
                                                        <h3 className="text-lg font-extrabold text-[#1e2c29] leading-snug mb-2.5 group-hover:text-[#0dc383] transition-colors">
                                                            {localized.title}
                                                        </h3>
                                                    </Link>

                                                    <p className="text-[#1d4c73]/75 text-sm leading-relaxed mb-5 flex-1">
                                                        {localized.excerpt}
                                                    </p>

                                                    <div className="pt-4 border-t border-[#edf2f7] flex items-center justify-between gap-2 text-xs">
                                                        <span className="text-[#1d4c73]/55 font-medium">
                                                            {formatBlogDate(post.publishedAt, lang)}
                                                        </span>
                                                        <Link
                                                            to={`/resources/blog/${post.slug}/`}
                                                            className="inline-flex items-center gap-1 font-extrabold text-[#0b8e60] group-hover:text-[#1d4c73] transition-colors"
                                                        >
                                                            {es ? 'Leer más' : 'Read more'}
                                                            <ArrowRight className="w-3.5 h-3.5" />
                                                        </Link>
                                                    </div>
                                                </div>
                                            </article>
                                        );
                                    })}
                                </div>
                            ) : !featuredPost ? (
                                <div className="bg-white rounded-[1.75rem] border border-[#dfe6ee] p-12 text-center">
                                    <p className="text-lg font-bold text-[#1e2c29] mb-2">
                                        {es ? 'No se encontraron artículos' : 'No matching articles found'}
                                    </p>
                                    <p className="text-sm text-[#1d4c73]/70 mb-5">
                                        {es
                                            ? 'Prueba con otra palabra clave o selecciona todas las categorías.'
                                            : 'Try another keyword or clear your category filter.'}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedCategory('all');
                                            setSearchQuery('');
                                        }}
                                        className="px-6 py-2.5 rounded-full bg-[#1d4c73] text-white text-sm font-bold hover:bg-[#0b2340] transition-colors"
                                    >
                                        {es ? 'Mostrar todos los artículos' : 'Show all articles'}
                                    </button>
                                </div>
                            ) : null}
                        </div>
                    </section>

                    {/* ══ COMPLETE ARTICLE INDEX ══ */}
                    <section id="article-index" className="py-16 bg-white border-y border-[#e5eaf0] scroll-mt-20">
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                                <div>
                                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1d4c73]/8 border border-[#1d4c73]/15 text-[#1d4c73] text-xs font-bold tracking-widest uppercase mb-3">
                                        <List className="w-3.5 h-3.5 text-[#0dc383]" />
                                        {es ? 'Directorio Editorial' : 'Editorial Directory'}
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e2c29] tracking-tight">
                                        {es ? 'Índice Completo de Artículos' : 'Complete Article Index'}
                                    </h2>
                                    <p className="text-sm text-[#1d4c73]/70 mt-1">
                                        {es
                                            ? `Acceso directo a todas las publicaciones de TheKindBlog (${allPosts.length} artículos en EN y ES).`
                                            : `Direct access to every publication in TheKindBlog (${allPosts.length} articles in EN & ES).`}
                                    </p>
                                </div>

                                {/* Chronological vs By Category toggle */}
                                <div className="inline-flex p-1 rounded-full bg-[#f4f7fb] border border-[#dfe6ee] self-start sm:self-auto">
                                    <button
                                        type="button"
                                        onClick={() => setIndexGrouping('chronological')}
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${indexGrouping === 'chronological'
                                                ? 'bg-[#0b2340] text-white shadow-sm'
                                                : 'text-[#1d4c73] hover:text-[#0b2340]'
                                            }`}
                                    >
                                        {es ? 'Cronológico' : 'Chronological'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIndexGrouping('category')}
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${indexGrouping === 'category'
                                                ? 'bg-[#0b2340] text-white shadow-sm'
                                                : 'text-[#1d4c73] hover:text-[#0b2340]'
                                            }`}
                                    >
                                        {es ? 'Por categoría' : 'By Category'}
                                    </button>
                                </div>
                            </div>

                            {indexGrouping === 'chronological' ? (
                                <div className="rounded-2xl border border-[#dfe6ee] overflow-hidden divide-y divide-[#edf2f7] bg-white shadow-sm">
                                    {allPosts.map((post, idx) => {
                                        const localized = getLocalizedPost(post, lang);
                                        const catMeta = getCategoryMeta(post.category);
                                        const num = String(idx + 1).padStart(2, '0');
                                        return (
                                            <Link
                                                key={post.slug}
                                                to={`/resources/blog/${post.slug}/`}
                                                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[#f4f7fb] transition-colors"
                                            >
                                                <div className="flex items-start gap-4 min-w-0">
                                                    <span className="text-xs font-extrabold text-[#0dc383] bg-[#0dc383]/10 rounded-lg px-2.5 py-1.5 tabular-nums shrink-0 mt-0.5">
                                                        {num}
                                                    </span>
                                                    <div className="min-w-0">
                                                        <h3 className="text-sm sm:text-base font-extrabold text-[#1e2c29] group-hover:text-[#0dc383] transition-colors leading-snug">
                                                            {localized.title}
                                                        </h3>
                                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#1d4c73]/60 mt-1">
                                                            <span className="font-bold text-[#0b8e60]">
                                                                {es ? catMeta.labelEs : catMeta.labelEn}
                                                            </span>
                                                            <span>·</span>
                                                            <span>{post.author}</span>
                                                            <span>·</span>
                                                            <span>{formatBlogDate(post.publishedAt, lang)}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between sm:justify-end gap-3 pl-12 sm:pl-0 shrink-0">
                                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d4c73]/55">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {localized.readingTimeMinutes} min
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0b8e60] group-hover:translate-x-0.5 transition-transform">
                                                        {es ? 'Leer' : 'Read'}
                                                        <ArrowRight className="w-3.5 h-3.5" />
                                                    </span>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {postsGroupedByCategory.map(({ category, posts }) => (
                                        <div key={category.id} className="rounded-2xl border border-[#dfe6ee] overflow-hidden bg-white shadow-sm">
                                            <div className="px-5 py-3 bg-[#f4f7fb] border-b border-[#dfe6ee] flex items-center justify-between">
                                                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1d4c73]">
                                                    {es ? category.labelEs : category.labelEn}
                                                </h3>
                                                <span className="text-xs font-bold text-[#0b8e60]">
                                                    {posts.length} {es ? (posts.length === 1 ? 'artículo' : 'artículos') : (posts.length === 1 ? 'article' : 'articles')}
                                                </span>
                                            </div>
                                            <div className="divide-y divide-[#edf2f7]">
                                                {posts.map((post) => {
                                                    const localized = getLocalizedPost(post, lang);
                                                    return (
                                                        <Link
                                                            key={post.slug}
                                                            to={`/resources/blog/${post.slug}/`}
                                                            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3.5 hover:bg-[#f8fafc] transition-colors"
                                                        >
                                                            <div className="min-w-0">
                                                                <p className="text-sm sm:text-base font-bold text-[#1e2c29] group-hover:text-[#0dc383] transition-colors">
                                                                    {localized.title}
                                                                </p>
                                                                <p className="text-xs text-[#1d4c73]/55 mt-0.5">
                                                                    {post.author} · {formatBlogDate(post.publishedAt, lang)}
                                                                </p>
                                                            </div>
                                                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b8e60] shrink-0">
                                                                {localized.readingTimeMinutes} min
                                                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                                            </span>
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    {/* ══ ABOUT THE AUTHOR ══ */}
                    <section className="py-16 bg-[#f4f7fb]">
                        <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
                            <div className="grid md:grid-cols-[auto_1fr] gap-10 items-start">
                                {/* Author avatar */}
                                <div className="flex justify-center">
                                    <div className="w-[9.5rem] h-[9.5rem] rounded-full overflow-hidden border-2 border-white shadow-xl ring-2 ring-[#1d4c73]/10">
                                        <img
                                            src={AUTHOR_AVATAR_URL}
                                            alt="Ernesto Mendoza profile picture"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Author info */}
                                <div>
                                    <span className="inline-block px-3 py-1 rounded-full bg-[#eec843]/15 border border-[#eec843]/30 text-[#b07d1f] text-xs font-bold tracking-widest uppercase mb-3">
                                        {es ? 'Sobre el Autor' : 'About the Author'}
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e2c29] tracking-tight mb-4">
                                        Ernesto Mendoza LLM MSc
                                    </h2>
                                    <p className="text-[#1d4c73]/80 leading-relaxed mb-4">
                                        {es
                                            ? 'CEO y Fundador de AnimiKind Limited. Con formación como Abogado, un Máster en Psicología Conductual, experiencia en HM Probation y un Máster en Inteligencia Artificial — su trayectoria conecta marcos legales, comportamiento humano y tecnología proactiva.'
                                            : "CEO & Founder of AnimiKind Limited. With foundational training as a Lawyer, a Master's in Behavioural Psychology, experience within HM Probation, and a Master's in Artificial Intelligence — his journey bridges the gap between legal frameworks, human behaviour, and proactive technology."}
                                    </p>
                                    <p className="text-[#1d4c73]/65 text-sm leading-relaxed italic">
                                        {es
                                            ? '"Mi objetivo era específico: desarrollar una IA Emocional que actúe como multiplicador de empatía, no como sustituto."'
                                            : '"My goal was specific: to develop an Emotional AI that acts as a force multiplier for empathy, not a replacement for it."'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ══ TOPICS COVERED ══ */}
                    <section className="py-16 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-12">
                                <span className="inline-block px-4 py-1.5 rounded-full bg-[#0dc383]/10 border border-[#0dc383]/20 text-[#0dc383] text-xs font-bold tracking-widest uppercase mb-3">
                                    {es ? 'Lo Que Descubrirás' : "What You'll Discover"}
                                </span>
                                <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e2c29] tracking-tight">
                                    {es ? 'Temas y Análisis' : 'Topics & Insights'}
                                </h2>
                            </div>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {
                                        activeTopics.map((topic, i) => (
                                            <button
                                                key={topic.id}
                                                type="button"
                                                onClick={() => handleTopicSelect(topic.id)}
                                                className="text-left group p-6 bg-[#f8fafc] rounded-[1.5rem] border border-[#e5eaf0] hover:bg-white hover:border-[#0dc383]/35 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fsu cursor-pointer"
                                                style={{ animationDelay: `${i * 60}ms` }}
                                            >
                                                    <div className="flex items-center justify-between gap-2 mb-4">
                                                        <div className="w-12 h-12 rounded-xl bg-[#0dc383]/10 flex items-center justify-center group-hover:bg-[#0dc383] transition-colors duration-300">
                                                            <BrandIcon name={topic.icon as any} color="green" size={22} weight="duotone" />
                                                        </div>
                                                        <span className="px-3 py-1 rounded-full bg-white border border-[#dfe6ee] text-[11px] font-bold text-[#1d4c73]">
                                                            {topic.count} {es ? (topic.count === 1 ? 'artículo' : 'artículos') : (topic.count === 1 ? 'article' : 'articles')}
                                                        </span>
                                                    </div>
                                                    <h3 className="text-lg font-bold text-[#1e2c29] mb-2 group-hover:text-[#0dc383] transition-colors">{topic.title}</h3>
                                                    <p className="text-[#1d4c73]/70 text-sm leading-relaxed">{topic.desc}</p>
                                            </button>
                                        ))
                                    }
                    </div>
                        </div>
                    </section>

                    {/* ══ FINAL CTA ══ */}
                    <section className="py-20 bg-[#0b2340]">
                        <div className="max-w-3xl mx-auto px-6 text-center">
                            <div className="w-20 h-20 rounded-full bg-[#0dc383]/20 flex items-center justify-center mx-auto mb-6">
                                <BrandIcon name="Article" color="green" size={36} weight="duotone" />
                            </div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-3">
                                {es ? '¿Te interesa colaborar o participar en el piloto?' : 'Interested in the Pilot or Collaboration?'}
                            </h2>
                            <p className="text-white/60 text-base mb-8 max-w-xl mx-auto">
                                {es
                                    ? 'Si eres director escolar, responsable de salvaguarda o profesional educativo y deseas intercambiar perspectivas o consultar sobre el piloto, escríbenos.'
                                    : 'If you are a school leader, Designated Safeguarding Lead, or education professional interested in discussing insights or our pilot validation phase, get in touch.'}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact/"
                                    className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-[#0dc383] text-white font-bold text-lg hover:shadow-xl hover:shadow-[#0dc383]/30 transition-all hover:-translate-y-1 active:scale-95"
                                >
                                    {es ? 'Contactar al KindTeam' : 'Contact the KindTeam'}
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <a
                                    href="#article-index"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 border border-white/25 text-white font-bold hover:bg-white/20 transition-all hover:-translate-y-0.5"
                                >
                                    <List className="w-4 h-4" />
                                    {es ? 'Ver Índice de Artículos' : 'View Article Index'}
                                </a>
                            </div>
                        </div>
                    </section>
                </div>
                );
};

                export default TheKindBlogPage;
