// composables/usePrivateSeo.js
import { privateSeo } from '~/seo/pages/private';
import { generateSeoMeta } from '~/config/seo';

export function usePrivateSeo() {
    const baseMeta = privateSeo.meta;

    useHead(generateSeoMeta(baseMeta));
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(privateSeo.schema)
        }]
    });
}