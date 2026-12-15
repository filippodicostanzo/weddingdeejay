import { getSiteUrl } from '~/config/seo';

// seo/pages/quote.ts
export const quoteSeo = {
    meta: {
        title: "Request a Wedding DJ Quote",
        description: "Request a personalised quote: pick the moments of your wedding day, add the day before or after, and choose DJs and live musicians.",
        keywords: 'wedding dj quote, amalfi coast entertainment booking, wedding music services, event dj booking, luxury wedding entertainment',
        image: '/images/header-quote.webp',
        url: '/quote'
    },
    schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Wedding DJ Services Quote Request",
        "description": "Request a personalized quote for professional wedding DJ services in the Amalfi Coast",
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
        "potentialAction": {
            "@type": "ReservationAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": `${getSiteUrl()}/quote/`,
                "actionPlatform": [
                    "http://schema.org/DesktopWebPlatform",
                    "http://schema.org/MobileWebPlatform"
                ]
            },
            "result": {
                "@type": "Reservation",
                "provider": {
                    "@type": "Organization",
                    "name": "Wedding Deejay"
                }
            }
        }
    }
};