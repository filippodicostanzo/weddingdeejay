// api/config/axios.ts
import axios, { type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'

type RetryableConfig = InternalAxiosRequestConfig & { __retryCount?: number }

const RATE_LIMIT_DELAYS = [1000, 2000, 4000, 8000]

function retryDelay(error: AxiosError, attempt: number) {
    const header = Number(error.response?.headers?.['retry-after'])
    if (Number.isFinite(header) && header > 0) return header * 1000
    return RATE_LIMIT_DELAYS[attempt - 1] ?? 8000
}

// One 429 is not fatal: wait and try the same request again.
async function retryOnRateLimit(error: AxiosError, client: AxiosInstance) {
    const config = error.config as RetryableConfig | undefined
    const attempt = (config?.__retryCount ?? 0) + 1
    if (!config || error.response?.status !== 429 || attempt > RATE_LIMIT_DELAYS.length) {
        console.error('Errore API:', error)
        return Promise.reject(error)
    }
    config.__retryCount = attempt
    await new Promise((resolve) => setTimeout(resolve, retryDelay(error, attempt)))
    return client(config)
}

const axiosInstance = axios.create({
    baseURL: 'https://php.localidautore.it/weddingdeejay',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
})

// Interceptor per gestire le risposte
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => retryOnRateLimit(error, axiosInstance)
)

// Nuovo backend (CRM): artisti e playlist
export const appAxios = axios.create({
    baseURL: 'https://app.weddingdeejay.it/api',
    timeout: 10000,
    headers: {
        'Accept': 'application/json'
    }
})

appAxios.interceptors.response.use(
    (response) => response,
    (error) => retryOnRateLimit(error, appAxios)
)

export default axiosInstance