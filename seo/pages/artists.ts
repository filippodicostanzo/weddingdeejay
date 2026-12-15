// seo/pages/artists.ts
import type { Artist } from '~/api/types/artist';
import { htmlToText } from '~/utils/artist';

export const artistsSeo = {
    meta: {
        title: "Wedding DJs & Live Musicians",
        description: "Meet our wedding DJs, saxophonists, vocalists, percussionists and performers: hand-picked artists for weddings on the Amalfi Coast and in Italy.",
        keywords: 'wedding dj performers, professional dj artists amalfi coast, wedding entertainment italy, luxury event djs',
        image: '/images/header-artists.webp',
        url: '/artists'
    },
    generateSchema(artists: Artist[]) {
        return {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "headline": this.meta.title,
            "description": this.meta.description,
            "provider": {
                "@type": "Organization",
                "name": "Wedding Deejay",
                "areaServed": {
                    "@type": "Place",
                    "name": "Amalfi Coast",
                    "address": {
                        "@type": "PostalAddress",
                        "addressRegion": "Campania",
                        "addressCountry": "IT"
                    }
                }
            },
            "mainEntity": {
                "@type": "ItemList",
                "itemListElement": artists.map((artist, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                        "@type": "Person",
                        "name": artist.stage_name,
                        "image": artist.cover,
                        "description": htmlToText(artist.resume || artist.biography),
                        "jobTitle": artist.category || artist.type,
                        "url": `${process.env.NUXT_PUBLIC_SITE_URL}/artists/${artist.identifier}`
                    }
                }))
            }
        };
    }
};