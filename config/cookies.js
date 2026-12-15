// Options for @dargmuesli/nuxt-cookie-control: banner, brand colours and the cookie
// categories. Optional ids ("analytics", "recaptcha") are read by the site:
//   analytics -> plugins/analytics.client.ts starts Google Analytics
//   recaptcha -> composables/useRecaptcha.ts loads Google reCAPTCHA v3
const gaId = (process.env.NUXT_GOOGLE_ANALYTICS_ID || '').replace(/^G-/, '')

export default {
    cookieControl: {
        barPosition: 'bottom-full',
        locales: ['en', 'it'],
        isControlButtonEnabled: true,
        isAcceptNecessaryButtonEnabled: true,
        declineAllAcceptsNecessary: true,

        colors: {
            barBackground: '#0f0d14',
            barTextColor: '#ffffff',
            barButtonBackground: '#ffffff',
            barButtonColor: '#0f0d14',
            barButtonHoverBackground: '#dc2751',
            barButtonHoverColor: '#ffffff',
            modalBackground: '#ffffff',
            modalTextColor: '#0f0d14',
            modalButtonBackground: '#0f0d14',
            modalButtonColor: '#ffffff',
            modalButtonHoverBackground: '#dc2751',
            modalButtonHoverColor: '#ffffff',
            modalOverlay: '#0f0d14',
            modalOverlayOpacity: 0.7,
            modalUnsavedColor: '#dc2751',
            checkboxActiveBackground: '#dc2751',
            checkboxInactiveBackground: '#0f0d14',
            checkboxActiveCircleBackground: '#ffffff',
            checkboxInactiveCircleBackground: '#ffffff',
            checkboxDisabledBackground: '#9ca3af',
            checkboxDisabledCircleBackground: '#ffffff',
            controlButtonBackground: '#dc2751',
            controlButtonHoverBackground: '#b31e41',
            controlButtonIconColor: '#ffffff',
            controlButtonIconHoverColor: '#ffffff',
            focusRingColor: '#dc2751',
        },

        localeTexts: {
            en: {
                bannerTitle: 'Cookies',
                bannerDescription:
                    'We use essential cookies to run the site and, only if you accept, Google Analytics to measure visits and Google reCAPTCHA to protect our forms from spam.',
            },
            it: {
                bannerTitle: 'Cookie',
                bannerDescription:
                    'Usiamo cookie essenziali per far funzionare il sito e, solo se accetti, Google Analytics per misurare le visite e Google reCAPTCHA per proteggere i moduli dallo spam.',
            },
        },

        cookies: {
            necessary: [
                {
                    id: 'essential',
                    name: { en: 'Essential cookies', it: 'Cookie essenziali' },
                    description: {
                        en: 'They remember your cookie choice.',
                        it: 'Ricordano la tua scelta sui cookie.',
                    },
                    targetCookieIds: ['ncc_c', 'ncc_e'],
                },
            ],
            optional: [
                {
                    id: 'analytics',
                    name: { en: 'Analytics', it: 'Statistiche' },
                    description: {
                        en: 'Google Analytics: anonymous statistics about how the site is used.',
                        it: 'Google Analytics: statistiche anonime su come viene usato il sito.',
                    },
                    links: { 'https://policies.google.com/privacy': 'Google Privacy Policy' },
                    targetCookieIds: ['_ga', ...(gaId ? [`_ga_${gaId}`] : [])],
                },
                {
                    id: 'recaptcha',
                    name: { en: 'Google reCAPTCHA', it: 'Google reCAPTCHA' },
                    description: {
                        en: 'Protects our forms from spam. Needed to send a message. Google may set its own cookies.',
                        it: 'Protegge i moduli dallo spam. Necessario per inviare un messaggio. Google può impostare cookie propri.',
                    },
                    links: { 'https://policies.google.com/privacy': 'Google Privacy Policy' },
                    targetCookieIds: ['_GRECAPTCHA'],
                },
            ],
        },
    },
}
