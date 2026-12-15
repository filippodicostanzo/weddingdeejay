// composables/usePrivacySeo.ts
import { privacySeo } from '~/seo/pages/privacy';
import { generateSeoMeta } from '~/config/seo';

// `variant: 'app'` is the privacy policy of the mobile app (/privacy-app): its own title and canonical,
// so both pages can be indexed without competing with each other.
export function usePrivacySeo(variant: 'site' | 'app' = 'site') {
    const meta = variant === 'app'
        ? { ...privacySeo.meta, title: 'Privacy Policy - Wedding Deejay App', url: '/privacy-app' }
        : privacySeo.meta
    useHead(generateSeoMeta(meta));
    useHead({
        script: [{
            type: 'application/ld+json',
            innerHTML: JSON.stringify(privacySeo.schema)
        }]
    });
}