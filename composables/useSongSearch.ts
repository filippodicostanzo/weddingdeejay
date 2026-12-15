// composables/useSongSearch.ts — song suggestions from Apple's public iTunes Search API
// (no key needed, returns cover art and a 30s preview). Only the typed search text is sent.
import { ref } from 'vue'

export interface SongResult {
    id: number
    title: string
    artist: string
    artwork: string
    preview: string
}

// Apple allows roughly 20 searches a minute per IP address: answers are cached per search text so that
// retyping or deleting a letter never costs another request.
const cache = new Map<string, SongResult[]>()

export const useSongSearch = () => {
    const results = ref<SongResult[]>([])
    const loading = ref(false)
    // True when the suggestions service can't be reached (offline, blocked by an extension, rate limit).
    const failed = ref(false)
    let timer: ReturnType<typeof setTimeout> | null = null
    let controller: AbortController | null = null

    const search = (term: string) => {
        if (timer) clearTimeout(timer)
        const query = term.trim()
        failed.value = false
        if (query.length < 2) {
            results.value = []
            loading.value = false
            return
        }
        const cached = cache.get(query.toLowerCase())
        if (cached) {
            results.value = cached
            loading.value = false
            return
        }
        loading.value = true
        timer = setTimeout(async () => {
            controller?.abort()
            controller = new AbortController()
            try {
                const res = await fetch(
                    `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=song&limit=6`,
                    { signal: controller.signal }
                )
                if (!res.ok) throw new Error(`Song search failed (${res.status})`)
                const data = await res.json()
                results.value = (data.results ?? []).map((r: any) => ({
                    id: r.trackId,
                    title: r.trackName,
                    artist: r.artistName,
                    artwork: String(r.artworkUrl100 ?? '').replace('100x100', '300x300'),
                    preview: r.previewUrl ?? '',
                }))
                cache.set(query.toLowerCase(), results.value)
            } catch (e: any) {
                if (e?.name !== 'AbortError') {
                    results.value = []
                    failed.value = true
                }
            } finally {
                loading.value = false
            }
        }, 400)
    }

    const clear = () => {
        failed.value = false
        results.value = []
        loading.value = false
        if (timer) clearTimeout(timer)
        controller?.abort()
    }

    return { results, loading, failed, search, clear }
}
