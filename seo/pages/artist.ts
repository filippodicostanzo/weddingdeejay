// seo/pages/artist.ts
import type {Artist} from "~/api/types";
import { htmlToText } from "~/utils/artist";

export const singleArtistSeo = {
    generateMeta: (artist: Artist) => ({
        title: `${artist.stage_name} - Professional Wedding DJ in Amalfi Coast`,
        description: `Book ${artist.stage_name}, professional wedding DJ specializing in ${artist.category || artist.type || 'luxury events'}. Creating unforgettable musical experiences for luxury weddings in the Amalfi Coast.`,
        keywords: `${artist.stage_name}, wedding dj, ${artist.category || artist.type || 'wedding entertainment'}, amalfi coast dj, professional wedding entertainer`,
        image: artist.cover,
        url: `/artists/${artist.identifier}`
    }),
    generateSchema: (artist: Artist) => ({
        "@context": "https://schema.org",
        "@type": "Person",
        "name": artist.stage_name,
        "image": artist.cover,
        "description": htmlToText(artist.resume || artist.biography),
        "jobTitle": artist.category || artist.type || 'Wedding DJ',
        "url": `/artists/${artist.identifier}`,
        "worksFor": {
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
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": artist.contacts?.phone,
            "email": artist.contacts?.email,
            "url": artist.contacts?.website
        },
        "sameAs": Object.values(artist.social || {}).filter((url): url is string => !!url)
    })
};