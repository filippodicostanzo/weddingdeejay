// utils/artist.ts
import type { Artist } from '~/api/types/artist'

/** Label shown under the name: the musician subcategory when present, otherwise the type. */
export const artistLabel = (artist: Pick<Artist, 'type' | 'category'>): string =>
    artist.category || artist.type

/** Stable lowercase key used to group/filter artists, e.g. "deejay", "saxophonist". */
export const artistKey = (artist: Pick<Artist, 'type' | 'category'>): string =>
    artistLabel(artist).toLowerCase()

const NAMED_ENTITIES: Record<string, string> = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
    ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', laquo: '«', raquo: '»',
    ndash: '–', mdash: '—', hellip: '…', agrave: 'à', egrave: 'è', eacute: 'é',
    igrave: 'ì', ograve: 'ò', ugrave: 'ù', Egrave: 'È', Eacute: 'É', copy: '©',
}

/** Turns CRM rich text into plain text: drops tags, decodes entities (e.g. &ldquo;), collapses spaces. */
export const htmlToText = (html?: string | null): string => {
    if (!html) return ''
    return html
        .replace(/<[^>]*>/g, ' ')
        .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
            if (code[0] === '#') {
                const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)
                return Number.isFinite(n) ? String.fromCodePoint(n) : match
            }
            return NAMED_ENTITIES[code] ?? match
        })
        .replace(/\s+/g, ' ')
        .replace(/\s+([,.;:!?])/g, '$1')
        .trim()
}
