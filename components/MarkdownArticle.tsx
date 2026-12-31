import React from 'react';
import { Link } from 'react-router-dom';

interface MarkdownArticleProps {
    content: string;
}

export function slugifyHeading(text: string): string {
    return text
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
    const nodes: React.ReactNode[] = [];
    // Matches links [label](url), bold **text**, italic *text*, or inline code `code`
    const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            nodes.push(text.slice(lastIndex, match.index));
        }

        const key = `${keyPrefix}-${tokenIdx++}`;
        if (match[2] && match[3]) {
            const label = match[2];
            const href = match[3].trim();
            if (href.startsWith('/')) {
                nodes.push(
                    <Link
                        key={key}
                        to={href}
                        className="font-semibold text-[#0b8e60] underline decoration-[#0dc383]/50 underline-offset-4 hover:text-[#1d4c73] transition-colors"
                    >
                        {label}
                    </Link>,
                );
            } else {
                nodes.push(
                    <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#0b8e60] underline decoration-[#0dc383]/50 underline-offset-4 hover:text-[#1d4c73] transition-colors"
                    >
                        {label}
                    </a>,
                );
            }
        } else if (match[4]) {
            nodes.push(
                <strong key={key} className="font-bold text-[#1e2c29]">
                    {renderInline(match[4], `${key}-b`)}
                </strong>,
            );
        } else if (match[5]) {
            nodes.push(
                <em key={key} className="italic">
                    {renderInline(match[5], `${key}-i`)}
                </em>,
            );
        } else if (match[6]) {
            nodes.push(
                <code
                    key={key}
                    className="px-1.5 py-0.5 rounded bg-[#f4f7fb] border border-[#dfe6ee] text-[#1d4c73] text-[0.9em] font-mono"
                >
                    {match[6]}
                </code>,
            );
        }

        lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
        nodes.push(text.slice(lastIndex));
    }

    return nodes;
}

const MarkdownArticle: React.FC<MarkdownArticleProps> = ({ content }) => {
    const lines = content.replace(/\r\n/g, '\n').split('\n');
    const blocks: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];
        const trimmed = line.trim();

        if (!trimmed) {
            i++;
            continue;
        }

        // Horizontal rule
        if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
            blocks.push(<hr key={`hr-${i}`} className="my-10 border-t border-[#dfe6ee]" />);
            i++;
            continue;
        }

        // Standalone Markdown image: ![alt](url)
        const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (imageMatch) {
            const [, alt, src] = imageMatch;
            blocks.push(
                <figure key={`img-${i}`} className="my-8">
                    <div className="overflow-hidden rounded-2xl border border-[#dfe6ee] shadow-md bg-[#f8fafc]">
                        <img
                            src={src.trim()}
                            alt={alt || 'Article illustration'}
                            className="w-full h-auto object-cover"
                            loading="lazy"
                        />
                    </div>
                    {alt && (
                        <figcaption className="mt-2.5 text-center text-xs font-medium text-[#1d4c73]/60 italic">
                            {alt}
                        </figcaption>
                    )}
                </figure>,
            );
            i++;
            continue;
        }

        // Headings
        const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
        if (headingMatch) {
            const level = headingMatch[1].length;
            const text = headingMatch[2].trim();
            const headingId = slugifyHeading(text);
            if (level === 1 || level === 2) {
                blocks.push(
                    <h2
                        key={`h2-${i}`}
                        id={headingId}
                        className="mt-10 mb-4 text-2xl md:text-[1.65rem] font-extrabold text-[#1e2c29] tracking-tight leading-snug scroll-mt-24"
                    >
                        {renderInline(text, `h2-${i}`)}
                    </h2>,
                );
            } else if (level === 3) {
                blocks.push(
                    <h3
                        key={`h3-${i}`}
                        id={headingId}
                        className="mt-8 mb-3 text-xl font-extrabold text-[#1d4c73] tracking-tight leading-snug scroll-mt-24"
                    >
                        {renderInline(text, `h3-${i}`)}
                    </h3>,
                );
            } else {
                blocks.push(
                    <h4
                        key={`h4-${i}`}
                        id={headingId}
                        className="mt-6 mb-2 text-lg font-bold text-[#1d4c73] leading-snug scroll-mt-24"
                    >
                        {renderInline(text, `h4-${i}`)}
                    </h4>,
                );
            }
            i++;
            continue;
        }

        // Blockquote
        if (trimmed.startsWith('>')) {
            const quoteLines: string[] = [];
            const startIdx = i;
            while (i < lines.length && lines[i].trim().startsWith('>')) {
                quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
                i++;
            }
            blocks.push(
                <blockquote
                    key={`bq-${startIdx}`}
                    className="my-7 pl-5 pr-6 py-4 rounded-r-2xl border-l-4 border-[#0dc383] bg-[#eff9f4]/70 text-[#1d4c73] italic text-base md:text-lg leading-relaxed"
                >
                    {quoteLines.map((ql, idx) => (
                        <p key={idx} className={idx > 0 ? 'mt-2' : ''}>
                            {renderInline(ql, `bq-${startIdx}-${idx}`)}
                        </p>
                    ))}
                </blockquote>,
            );
            continue;
        }

        // Unordered list
        if (/^[-*•]\s+/.test(trimmed)) {
            const items: string[] = [];
            const startIdx = i;
            while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
                items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
                i++;
            }
            blocks.push(
                <ul key={`ul-${startIdx}`} className="my-5 space-y-2.5 pl-6 list-disc marker:text-[#0dc383]">
                    {items.map((item, idx) => (
                        <li
                            key={idx}
                            className="text-[#1e2c29]/85 text-base md:text-[1.0625rem] leading-relaxed pl-1"
                        >
                            {renderInline(item, `ul-${startIdx}-${idx}`)}
                        </li>
                    ))}
                </ul>,
            );
            continue;
        }

        // Ordered list
        if (/^\d+\.\s+/.test(trimmed)) {
            const items: string[] = [];
            const startIdx = i;
            while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
                items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
                i++;
            }
            blocks.push(
                <ol key={`ol-${startIdx}`} className="my-5 space-y-2.5 pl-6 list-decimal marker:font-bold marker:text-[#1d4c73]">
                    {items.map((item, idx) => (
                        <li
                            key={idx}
                            className="text-[#1e2c29]/85 text-base md:text-[1.0625rem] leading-relaxed pl-1"
                        >
                            {renderInline(item, `ol-${startIdx}-${idx}`)}
                        </li>
                    ))}
                </ol>,
            );
            continue;
        }

        // Paragraph (group consecutive plain text lines)
        const paraLines: string[] = [];
        const startIdx = i;
        while (
            i < lines.length &&
            lines[i].trim() !== '' &&
            !/^(#{1,4}\s+|>\s?|[-*•]\s+|\d+\.\s+|!\[|-{3,}$|\*{3,}$)/.test(lines[i].trim())
        ) {
            paraLines.push(lines[i].trim());
            i++;
        }
        blocks.push(
            <p
                key={`p-${startIdx}`}
                className="my-5 text-[#1e2c29]/85 text-base md:text-[1.0625rem] leading-[1.82]"
            >
                {renderInline(paraLines.join(' '), `p-${startIdx}`)}
            </p>,
        );
    }

    return <div className="max-w-none">{blocks}</div>;
};

export default MarkdownArticle;
