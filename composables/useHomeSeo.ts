// composables/useHomeSeo.ts
import { homeSeo } from '~/seo/pages/home';
import { generateSeoMeta } from '~/config/seo';

export function useHomeSeo() {
    useHead(generateSeoMeta(homeSeo.meta));
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(homeSeo.schema)
        }]
    });
}
