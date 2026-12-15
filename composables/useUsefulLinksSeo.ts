// composables/useUsefulLinksSeo.ts
import { usefulLinksSeo } from '~/seo/pages/usefullinks';
import { generateSeoMeta } from '~/config/seo';

export function useUsefulLinksSeo() {
    useHead(generateSeoMeta(usefulLinksSeo.meta));
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(usefulLinksSeo.schema)
        }]
    });
}
