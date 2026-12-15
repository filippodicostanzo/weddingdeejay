// composables/useQuoteForm.ts
// Config and state of the multi-step quote request (pages/quote.vue + components/quote/*).
import { reactive } from 'vue'
import type { Artist } from '~/api/types'

export interface QuoteOption {
    key: string
    label: string
    hint: string
    icon: string
    /** Artist category (identifier) this choice unlocks in the artists step. */
    category?: string
}

/** The wedding day itself: the main thing couples ask for. */
export const quoteMoments: QuoteOption[] = [
    { key: 'ceremony', label: 'Ceremony', hint: 'Entrance, vows and recessional, with live music and a clear microphone.', icon: 'fa-solid fa-ring' },
    { key: 'aperitivo', label: 'Aperitivo', hint: 'A lounge set, often layered with live sax or violin, while guests mingle.', icon: 'fa-solid fa-martini-glass-citrus' },
    { key: 'dinner', label: 'Dinner', hint: 'Background music that never fights conversation, plus mics for speeches.', icon: 'fa-solid fa-utensils' },
    { key: 'party', label: 'Party', hint: 'The full dance floor: DJ, live instruments, lighting and an MC.', icon: 'fa-solid fa-champagne-glasses' },
]

/** Optional extras around the wedding day. */
export const quoteAddons: QuoteOption[] = [
    { key: 'before', label: 'The day before', hint: 'A welcome party, beach bonfire or dinner with out-of-town guests.', icon: 'fa-solid fa-moon' },
    { key: 'after', label: 'The day after', hint: 'A poolside brunch, a lounge set or a farewell gathering.', icon: 'fa-solid fa-sun' },
]

export const quoteSound: QuoteOption[] = [
    { key: 'dj', label: 'DJ', hint: 'Every genre, every era', icon: 'fa-solid fa-compact-disc', category: 'deejay' },
    { key: 'sax', label: 'Saxophone', hint: 'Live over the DJ set', icon: 'fa-solid fa-music', category: 'saxophonist' },
    { key: 'violin', label: 'Violin', hint: 'Classic or electric', icon: 'fa-solid fa-wand-magic-sparkles' },
    { key: 'cello', label: 'Cello & strings', hint: 'Ceremony elegance', icon: 'fa-solid fa-guitar' },
    { key: 'percussion', label: 'Percussion', hint: 'Rhythm that lifts the floor', icon: 'fa-solid fa-drum', category: 'percussionist' },
    { key: 'vocals', label: 'Vocals', hint: 'A live voice on top', icon: 'fa-solid fa-microphone-lines', category: 'vocalist' },
    { key: 'performer', label: 'Performers', hint: 'Opera, circus and show acts', icon: 'fa-solid fa-masks-theater', category: 'performer' },
    { key: 'lighting', label: 'Lighting design', hint: 'Transforms the room', icon: 'fa-solid fa-lightbulb' },
    { key: 'mc', label: 'MC & announcements', hint: 'Perfect timing all night', icon: 'fa-solid fa-microphone' },
]

export const quoteBudgets = [
    { key: '', label: 'Not sure yet' },
    { key: 'under-1000', label: 'Under €1,000' },
    { key: '1000-2500', label: '€1,000 – €2,500' },
    { key: '2500-5000', label: '€2,500 – €5,000' },
    { key: '5000-10000', label: '€5,000 – €10,000' },
    { key: 'over-10000', label: 'Over €10,000' },
]

export interface QuoteFormState {
    moments: string[]
    addons: string[]
    sound: string[]
    artists: Artist[]
    date: string
    venue: string
    city: string
    guests: number | null
    budget: string
    firstName: string
    lastName: string
    email: string
    country: string
    message: string
    consent: boolean
}

export const createQuoteForm = () =>
    reactive<QuoteFormState>({
        moments: [],
        addons: [],
        sound: [],
        artists: [],
        date: '',
        venue: '',
        city: '',
        guests: null,
        budget: '',
        firstName: '',
        lastName: '',
        email: '',
        country: '',
        message: '',
        consent: false,
    })

export const toggleIn = (list: string[], key: string) => {
    const i = list.indexOf(key)
    if (i === -1) list.push(key)
    else list.splice(i, 1)
}

export const prettyQuoteDate = (date: string) =>
    date ? new Date(date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

export const quoteLabels = (list: QuoteOption[], keys: string[]) =>
    list.filter((o) => keys.includes(o.key)).map((o) => o.label)

/** The mail endpoint is not UTF-8 safe, so every non-ASCII character is sent as an HTML entity (€ → &#8364;). */
export const toHtmlEntities = (value: string) =>
    Array.from(value)
        .map((ch) => (ch.codePointAt(0)! > 127 ? `&#${ch.codePointAt(0)};` : ch))
        .join('')

/** One line per artist type the visitor asked for: the artists they picked, or "No preference". */
export const quoteArtistLines = (form: QuoteFormState) =>
    quoteSound
        .filter((o) => o.category && form.sound.includes(o.key))
        .map((o) => {
            const picked = form.artists.filter((a) => artistKey(a) === o.category).map((a) => a.stage_name)
            return { label: o.label, value: picked.length ? picked.join(', ') : 'No preference' }
        })
