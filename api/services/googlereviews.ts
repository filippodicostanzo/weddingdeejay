// api/services/googlereviews.ts
import axios from 'axios'
import type { GoogleReview } from '../types'

// Endpoint con cache che si aggiorna più velocemente (Locali d'Autore)
const GOOGLE_REVIEWS_URL = 'https://php.localidautore.it/googlereviews/index.php'
const BUSINESS_ID = '0x9654b31935afac1:0xbc878fc673fd7b14'

export const useGoogleReviewsService = () => {
  const getReviews = async (): Promise<GoogleReview[]> => {
    try {
      const { data } = await axios.get(GOOGLE_REVIEWS_URL, {
        params: { endpoint: 'reviews', business_id: BUSINESS_ID, limit: 100, sort_by: 'newest' },
        timeout: 15000
      })
      if (data?.status !== 'OK') {
        throw new Error(`Google reviews API status: ${data?.status}`)
      }
      // Ordine dal più recente (garantito anche se il server ignora sort_by)
      const reviews: GoogleReview[] = data.data?.reviews ?? []
      return [...reviews].sort((a, b) => b.review_timestamp - a.review_timestamp)
    } catch (error) {
      console.error('❌ Error fetching Google reviews:', error)
      throw error
    }
  }

  return {
    getReviews
  }
}
