
export const defaultSeoConfig = {
    title: 'Wedding Deejay - Professional DJs for your Event',
    description: 'Premier wedding and event DJs with over 20 years of experience in the Amalfi Coast. Offering bespoke music entertainment, silent disco, and professional sound services for luxury weddings and exclusive events in Italy.',
    keywords: 'wedding dj amalfi coast, event dj italy, luxury wedding entertainment, professional dj services, amalfi coast events, wedding music italy, silent disco events, wedding party dj, italian riviera events, professional sound services',
    image: '/images/slider-01.webp',
    url: '/',
    siteName: 'Wedding Deejay',

    social: {
        twitter: {
            card: 'summary_large_image',
            site: '@weddingdeejay'
        }
    }
};

export function getSiteUrl() {
    return (process.env.NUXT_PUBLIC_SITE_URL || 'https://www.weddingdeejay.it').replace(/\/$/, '');
}

function hasFileExtension(path) {
    const lastSegment = path.split('/').pop() || '';
    return /\.[a-z0-9]+$/i.test(lastSegment);
}

export function toAbsoluteUrl(path, { trailingSlash = true } = {}) {
    if (!path) {
        return `${getSiteUrl()}/`;
    }
    if (path.startsWith('http')) {
        return path;
    }

    const [pathname, hash = ''] = path.split('#');
    let normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;

    if (trailingSlash && normalized !== '/' && !normalized.endsWith('/') && !hasFileExtension(normalized)) {
        normalized += '/';
    }

    const absolute = `${getSiteUrl()}${normalized}`;
    return hash ? `${absolute}#${hash}` : absolute;
}

export function generateSeoMeta(options = {}) {
    const seo = { ...defaultSeoConfig, ...options };
    const canonicalUrl = toAbsoluteUrl(seo.url);
    const imageUrl = toAbsoluteUrl(seo.image);

    return {
        title: seo.title,
        // `titleTemplate: '%s'` in a page's meta drops the brand suffix (e.g. the home page).
        titleTemplate: seo.titleTemplate ?? `%s | ${seo.siteName}`,
        meta: [
            { name: 'description', content: seo.description },
            { name: 'keywords', content: seo.keywords },

            { property: 'og:type', content: seo.ogType || 'website' },
            { property: 'og:title', content: seo.title },
            { property: 'og:description', content: seo.description },
            { property: 'og:image', content: imageUrl },
            { property: 'og:url', content: canonicalUrl },
            { property: 'og:site_name', content: seo.siteName },
            ...(seo.imageAlt ? [{ property: 'og:image:alt', content: seo.imageAlt }, { name: 'twitter:image:alt', content: seo.imageAlt }] : []),
            // Extra tags of the page (e.g. article:published_time).
            ...(seo.extraMeta || []),
            { property: 'og:locale', content: 'en_US' },

            { name: 'twitter:card', content: seo.social.twitter.card },
            { name: 'twitter:title', content: seo.title },
            { name: 'twitter:description', content: seo.description },
            { name: 'twitter:image', content: imageUrl },
            { name: 'twitter:site', content: seo.social.twitter.site },

            // robots comes from the page's meta (noindex for private pages), indexable by default.
            { name: 'robots', content: seo.robots || 'index, follow, max-image-preview:large' },
            { name: 'geo.region', content: 'IT' },
            { name: 'geo.placename', content: 'Amalfi Coast' },
            { name: 'format-detection', content: 'telephone=no' }
        ],
        link: [
            { rel: 'canonical', href: canonicalUrl },
            { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
        ]
    };
}
