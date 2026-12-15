export const servicesSeo = {
    meta: {
        title: "Wedding DJ, Live Music & Sound Services",
        description: "DJs, live musicians and professional sound and lighting for your wedding on the Amalfi Coast, from the aperitivo to the last dance.",
        keywords: 'wedding entertainment services, amalfi coast wedding music, luxury event services, ceremony music, reception dj, silent disco wedding, sound equipment rental, professional audio services',
        image: '/images/header-services.webp',
        url: '/services'
    },
    schema: {
        "@context": "https://schema.org",
        "@type": "ServicesPage",
        "name": "Wedding Entertainment Services",
        "description": "Professional wedding entertainment and DJ services in the Amalfi Coast",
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