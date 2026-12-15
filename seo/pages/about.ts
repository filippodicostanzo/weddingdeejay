export const aboutSeo = {
    meta: {
        title: "About Us - 20+ Years of Wedding DJs",
        description: "Meet Wedding Deejay: 20+ years of wedding DJs, live musicians and premium equipment on the Amalfi Coast, featured in Bride, Vogue and more.",
        keywords: 'about wedding deejay, amalfi coast wedding dj, luxury wedding entertainment, wedding dj italy, live musicians wedding, featured vogue bride',
        image: '/images/slider-01.webp',
        url: '/about'
    },
    schema: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About Wedding Deejay",
        "description": "Over 20 years of experience DJ'ing in the wedding and events industry in the Amalfi Coast and across Italy",
        "mainEntity": {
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
