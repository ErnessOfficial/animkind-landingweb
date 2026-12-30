import { BLOG_CATEGORIES, BlogCategoryId, BlogCategoryMeta, BlogPost } from '../types/blog';

const VALID_CATEGORIES = new Set<string>(BLOG_CATEGORIES.map((c) => c.id));

function estimateReadingTime(markdown: string): number {
    const plain = markdown
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[#>*_`~-]/g, ' ')
        .trim();
    const words = plain ? plain.split(/\s+/).length : 0;
    return Math.max(1, Math.round(words / 200));
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
    const normalized = raw.replace(/\r\n/g, '\n').trim();
    const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    if (!match) {
        return { meta: {}, body: normalized };
    }

    const meta: Record<string, string> = {};
    for (const line of match[1].split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx === -1) continue;
        const key = trimmed.slice(0, colonIdx).trim();
        let value = trimmed.slice(colonIdx + 1).trim();
        if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
        ) {
            value = value.slice(1, -1);
        }
        meta[key] = value;
    }

    return { meta, body: match[2].trim() };
}

function splitBilingualBody(body: string): { enBody: string; esBody: string } {
    const enMarker = /<!--\s*lang:en\s*-->/i;
    const esMarker = /<!--\s*lang:es\s*-->/i;

    const hasEn = enMarker.test(body);
    const hasEs = esMarker.test(body);

    if (!hasEn && !hasEs) {
        return { enBody: body.trim(), esBody: '' };
    }

    let enBody = '';
    let esBody = '';

    const parts = body.split(/(<!--\s*lang:(?:en|es)\s*-->)/i);
    let currentLang: 'en' | 'es' | null = null;

    for (const part of parts) {
        if (enMarker.test(part)) {
            currentLang = 'en';
        } else if (esMarker.test(part)) {
            currentLang = 'es';
        } else if (currentLang === 'en') {
            enBody += part;
        } else if (currentLang === 'es') {
            esBody += part;
        }
    }

    return {
        enBody: enBody.trim(),
        esBody: esBody.trim(),
    };
}

function parseBlogFile(filePath: string, rawContent: string): BlogPost | null {
    const fileName = filePath.split('/').pop() || '';
    // Ignore template or underscore-prefixed files
    if (!fileName || fileName.startsWith('_')) return null;

    const { meta, body } = parseFrontmatter(rawContent);
    const draft = meta.draft?.toLowerCase() === 'true';
    if (draft) return null;

    const slug = (meta.slug || fileName.replace(/\.md$/i, '')).trim();
    if (!slug) return null;

    const rawCategory = (meta.category || 'reflections').trim().toLowerCase();
    const category: BlogCategoryId = VALID_CATEGORIES.has(rawCategory)
        ? (rawCategory as BlogCategoryId)
        : 'reflections';

    const { enBody, esBody } = splitBilingualBody(body);

    const titleEn = meta.titleEn || meta.title || slug;
    const excerptEn = meta.excerptEn || meta.excerpt || '';
    const coverAltEn = meta.coverAltEn || titleEn;

    const hasSpanish = Boolean(esBody || meta.titleEs);
    const titleEs = meta.titleEs || titleEn;
    const excerptEs = meta.excerptEs || excerptEn;
    const coverAltEs = meta.coverAltEs || titleEs;

    const tags = meta.tags
        ? meta.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [];

    return {
        slug,
        publishedAt: meta.publishedAt || '2026-01-01',
        category,
        tags,
        author: meta.author || 'Ernesto Mendoza LLM MSc',
        authorRoleEn: meta.authorRoleEn || 'CEO & Founder, AnimiKind Limited',
        authorRoleEs: meta.authorRoleEs || 'CEO y Fundador, AnimiKind Limited',
        coverImage:
            meta.coverImage ||
            'https://res.cloudinary.com/djybwowo6/image/upload/v1773149447/blog-miniatura_pzdkpf.png',
        featured: meta.featured?.toLowerCase() === 'true',
        draft,
        en: {
            title: titleEn,
            excerpt: excerptEn,
            body: enBody || esBody,
            coverAlt: coverAltEn,
            readingTimeMinutes: estimateReadingTime(enBody || esBody),
        },
        es: hasSpanish
            ? {
                title: titleEs,
                excerpt: excerptEs,
                body: esBody || enBody,
                coverAlt: coverAltEs,
                readingTimeMinutes: estimateReadingTime(esBody || enBody),
            }
            : null,
    };
}

const rawModules = import.meta.glob('../content/blog/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
}) as Record<string, string>;

const allPosts: BlogPost[] = Object.entries(rawModules)
    .map(([filePath, raw]) => parseBlogFile(filePath, raw))
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getAllBlogPosts(): BlogPost[] {
    return allPosts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return allPosts.find((post) => post.slug === slug);
}

export function getCategoryMeta(categoryId: BlogCategoryId): BlogCategoryMeta {
    return BLOG_CATEGORIES.find((c) => c.id === categoryId) || BLOG_CATEGORIES[BLOG_CATEGORIES.length - 1];
}

export function formatBlogDate(isoDate: string, lang: 'en' | 'es'): string {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}
