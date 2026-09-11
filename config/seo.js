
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
    return (process.env.NUXT_PUBLIC_SITE_URL || 'https://www.weddingdeejayamalficoast.com').replace(/\/$/, '');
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
        titleTemplate: `%s | ${seo.siteName}`,
        meta: [
            { name: 'description', content: seo.description },
            { name: 'keywords', content: seo.keywords },

            { property: 'og:type', content: 'website' },
            { property: 'og:title', content: seo.title },
            { property: 'og:description', content: seo.description },
            { property: 'og:image', content: imageUrl },
            { property: 'og:url', content: canonicalUrl },
            { property: 'og:site_name', content: seo.siteName },

            { name: 'twitter:card', content: seo.social.twitter.card },
            { name: 'twitter:title', content: seo.title },
            { name: 'twitter:description', content: seo.description },
            { name: 'twitter:image', content: imageUrl },
            { name: 'twitter:site', content: seo.social.twitter.site },

            { name: 'viewport', content: 'width=device-width, initial-scale=1' },
            { charset: 'utf-8' },
            { name: 'robots', content: 'index, follow' },
            { name: 'geo.region', content: 'IT' },
            { name: 'geo.placename', content: 'Amalfi Coast' },
            { name: 'format-detection', content: 'telephone=no' }
        ],
        link: [
            { rel: 'canonical', href: canonicalUrl },
            { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
            {
                rel: 'stylesheet',
                href: 'https://fonts.googleapis.com/css?family=Montserrat:300,400,500,600,700,800,900'
            },
            {
                rel: 'stylesheet',
                href: 'https://fonts.googleapis.com/css?family=Poppins:400,700,900'
            }
        ]
    };
}
