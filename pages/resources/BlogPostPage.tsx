import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Globe, Share2, Tag } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import PrototypeNoticeBanner from '../../components/PrototypeNoticeBanner';
import MarkdownArticle from '../../components/MarkdownArticle';
import { formatBlogDate, getAllBlogPosts, getBlogPostBySlug, getCategoryMeta } from '../../data/blogLoader';

const AUTHOR_AVATAR_URL =
    'https://res.cloudinary.com/djybwowo6/image/upload/v1773593013/ernestoprifilepic_ceyp8f.png';

function getAuthorInitials(name: string): string {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('');
}

function isFounderAuthor(name: string): boolean {
    return name.toLowerCase().includes('ernesto');
}

const BlogPostPage: React.FC = () => {
    const { slug = '' } = useParams<{ slug: string }>();
    const { lang } = useLanguage();
    const es = lang === 'es';
    const [copied, setCopied] = useState(false);

    const post = useMemo(() => getBlogPostBySlug(slug), [slug]);
    const allPosts = useMemo(() => getAllBlogPosts(), []);

    const usingFallbackToEnglish = Boolean(post && es && !post.es);
    const localized = post ? (es && post.es ? post.es : post.en) : null;
    const catMeta = post ? getCategoryMeta(post.category) : null;

    useEffect(() => {
        if (localized) {
            document.title = `${localized.title} – TheKindBlog – AnImiKind`;
        } else {
            document.title = es ? 'Artículo no encontrado – TheKindBlog' : 'Article Not Found – TheKindBlog';
        }
    }, [localized, es]);

    const relatedPosts = useMemo(() => {
        if (!post) return [];
        const others = allPosts.filter((p) => p.slug !== post.slug);
        const sameCat = others.filter((p) => p.category === post.category);
        const rest = others.filter((p) => p.category !== post.category);
        return [...sameCat, ...rest].slice(0, 3);
    }, [allPosts, post]);

    const handleShare = async () => {
        const url = window.location.href;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(url);
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
            }
        } catch {
            // Ignore clipboard permission errors
        }
    };

    if (!post || !localized || !catMeta) {
        return (
            <div className="pt-16">
                <PrototypeNoticeBanner />
                <section className="min-h-[65vh] py-20 px-4 sm:px-6 lg:px-8 bg-[#f4f7fb] flex items-center">
                    <div className="max-w-2xl mx-auto w-full text-center bg-white rounded-[2rem] p-10 md:p-14 border border-[#dfe6ee] shadow-xl">
                        <p className="text-xs font-extrabold tracking-widest uppercase text-[#0dc383] mb-3">
                            TheKindBlog
                        </p>
                        <h1 className="text-3xl font-extrabold text-[#1e2c29] mb-4">
                            {es ? 'No encontramos este artículo' : 'We could not find this article'}
                        </h1>
                        <p className="text-[#1d4c73]/75 mb-8">
                            {es
                                ? 'Es posible que el enlace haya cambiado o que el artículo ya no esté publicado.'
                                : 'The article link may have moved or is no longer published.'}
                        </p>
                        <Link
                            to="/resources/blog/"
                            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0dc383] text-white font-bold hover:bg-[#0bb075] transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            {es ? 'Volver a TheKindBlog' : 'Back to TheKindBlog'}
                        </Link>
                    </div>
                </section>
            </div>
        );
    }

    return (
        <div className="pt-16">
            {/* ══ ARTICLE HERO HEADER ══ */}
            <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#061529] via-[#0b2340] to-[#0a3d28] text-white">
                <svg className="absolute inset-0 w-full h-full opacity-[0.06]" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice">
                    {Array.from({ length: 8 }).map((_, c) => Array.from({ length: 4 }).map((_, r) => (
                        <circle key={`${c}-${r}`} cx={c * 175 + 80} cy={r * 95 + 45} r="3" fill="#0dc383" />
                    )))}
                </svg>

                <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 py-14 md:py-16">
                    {/* Breadcrumb */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white/80 mb-6">
                        <Link to="/resources/blog/" className="inline-flex items-center gap-1.5 text-[#0dc383] hover:underline">
                            <ArrowLeft className="w-3.5 h-3.5" />
                            TheKindBlog
                        </Link>
                        <span>/</span>
                        <span>{es ? catMeta.labelEs : catMeta.labelEn}</span>
                    </div>

                    {/* Category badge */}
                    <span className="inline-block px-3.5 py-1 rounded-full bg-[#0dc383]/20 border border-[#0dc383]/40 text-[#0dc383] text-xs font-bold tracking-wider uppercase mb-4">
                        {es ? catMeta.labelEs : catMeta.labelEn}
                    </span>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5">
                        {localized.title}
                    </h1>

                    <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-7 max-w-3xl">
                        {localized.excerpt}
                    </p>

                    {/* Meta row */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/15">
                        <div className="flex items-center gap-3">
                            {isFounderAuthor(post.author) ? (
                                <img
                                    src={AUTHOR_AVATAR_URL}
                                    alt={post.author}
                                    className="w-11 h-11 rounded-full object-cover border-2 border-[#0dc383]/50"
                                />
                            ) : (
                                <div className="w-11 h-11 rounded-full bg-[#0dc383]/20 border-2 border-[#0dc383]/50 flex items-center justify-center text-sm font-extrabold text-[#0dc383]">
                                    {getAuthorInitials(post.author)}
                                </div>
                            )}
                            <div>
                                <p className="text-sm font-extrabold text-white">{post.author}</p>
                                <p className="text-xs text-white/80">
                                    {es ? post.authorRoleEs : post.authorRoleEn}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/75">
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-[#0dc383]" />
                                {formatBlogDate(post.publishedAt, lang)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-[#eec843]" />
                                {localized.readingTimeMinutes} {es ? 'min de lectura' : 'min read'}
                            </span>
                            <button
                                type="button"
                                onClick={handleShare}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors cursor-pointer"
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-[#0dc383]" />
                                        {es ? 'Enlace copiado' : 'Link copied'}
                                    </>
                                ) : (
                                    <>
                                        <Share2 className="w-3.5 h-3.5" />
                                        {es ? 'Compartir' : 'Share'}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <PrototypeNoticeBanner />

            {/* ══ ARTICLE BODY ══ */}
            <section className="py-12 md:py-16 bg-[#f4f7fb]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <article className="bg-white rounded-[2rem] border border-[#dfe6ee] shadow-xl overflow-hidden">
                        {/* Cover Image */}
                        {post.coverImage && (
                            <div className="w-full max-h-[460px] overflow-hidden border-b border-[#e5eaf0] bg-[#0b2340]">
                                <img
                                    src={post.coverImage}
                                    alt={localized.coverAlt}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        <div className="px-6 sm:px-10 md:px-14 py-10 md:py-12">
                            {usingFallbackToEnglish && (
                                <div className="mb-8 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#f4f7fb] border border-[#d7e2ea] text-xs font-semibold text-[#1d4c73]">
                                    <Globe className="w-4 h-4 text-[#0dc383] shrink-0" />
                                    Este artículo está disponible actualmente en inglés; su traducción al español se añadirá próximamente.
                                </div>
                            )}

                            <MarkdownArticle content={localized.body} />

                            {/* Tags */}
                            {post.tags.length > 0 && (
                                <div className="mt-10 pt-6 border-t border-[#e5eaf0] flex flex-wrap items-center gap-2">
                                    <Tag className="w-4 h-4 text-[#1d4c73]/50 mr-1" />
                                    {post.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded-full bg-[#f4f7fb] border border-[#dfe6ee] text-[#1d4c73] text-xs font-bold"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Author Card */}
                            <div className="mt-10 p-6 sm:p-7 rounded-2xl bg-[#f8fafc] border border-[#e5eaf0] flex flex-col sm:flex-row items-center sm:items-start gap-5">
                                {isFounderAuthor(post.author) ? (
                                    <img
                                        src={AUTHOR_AVATAR_URL}
                                        alt={post.author}
                                        className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md shrink-0"
                                    />
                                ) : (
                                    <div className="w-16 h-16 rounded-full bg-[#0b2340] border-2 border-white shadow-md shrink-0 flex items-center justify-center text-lg font-extrabold text-[#0dc383]">
                                        {getAuthorInitials(post.author)}
                                    </div>
                                )}
                                <div className="text-center sm:text-left">
                                    <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#b07d1f] mb-1">
                                        {es ? 'Autoría' : 'Written By'}
                                    </p>
                                    <p className="text-lg font-extrabold text-[#1e2c29]">{post.author}</p>
                                    <p className="text-sm text-[#1d4c73]/75 leading-relaxed mt-1">
                                        {isFounderAuthor(post.author)
                                            ? es
                                                ? 'CEO y Fundador de AnimiKind Limited. Abogado, Máster en Psicología Conductual y Máster en Inteligencia Artificial, enfocado en salvaguarda proactiva y bienestar emocional escolar.'
                                                : "CEO & Founder of AnimiKind Limited. Lawyer, MSc in Behavioural Psychology, and MSc in Artificial Intelligence, dedicated to proactive safeguarding and emotional wellbeing in schools."
                                            : es
                                                ? `${post.authorRoleEs} · Colaboradora en TheKindBlog por AnimiKind.`
                                                : `${post.authorRoleEn} · Contributing author for TheKindBlog by AnimiKind.`}
                                    </p>
                                </div>
                            </div>

                            {/* Bottom navigation */}
                            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <Link
                                    to="/resources/blog/"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1d4c73] text-white font-bold text-sm hover:bg-[#0b2340] transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    {es ? 'Ver todos los artículos' : 'All TheKindBlog Articles'}
                                </Link>
                                <Link
                                    to="/contact/"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0dc383] text-white font-bold text-sm hover:bg-[#0bb075] transition-colors"
                                >
                                    {es ? 'Consultas sobre piloto y alianzas' : 'Pilot & Partnership Enquiries'}
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </article>

                    {/* Related Articles */}
                    {relatedPosts.length > 0 && (
                        <div className="mt-14">
                            <h2 className="text-2xl font-extrabold text-[#1e2c29] mb-6">
                                {es ? 'Más en TheKindBlog' : 'More from TheKindBlog'}
                            </h2>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {relatedPosts.map((rel) => {
                                    const relLoc = es && rel.es ? rel.es : rel.en;
                                    const relCat = getCategoryMeta(rel.category);
                                    return (
                                        <Link
                                            key={rel.slug}
                                            to={`/resources/blog/${rel.slug}/`}
                                            className="group flex flex-col bg-white rounded-2xl border border-[#dfe6ee] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
                                        >
                                            <div className="aspect-[16/10] overflow-hidden bg-[#0b2340]">
                                                <img
                                                    src={rel.coverImage}
                                                    alt={relLoc.coverAlt}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="p-5 flex flex-col flex-1">
                                                <span className="text-[11px] font-bold text-[#0b8e60] mb-1.5">
                                                    {es ? relCat.labelEs : relCat.labelEn}
                                                </span>
                                                <h3 className="text-base font-extrabold text-[#1e2c29] group-hover:text-[#0dc383] transition-colors leading-snug mb-2">
                                                    {relLoc.title}
                                                </h3>
                                                <p className="text-xs text-[#1d4c73]/60 mt-auto">
                                                    {formatBlogDate(rel.publishedAt, lang)} · {relLoc.readingTimeMinutes} min
                                                </p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default BlogPostPage;
