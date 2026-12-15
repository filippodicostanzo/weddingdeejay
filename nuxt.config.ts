// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import googleFonts from "./config/googleFonts";
import cookies from "./config/cookies";


// @ts-ignore
export default defineNuxtConfig({
    compatibilityDate: '2026-09-12',
    // Keep the existing flat (Nuxt 3 style) directory layout instead of Nuxt 4's new app/ default.
    srcDir: '.',
    dir: {
        app: 'app',
    },
    devtools: {enabled: true},
    css: [
        '~/assets/css/main.css',
        '@fortawesome/fontawesome-svg-core/styles.css',
        'swiper/css',
        'swiper/css/navigation',
        'swiper/css/pagination'
    ],
    modules: ['@nuxtjs/google-fonts', '@dargmuesli/nuxt-cookie-control', 'nuxt-gtag', '@nuxtjs/sitemap'],

    site: {
        url: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.weddingdeejay.it',
        name: 'Wedding Deejay',
        trailingSlash: true,
    },

    experimental: {
        defaults: {
            nuxtLink: {
                trailingSlash: 'append',
            },
        },
    },

    sitemap: {
        strictNuxtContentPaths: true,
        autoLastmod: true,
        credits: false,
        zeroRuntime: true,
        // Only indexable, canonical pages belong in the sitemap.
        exclude: [
            '/song-requests',
            '/song-requests/**',
            '/private',
            '/private/**',
            '/packages' // redirects to /your-event
        ],
        defaults: {
            changefreq: 'monthly',
            priority: 0.6
        },
        urls: async () => {
            const { useArtistService } = await import('./api/services/artists')
            const { useVenueService } = await import('./api/services/venues')
            const { useLiveSetService } = await import('./api/services/livesets')
            const { useJournalService } = await import('./api/services/journal')

            const artistService = useArtistService()
            const venueService = useVenueService()
            const livesetService = useLiveSetService()
            const journalService = useJournalService()

            try {
                const [artists, venues, livesets, journalPosts] = await Promise.all([
                    artistService.getArtists(),
                    venueService.getVenues(),
                    livesetService.getLiveSets(),
                    journalService.getPosts().catch(() => [])
                ])

                const journalUrls = journalPosts.map(post => ({
                    loc: `/journal/${post.identifier}`,
                    lastmod: post.updated_at,
                    changefreq: 'monthly',
                    priority: 0.7
                }))

                // lastmod comes from the CMS record, so it only changes when the content does.
                const artistUrls = artists.map(artist => ({
                    loc: `/artists/${artist.identifier}`,
                    lastmod: artist.updated_at,
                    changefreq: 'monthly',
                    priority: 0.8
                }))

                const venueUrls = venues.map(venue => ({
                    loc: `/venues/${venue.identifier}`,
                    lastmod: venue.updated_at,
                    changefreq: 'monthly',
                    priority: 0.8
                }))

                const livesetUrls = livesets.map(liveset => ({
                    loc: `/livesets/${liveset.identifier}`,
                    lastmod: liveset.updated_at,
                    changefreq: 'monthly',
                    priority: 0.7
                }))

                return [...artistUrls, ...venueUrls, ...livesetUrls, ...journalUrls]
            } catch (error) {
                console.error('Errore durante la generazione delle URL per la sitemap:', error)
                return []
            }
        }
    },

    // Sitemap priority/frequency of the main pages (Google mostly relies on lastmod, but other crawlers read these).
    routeRules: {
        // The private area moved to /song-requests
        '/private': { redirect: '/song-requests' },
        '/private/songs': { redirect: '/song-requests/songs' },
        '/': { sitemap: { changefreq: 'weekly', priority: 1 } },
        '/services': { sitemap: { priority: 0.9 } },
        '/your-event': { sitemap: { priority: 0.9 } },
        '/quote': { sitemap: { priority: 0.9 } },
        '/about': { sitemap: { priority: 0.8 } },
        '/artists': { sitemap: { priority: 0.8 } },
        '/venues': { sitemap: { priority: 0.8 } },
        '/contacts': { sitemap: { priority: 0.8 } },
        '/reviews': { sitemap: { changefreq: 'weekly', priority: 0.7 } },
        '/showcase': { sitemap: { priority: 0.7 } },
        '/livesets': { sitemap: { priority: 0.7 } },
        '/journal': { sitemap: { changefreq: 'weekly', priority: 0.8 } },
        '/playlists': { sitemap: { priority: 0.6 } },
    },

    ...googleFonts,
    ...cookies,


    // Google Analytics only starts after the visitor accepts the "analytics" cookie category
    // (see plugins/analytics.client.ts).
    gtag: {
        id: process.env.NUXT_GOOGLE_ANALYTICS_ID,
        initMode: 'manual',
    },

    build: {
        transpile: [
            '@fortawesome/fontawesome-svg-core',
            '@fortawesome/free-solid-svg-icons',
            '@fortawesome/free-regular-svg-icons',
            '@fortawesome/free-brands-svg-icons',
            '@fortawesome/vue-fontawesome',
            'swiper'
        ]
    },

    nitro: {
        prerender: {
            crawlLinks: true,  // Questo permette di crawlare automaticamente i link
            // Same route is crawled both with and without a trailing slash (see site.trailingSlash),
            // and both hash to the same payload cache key. Rendering them concurrently races on the
            // same cache file rename (fails intermittently, esp. on Windows) — serialize instead.
            concurrency: 1,
            // Every public page is listed so it is always generated, even when nothing links to it.
            routes: [
                '/', '/about', '/services', '/your-event', '/artists', '/venues', '/livesets', '/playlists',
                '/showcase', '/journal', '/reviews', '/contacts', '/quote', '/useful-links', '/useful-links/siae-tax',
                '/privacy-app'
            ],  // Specifichiamo la route principale degli artisti
            ignore: [
                // ignora la pagina private principale
                '/private/contacts',
                'artists/contacts',
                'venues/contacts',
                'livesets/contacts',
                'journal/contacts',
                '/useful-links/contacts'
                // ignora tutte le sottopagine di private
            ]
        }
    },
    vite: {
        plugins: [
            tailwindcss(),
        ],
        ssr: {
            noExternal: ["form-data"],
        },
        optimizeDeps: {
            include: ['@babel/parser']
        }
    },
    hooks: {
        'nitro:config': async (nitroConfig) => {
            // @ts-ignore
            const {useArtistService} = await import('./api/services/artists')
            // @ts-ignore
            const {useVenueService} = await import('./api/services/venues')
            // @ts-ignore
            const { useLiveSetService } = await import('./api/services/livesets')
            // @ts-ignore
            const { useJournalService } = await import('./api/services/journal')

            const artistService = useArtistService()
            const venueService = useVenueService()
            const livesetService = useLiveSetService()
            const journalService = useJournalService()



            try {
                const [artists, venues, livesets, journalPosts] = await Promise.all([
                    artistService.getArtists(),
                    venueService.getVenues(),
                    livesetService.getLiveSets(),
                    journalService.getPosts().catch(() => [])
                ])

                // Prepariamo tutte le routes
                const artistRoutes = artists.map(artist => `/artists/${artist.identifier}`)
                const venueRoutes = venues.map(venue => `/venues/${venue.identifier}`)
                const livesetRoutes = livesets.map(liveset => `/livesets/${liveset.identifier}`)
                const journalRoutes = journalPosts.map(post => `/journal/${post.identifier}`)


                // Aggiungi le route degli artisti a quelle da pre-renderizzare
                // @ts-ignore
                nitroConfig.prerender.routes = nitroConfig.prerender.routes || []
                // @ts-ignore
                nitroConfig.prerender.routes.push(
                    ...artistRoutes,
                    ...venueRoutes,
                    ...livesetRoutes,
                    ...journalRoutes
                )
            } catch (error) {
                console.error('Errore durante la generazione delle route degli artisti:', error)
            }
        },
    },


    runtimeConfig: {
        // Variabili private (solo lato server)
        privatePassword: process.env.NUXT_PRIVATE_PASSWORD,
        // Variabili pubbliche (accessibili anche lato client)
        public: {
            privatePassword: process.env.NUXT_PRIVATE_PASSWORD,
            linkInstagram: process.env.NUXT_PUBLIC_INSTAGRAM_URL,
            linkFacebook: process.env.NUXT_PUBLIC_FACEBOOK_URL,
            linkVimeo: process.env.NUXT_PUBLIC_VIMEO_URL,
            linkYoutube: process.env.NUXT_PUBLIC_YOUTUBE_URL || 'https://www.youtube.com/@wedding-deejay',
            linkTikTok: process.env.NUXT_PUBLIC_TIKTOK_URL,
            phone_1: process.env.NUXT_PUBLIC_PHONE_1,
            whatsApp_1: process.env.NUXT_PUBLIC_WHATSAPP_URL_1,
            mail: process.env.NUXT_PUBLIC_MAIL,
            linkWebSite: process.env.NUXT_PUBLIC_SITE_URL,
            linkPlayStore: process.env.NUXT_PUBLIC_PLAYSTORE_URL,
            linkAppStore: process.env.NUXT_PUBLIC_APPSTORE_URL,
            contactMailSender: process.env.NUXT_PUBLIC_CONTACT_MAIL_SENDER,
            contactMailReceiver: process.env.NUXT_PUBLIC_CONTACT_MAIL_RECEIVER,
            vatID: process.env.NUXT_PUBLIC_VAT_ID,
            // reCAPTCHA v3 is on by default (public key shared by the Locali d'Autore sites;
            // add this site's domain in the reCAPTCHA console). Only an explicit empty value turns it off.
            recaptchaSiteKey: process.env.NUXT_PUBLIC_RECAPTCHA_SITE_KEY ?? '6LdZ8dotAAAAAH9SySf-9DAoYPWUrs95Kt8ZdI2R',
            // PHPMailer script that delivers the form messages.
            formEndpoint: process.env.NUXT_PUBLIC_FORM_ENDPOINT ?? 'https://php.localidautore.it/phpmailer/',
            // Data controller shown in the Privacy Policy.
            legal: {
                company: process.env.NUXT_PUBLIC_LEGAL_COMPANY || 'Wedding Deejay Amalfi Coast',
                address: process.env.NUXT_PUBLIC_LEGAL_ADDRESS || '',
                email: process.env.NUXT_PUBLIC_LEGAL_EMAIL || process.env.NUXT_PUBLIC_MAIL || '',
                domain: (process.env.NUXT_PUBLIC_SITE_URL || 'https://www.weddingdeejay.it').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
                vat: process.env.NUXT_PUBLIC_VAT_ID || '',
            },
        }
    }

})