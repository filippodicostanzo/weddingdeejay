// api/types/venue.ts
// Venue dal CRM (https://app.weddingdeejay.it/api/venues)
export interface VenueGalleryImage {
    id: number;
    url: string;
}

export interface Venue {
    id: number;
    /** Stable slug used in URLs, e.g. "anantaraconvento". */
    identifier: string;
    name: string;
    /** Absolute URL of the logo. */
    logo: string | null;
    /** Absolute URL of the cover image. */
    cover: string | null;
    /** Instagram highlights URL (kept for compatibility). */
    url: string | null;
    instagram_highlights_url: string | null;
    youtube_url: string | null;
    city: string;
    /** Province code, e.g. "SA". */
    province: string | null;
    latitude: number | null;
    longitude: number | null;
    /** Short HTML summary. */
    resume: string;
    /** Full HTML description. */
    description: string;
    /** Display order, lowest first (list already sorted). */
    order: number;
    gallery: VenueGalleryImage[];
}
