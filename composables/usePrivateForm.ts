// composables/usePrivateForm.ts — state and presets of the private "music requests" form.
import { reactive } from 'vue'
import type { SongItem } from '~/components/private/PrivateSongPicker.vue'

export const privateMoments: { key: string; label: string; hint: string; icon: string }[] = [
    { key: 'entrance', label: 'Entrance', hint: 'The moment you walk in together', icon: 'fa-solid fa-door-open' },
    { key: 'cake', label: 'Cake cutting', hint: 'Sweet moment, sweet song', icon: 'fa-solid fa-cake-candles' },
    { key: 'first-dance', label: 'First dance', hint: 'Your song, your spotlight', icon: 'fa-solid fa-heart' },
    { key: 'bride-parent', label: 'Bride with parent', hint: 'A dance with mum or dad', icon: 'fa-solid fa-person-dress' },
    { key: 'groom-parent', label: 'Groom with parent', hint: 'A dance with mum or dad', icon: 'fa-solid fa-person' },
    { key: 'bouquet', label: 'Bouquet toss', hint: 'Everyone on the floor', icon: 'fa-solid fa-spa' },
    { key: 'last-dance', label: 'Last dance', hint: 'The closing track of the night', icon: 'fa-solid fa-moon' },
]

/** Ceremony moments: only offered up front when our services include the ceremony. */
export const ceremonyMoments: { key: string; label: string; hint: string; icon: string }[] = [
    { key: 'ceremony-groom', label: 'Ceremony: groom\'s entrance', hint: 'The groom walks to the altar', icon: 'fa-solid fa-person' },
    { key: 'ceremony-bride', label: 'Ceremony: bride\'s entrance', hint: 'The walk down the aisle', icon: 'fa-solid fa-person-dress' },
    { key: 'ceremony-rings', label: 'Ceremony: exchange of rings', hint: 'The moment you say yes', icon: 'fa-solid fa-ring' },
    { key: 'ceremony-exit', label: 'Ceremony: exit', hint: 'You leave as husband and wife', icon: 'fa-solid fa-champagne-glasses' },
]

/** Where an entrance can happen, and the parts of the day (our services) each one needs. */
export const entranceWheres = ['Aperitif', 'Dinner', 'Dancefloor']
const wherePhases: Record<string, string[]> = {
    Aperitif: ['Aperitif'],
    Dinner: ['Dinner'],
    Dancefloor: ['After Dinner', 'Party'],
}

export interface PlaylistItem {
    id: string
    description: string
    url: string
}

export interface PrivateFormState {
    bride: string
    groom: string
    email: string
    country: string
    date: string
    location: string
    guests: number | null
    moments: SongItem[]
    playlists: PlaylistItem[]
    dontPlay: string
    message: string
    /** Parts of the day our services cover (Ceremony, Aperitif, Dinner, After Dinner, Party). Null: not known. */
    services: string[] | null
}

let uid = 0
export const nextId = () => `p${++uid}`

export const newMoment = (label: string, id = nextId(), extra: Partial<SongItem> = {}): SongItem => ({
    id, label, song: '', artist: '', title: '', artwork: '', preview: '', start: '', end: '', ...extra,
})

/** A parent dance: who dances, and with whom (mother, father or any other relative). */
export const newParentDance = (dancer = 'Bride', id = nextId()): SongItem =>
    newMoment('Parent dance', id, { parent: true, dancer, withWho: '' })

/** "0:45 → 3:10" for the optional play range of a song ('' when none). */
export const playRange = (m: SongItem) => {
    const a = m.start?.trim()
    const b = m.end?.trim()
    if (a && b) return `${a} → ${b}`
    if (a) return `from ${a}`
    if (b) return `until ${b}`
    return ''
}

/** The name shown everywhere (setlist, review, email): "Bride with Mother", "Dinner entrance". */
export const momentTitle = (m: SongItem) => {
    if (m.parent) return `${m.dancer || 'Bride'} with ${m.withWho?.trim() || 'parent'}`
    if (m.entrance && m.where?.trim()) return `${m.where.trim()} entrance`
    return m.label
}

/** A new entrance: the visitor says where it happens (several are allowed). */
export const newEntrance = (): SongItem => newMoment('Entrance', nextId(), { entrance: true, where: '' })

/** Parts of the day a moment belongs to; empty when it does not depend on any service. */
export const momentPhases = (m: SongItem): string[] => {
    if (m.id.startsWith('ceremony-')) return ['Ceremony']
    if (m.entrance && m.where) return wherePhases[m.where] ?? []
    return []
}

/** True when one of our services covers the moment (or when we do not know the services). */
export const phasesCovered = (phases: string[], services: string[] | null) =>
    !phases.length || !services || !services.length || phases.some((p) => services.includes(p))
export const isCovered = (form: { services: string[] | null }, m: SongItem) => phasesCovered(momentPhases(m), form.services)

/** Entrance place chips: is this place inside our services? */
export const whereCovered = (form: { services: string[] | null }, where: string) => phasesCovered(wherePhases[where] ?? [], form.services)
export const newPlaylist = (): PlaylistItem => ({ id: nextId(), description: '', url: '' })

export const createPrivateForm = () =>
    reactive<PrivateFormState>({
        bride: '',
        groom: '',
        email: '',
        country: '',
        date: '',
        location: '',
        guests: null,
        services: null,
        moments: privateMoments.map((m) =>
            m.key === 'bride-parent' ? newParentDance('Bride', m.key)
            : m.key === 'groom-parent' ? newParentDance('Groom', m.key)
            : m.key === 'entrance' ? newMoment(m.label, m.key, { entrance: true, where: '' })
            : newMoment(m.label, m.key)
        ),
        playlists: [newPlaylist()],
        dontPlay: '',
        message: '',
    })

/** Which streaming service a playlist link belongs to (for the icon). */
export const playlistProvider = (url: string) => {
    const u = url.toLowerCase()
    if (u.includes('spotify')) return { name: 'Spotify', icon: ['fab', 'spotify'] }
    if (u.includes('apple.com') || u.includes('applemusic') || u.includes('music.apple')) return { name: 'Apple Music', icon: ['fab', 'apple'] }
    if (u.includes('youtu')) return { name: 'YouTube', icon: ['fab', 'youtube'] }
    if (u.includes('deezer')) return { name: 'Deezer', icon: ['fas', 'headphones'] }
    return { name: 'Playlist', icon: ['fas', 'music'] }
}
