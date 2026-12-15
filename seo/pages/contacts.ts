// seo/pages/contacts.js
export const contactsSeo = {
    meta: {
        title: "Contact Wedding Deejay",
        description: "Tell us the date and venue of your wedding. Call, WhatsApp, email or send a message and we'll take care of the music.",
        keywords: 'wedding dj contact, amalfi coast dj booking, wedding entertainment inquiry, dj services contact, wedding music consultation',
        image: '/images/header-contacts.webp',
        url: '/contacts'
    },
    schema: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Wedding Deejay",
        "description": "Contact page for Wedding Deejay services in Amalfi Coast",
        "provider": {
            "@type": "Organization",
            "name": "Wedding Deejay",
            "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "areaServed": "Amalfi Coast",
                "availableLanguage": ["en", "it"]
            },
            "location": {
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