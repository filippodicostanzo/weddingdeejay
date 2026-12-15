// utils/journal.ts
import type { JournalPost } from '~/api/types/journal'

/** "14 December 2026". Fixed time zone so server and browser render the same day. */
export const formatJournalDate = (iso?: string | null): string => {
    if (!iso) return ''
    return new Date(iso).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Europe/Rome'
    })
}

export const journalYear = (iso?: string | null): number | null => {
    if (!iso) return null
    return Number(new Date(iso).toLocaleDateString('en-GB', { year: 'numeric', timeZone: 'Europe/Rome' }))
}

export interface JournalFilters {
    category?: string | null
    tag?: string | null
    year?: string | null
    q?: string | null
}

export const filterJournalPosts = (posts: JournalPost[], f: JournalFilters): JournalPost[] => {
    const q = (f.q || '').trim().toLowerCase()
    return posts.filter((p) => {
        if (f.category && p.category?.identifier !== f.category) return false
        if (f.tag && !p.tags.some(t => t.identifier === f.tag)) return false
        if (f.year && String(journalYear(p.published_at)) !== f.year) return false
        if (q && !`${p.title} ${p.excerpt || ''}`.toLowerCase().includes(q)) return false
        return true
    })
}
