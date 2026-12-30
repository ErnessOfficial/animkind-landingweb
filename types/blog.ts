export type BlogCategoryId =
    | 'safeguarding'
    | 'wellbeing'
    | 'emotional-ai'
    | 'school-community'
    | 'edtech'
    | 'reflections';

export interface BlogCategoryMeta {
    id: BlogCategoryId;
    labelEn: string;
    labelEs: string;
    icon: 'ShieldCheck' | 'Heart' | 'Brain' | 'UsersThree' | 'Sparkle' | 'BookOpen';
}

export const BLOG_CATEGORIES: BlogCategoryMeta[] = [
    {
        id: 'safeguarding',
        labelEn: 'Safeguarding & Child Protection',
        labelEs: 'Salvaguarda y Protección',
        icon: 'ShieldCheck',
    },
    {
        id: 'wellbeing',
        labelEn: 'Emotional Wellbeing',
        labelEs: 'Bienestar Emocional',
        icon: 'Heart',
    },
    {
        id: 'emotional-ai',
        labelEn: 'Emotional-AI in Education',
        labelEs: 'IA Emocional en la Educación',
        icon: 'Brain',
    },
    {
        id: 'school-community',
        labelEn: 'School Community',
        labelEs: 'Comunidad Escolar',
        icon: 'UsersThree',
    },
    {
        id: 'edtech',
        labelEn: 'Innovation & EdTech',
        labelEs: 'Innovación y EdTech',
        icon: 'Sparkle',
    },
    {
        id: 'reflections',
        labelEn: 'Reflective Insights',
        labelEs: 'Reflexiones',
        icon: 'BookOpen',
    },
];

export interface LocalizedBlogContent {
    title: string;
    excerpt: string;
    body: string;
    coverAlt: string;
    readingTimeMinutes: number;
}

export interface BlogPost {
    slug: string;
    publishedAt: string; // ISO YYYY-MM-DD
    category: BlogCategoryId;
    tags: string[];
    author: string;
    authorRoleEn: string;
    authorRoleEs: string;
    coverImage: string;
    featured: boolean;
    draft: boolean;
    en: LocalizedBlogContent;
    es: LocalizedBlogContent | null;
}
