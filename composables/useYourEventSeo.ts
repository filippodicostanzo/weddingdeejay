// composables/useYourEventSeo.ts
import { yourEventSeo } from '~/seo/pages/your-event';
import { generateSeoMeta } from '~/config/seo';

export function useYourEventSeo() {
    useHead(generateSeoMeta(yourEventSeo.meta));
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(yourEventSeo.schema)
        }]
    });
}
