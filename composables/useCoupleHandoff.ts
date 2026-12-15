// composables/useCoupleHandoff.ts
// A couple that signed in to the portal (app.weddingdeejay.it) lands on /song-requests#t=<token>.
// The token prefills the form (date, location, email, names) and lets the website save the
// requests in the app, linked to the right wedding. No password is typed on the website.
import { appAxios } from '~/api/config/axios'
import { ceremonyMoments, entranceWheres, newMoment, momentPhases, whereCovered } from '~/composables/usePrivateForm'
import type { PrivateFormState } from '~/composables/usePrivateForm'

const TOKEN_KEY = 'sr_handoff_token'
const EVENT_KEY = 'sr_handoff_event'

export interface HandoffEvent {
    bride: string
    groom: string
    email: string
    date: string
    location: string
    language?: string
    services?: string[]
}

export const useCoupleHandoff = () => {
    const read = (key: string): string | null => {
        try { return sessionStorage.getItem(key) } catch { return null }
    }
    const write = (key: string, value: string) => {
        try { sessionStorage.setItem(key, value) } catch { /* private mode */ }
    }

    /**
     * Takes the token from the URL fragment (#t=...). The fragment comes from the router
     * first and from the browser address as a fallback. Returns null when there is none.
     * Removing it from the address bar is left to the caller (see clearUrlToken).
     */
    const consumeUrlToken = (routeHash = ''): string | null => {
        if (process.server) return null
        const hash = routeHash || window.location.hash || ''
        const match = hash.match(/[#&]t=([^&]+)/)
        if (!match) return null
        let token = match[1]
        try { token = decodeURIComponent(token) } catch { /* keep it as it is */ }
        write(TOKEN_KEY, token)
        return token
    }

    const getToken = () => (process.server ? null : read(TOKEN_KEY))

    /** Asks the app for the couple's data. Throws when the link is invalid or expired. */
    const fetchEvent = async (token: string): Promise<HandoffEvent> => {
        const { data } = await appAxios.get('/song-requests/handoff', { params: { t: token } })
        write(EVENT_KEY, JSON.stringify(data.event))
        return data.event as HandoffEvent
    }

    const getEvent = (): HandoffEvent | null => {
        const raw = process.server ? null : read(EVENT_KEY)
        if (!raw) return null
        try { return JSON.parse(raw) } catch { return null }
    }

    /** Fills the empty fields of the form with what the portal already knows. */
    const prefill = (form: PrivateFormState) => {
        const event = getEvent()
        if (!event) return false
        if (!form.bride) form.bride = event.bride || ''
        if (!form.groom) form.groom = event.groom || ''
        if (!form.email) form.email = event.email || ''
        if (!form.date) form.date = event.date || ''
        if (!form.location) form.location = event.location || ''

        // The parts of the day we cover. With the ceremony included, its moments are listed first.
        form.services = Array.isArray(event.services) ? event.services : null
        if (form.services?.includes('Ceremony') && !form.moments.some((m) => m.id.startsWith('ceremony-'))) {
            form.moments.unshift(...ceremonyMoments.map((c) => newMoment(c.label, c.key)))
        }
        // One place only is covered (e.g. just the after dinner): the entrance is already there
        const places = form.services?.length ? entranceWheres.filter((w) => whereCovered(form, w)) : []
        if (places.length === 1) {
            form.moments.forEach((m) => { if (m.entrance && !m.where) m.where = places[0] })
        }
        return true
    }

    /** Saves the requests in the app, "to approve" for our team. Resolves false when there is no token. */
    const save = async (form: PrivateFormState): Promise<boolean> => {
        const token = getToken()
        if (!token) return false
        await appAxios.post('/song-requests', {
            t: token,
            bride: form.bride,
            groom: form.groom,
            email: form.email,
            country: form.country,
            date: form.date || null,
            location: form.location,
            guests: form.guests,
            moments: form.moments.map((m) => ({ ...m, phases: momentPhases(m) })),
            playlists: form.playlists.map(({ description, url }) => ({ description, url })),
            dont_play: form.dontPlay,
            message: form.message,
        })
        return true
    }

    return { consumeUrlToken, getToken, fetchEvent, getEvent, prefill, save }
}
