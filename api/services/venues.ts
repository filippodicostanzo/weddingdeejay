// api/services/venues.ts

import { appAxios as axios } from '../config/axios'
import type { Venue } from '../types'

// `nuxt generate` renders every venue page on its own, and each one needs the full list.
// Reuse the first successful response for the rest of the prerender, otherwise the API returns 429.
let venuesRequest: Promise<Venue[]> | null = null

async function fetchVenues(): Promise<Venue[]> {
    const { data } = await axios.get<Venue[]>('/venues')
    return data
}

export const useVenueService = () => {
    const getVenues = async (): Promise<Venue[]> => {
        try {
            if (import.meta.prerender) {
                venuesRequest ??= fetchVenues().catch((error) => {
                    venuesRequest = null
                    throw error
                })
                return await venuesRequest
            }
            return await fetchVenues()
        } catch (error) {
            console.error('Errore nel recupero delle venue:', error)
            throw error
        }
    }

    const getVenueByIdentifier = async (identifier: string): Promise<Venue | undefined> => {
        try {
            const venues = await getVenues()
            return venues.find(venue => venue.identifier === identifier)
        } catch (error) {
            console.error(`Errore nel recupero della venue ${identifier}:`, error)
            throw error
        }
    }

    const getSortedVenues = async (): Promise<Venue[]> => {
        try {
            const venues = await getVenues()
            return [...venues].sort((a, b) => a.order - b.order)
        } catch (error) {
            console.error('Errore nel recupero e ordinamento delle venue:', error)
            throw error
        }
    }

    return {
        getVenues,
        getVenueByIdentifier,
        getSortedVenues
    }
}
