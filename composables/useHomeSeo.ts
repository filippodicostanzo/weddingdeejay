// composables/useHomeSeo.ts
import { homeSeo } from '~/seo/pages/home';
import { generateSeoMeta, getSiteUrl } from '~/config/seo';

export function useHomeSeo() {
    useHead(generateSeoMeta(homeSeo.meta));
    useHead({
        script: [
            {
                type: 'application/ld+json',
                innerHTML: JSON.stringify(homeSeo.schema)
            },
            {
                // Tells Google the site name shown above the result title
                type: 'application/ld+json',
                innerHTML: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'WebSite',
                    name: 'Wedding Deejay',
                    alternateName: ['WeddingDeejay', 'weddingdeejay.it'],
                    url: `${getSiteUrl()}/`
                })
            }
        ]
    });
}
