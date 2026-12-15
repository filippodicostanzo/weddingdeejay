// seo/pages/showcase.js
export const showcaseSeo = {
    meta: {
        title: "Wedding Videos & Venues We Play",
        description: "Watch wedding films from real nights and explore the venues on the Amalfi Coast and across Italy that trust Wedding Deejay.",
        keywords: 'wedding dj videos, event highlights amalfi coast, luxury venue collaborations, wedding entertainment portfolio, professional dj showcase, amalfi coast venues, wedding music videos',
        image: '/images/header-showcase.webp',
        url: '/showcase'
    },
    schema: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Wedding DJ Portfolio & Event Highlights",
        "description": "Professional wedding DJ performances and event highlights in the Amalfi Coast",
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
        }
    }
};