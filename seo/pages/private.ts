// seo/pages/private.js
export const privateSeo = {
    meta: {
        title: "Private Area",
        description: "Private area for Wedding Deejay clients.",
        robots: 'noindex, nofollow', // Impedisce l'indicizzazione della pagina privata
        image: '/images/header-private.webp',
        url: '/song-requests'
    },
    schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Private Area",
        "description": "Private access area for authorized users",
        "accessMode": "textual",
        "accessModeSufficient": {
            "@type": "ItemList",
            "itemListElement": ["textual"]
        },
        "isAccessibleForFree": false
    }
};