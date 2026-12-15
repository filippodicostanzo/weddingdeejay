// seo/pages/journal-post.ts
import type { JournalPostDetail } from '~/api/types/journal';
import { getSiteUrl, toAbsoluteUrl } from '~/config/seo';

export const singleJournalSeo = {
    generateMeta: (post: JournalPostDetail) => ({
        title: post.meta_title || post.title,
        description: post.meta_description || post.excerpt || undefined,
        keywords: [post.category?.name, ...post.tags.map(t => t.name)].filter(Boolean).join(', ') || undefined,
        image: post.cover || '/images/header-showcase.webp',
        imageAlt: post.cover_alt || post.title,
        url: `/journal/${post.identifier}`,
        ogType: 'article',
        extraMeta: [
            { property: 'article:published_time', content: post.published_at },
            { property: 'article:modified_time', content: post.updated_at },
            { property: 'article:author', content: post.author || 'Wedding Deejay' },
            ...(post.category ? [{ property: 'article:section', content: post.category.name }] : []),
            ...post.tags.map(t => ({ property: 'article:tag', content: t.name }))
        ]
    }),
    generateSchema: (post: JournalPostDetail) => ({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.meta_description || post.excerpt,
        "image": post.cover ? [post.cover] : [toAbsoluteUrl('/images/header-showcase.webp')],
        "interactionStatistic": {
            "@type": "InteractionCounter",
            "interactionType": "https://schema.org/ReadAction",
            "userInteractionCount": post.views ?? 0
        },
        "datePublished": post.published_at,
        "dateModified": post.updated_at,
        "inLanguage": post.locale,
        "articleSection": post.category?.name,
        "keywords": post.tags.map(t => t.name).join(', ') || undefined,
        "mainEntityOfPage": toAbsoluteUrl(`/journal/${post.identifier}`),
        "author": {
            "@type": "Organization",
            "name": post.author || "Wedding Deejay",
            "url": getSiteUrl()
        },
        "publisher": {
            "@type": "Organization",
            "name": "Wedding Deejay",
            "url": getSiteUrl(),
            "logo": { "@type": "ImageObject", "url": toAbsoluteUrl('/images/logo.png') }
        }
    })
};
