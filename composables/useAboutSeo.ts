// composables/useAboutSeo.ts
import { aboutSeo } from '~/seo/pages/about';
import { generateSeoMeta } from '~/config/seo';

export function useAboutSeo() {
    useHead(generateSeoMeta(aboutSeo.meta));
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(aboutSeo.schema)
        }]
    });
}
