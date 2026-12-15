// api/types/artist.ts
export type ArtistType = 'Deejay' | 'Musician' | 'Performer' | 'Service' | 'Vocalist'

export interface ArtistCarouselImage {
    id: number;
    url: string;
}

export interface ArtistContacts {
    phone: string | null;
    email: string | null;
    website: string | null;
}

export interface ArtistSocial {
    facebook: string | null;
    instagram: string | null;
    youtube: string | null;
    /** YouTube playlist link (watch?v=...&list=... or /playlist?list=...). */
    youtube_playlist: string | null;
    instagram_account_id: string | null;
}

export interface Artist {
    id: number;
    /** Stable slug used in URLs, e.g. "andyflorio". */
    identifier: string;
    /** Full public name. */
    name: string;
    /** Always filled (falls back to `name`): use it as the title. */
    stage_name: string;
    type: ArtistType;
    /** Musician subcategory, e.g. "Saxophonist". */
    category: string | null;
    cover: string | null;
    carousel: ArtistCarouselImage[];
    /** Short HTML description for cards and listings. */
    resume: string | null;
    /** Full HTML biography. */
    biography: string;
    contacts: ArtistContacts;
    social: ArtistSocial;
    order: number;
}
