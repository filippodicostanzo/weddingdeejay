// composables/useJournalSeo.ts
import type { JournalPost, JournalPostDetail } from '~/api/types/journal';
import { journalSeo } from '~/seo/pages/journal';
import { singleJournalSeo } from '~/seo/pages/journal-post';
import { generateSeoMeta } from '~/config/seo';

export function useJournalSeo(data: JournalPost[] | JournalPostDetail | undefined, type: 'list' | 'single' = 'list') {
    if (type === 'single' && data && !Array.isArray(data)) {
        useHead(generateSeoMeta(singleJournalSeo.generateMeta(data as JournalPostDetail)));
        useHead({
            script: [{
                type: 'application/ld+json',
                innerHTML: JSON.stringify(singleJournalSeo.generateSchema(data as JournalPostDetail))
            }]
        });
    } else if (Array.isArray(data)) {
        useHead(generateSeoMeta(journalSeo.meta));
        useHead({
            script: [{
                type: 'application/ld+json',
                innerHTML: JSON.stringify(journalSeo.generateSchema(data))
            }]
        });
    }
}
