// seo/pages/venues.ts
import type { Venue } from '~/api/types/venue';

export const venuesSeo = {
    meta: {
        title: "Wedding Venues on the Amalfi Coast",
        description: "Villas, resorts and private estates where we play on the Amalfi Coast and across Italy. Find your venue and see our DJ and live music setups.",
        keywords: 'wedding venues amalfi coast, luxury wedding locations italy, destination wedding venues, amalfi coast event spaces',
        image: '/images/header-venues.webp',
        url: '/venues'
    },
    generateSchema(venues: Venue[]) {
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
                "itemListElement": venues.map((venue, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "item": {
                        "@type": "Place",
                        "name": venue.name,
                        "image": venue.cover.url,
                        "description": venue.description,
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": venue.city,
                            "addressRegion": "Campania",
                            "addressCountry": "IT"
                        },
                        "url": `${process.env.NUXT_PUBLIC_SITE_URL}/venues/${venue.identifier}`
                    }
                }))
            }
        };
    }
};