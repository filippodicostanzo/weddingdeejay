// seo/pages/journal.ts
import type { JournalPost } from '~/api/types/journal';
import { getSiteUrl } from '~/config/seo';

export const journalSeo = {
    meta: {
        title: "Wedding Journal - Music, Sound & Planning Tips",
        description: "Advice from our wedding DJs and musicians on the Amalfi Coast: choosing the music, technical requirements, permits and planning your celebration.",
        keywords: 'wedding music tips, amalfi coast wedding planning, wedding dj advice, destination wedding italy, wedding sound and lights',
        image: '/images/header-showcase.webp',
        url: '/journal'
    },
    generateSchema(posts: JournalPost[]) {
        const site = getSiteUrl();
        return {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "headline": this.meta.title,
            "description": this.meta.description,
            "url": `${site}/journal/`,
            "mainEntity": {
                "@type": "ItemList",
                "itemListElement": posts.map((post, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "url": `${site}/journal/${post.identifier}/`,
                    "name": post.title
                }))
            }
        };
    }
};
