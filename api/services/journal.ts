// api/services/journal.ts

import { appAxios as axios } from '../config/axios'
import type { JournalCategory, JournalPage, JournalPost, JournalPostDetail } from '../types'

/** The website is in English: only English articles are shown. */
const LOCALE = 'en'
const PER_PAGE = 50

export const useJournalService = () => {
    /** Every published article, newest first (follows the pagination of the API). */
    const getPosts = async (): Promise<JournalPost[]> => {
        try {
            const posts: JournalPost[] = []
            let page = 1
            let lastPage = 1
            do {
                const { data } = await axios.get<JournalPage>('/journal', {
                    params: { locale: LOCALE, per_page: PER_PAGE, page }
                })
                posts.push(...data.data)
                lastPage = data.meta.last_page
                page++
            } while (page <= lastPage)
            return posts
        } catch (error) {
            console.error('Errore nel recupero degli articoli del journal:', error)
            throw error
        }
    }

    /** Latest articles, for the home page. */
    const getLatestPosts = async (limit = 3): Promise<JournalPost[]> => {
        try {
            const { data } = await axios.get<JournalPage>('/journal', {
                params: { locale: LOCALE, per_page: limit }
            })
            return data.data
        } catch (error) {
            console.error('Errore nel recupero degli ultimi articoli del journal:', error)
            throw error
        }
    }

    /** Full article with related ones, or null when it does not exist (or is not published). */
    const getPostByIdentifier = async (identifier: string): Promise<JournalPostDetail | null> => {
        try {
            const { data } = await axios.get<JournalPostDetail>(`/journal/${encodeURIComponent(identifier)}`)
            return data
        } catch (error: any) {
            if (error?.response?.status === 404) return null
            console.error(`Errore nel recupero dell'articolo ${identifier}:`, error)
            throw error
        }
    }

    /** Counts one view (called from the visitor's browser: the site is static). Returns the new total. */
    const registerView = async (identifier: string): Promise<number | null> => {
        try {
            const { data } = await axios.post<{ views: number }>(`/journal/${encodeURIComponent(identifier)}/view`)
            return data.views
        } catch {
            return null
        }
    }

    const getCategories = async (): Promise<JournalCategory[]> => {
        try {
            const { data } = await axios.get<JournalCategory[]>('/journal-categories')
            return data
        } catch (error) {
            console.error('Errore nel recupero delle categorie del journal:', error)
            throw error
        }
    }

    return {
        getPosts,
        getLatestPosts,
        getPostByIdentifier,
        registerView,
        getCategories
    }
}
