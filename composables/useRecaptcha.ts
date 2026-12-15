type Grecaptcha = {
    ready: (cb: () => void) => void
    execute: (siteKey: string, options: { action: string }) => Promise<string>
}

let loader: Promise<void> | null = null

export class RecaptchaConsentError extends Error {
    constructor() {
        super('reCAPTCHA cookies not accepted')
        this.name = 'RecaptchaConsentError'
    }
}

/**
 * Google reCAPTCHA v3 (invisible). Google's script is loaded only on the first form submit
 * and only if the visitor accepted the "recaptcha" cookie category; otherwise `getToken`
 * throws a RecaptchaConsentError so the form can ask for consent.
 * An empty `NUXT_PUBLIC_RECAPTCHA_SITE_KEY` switches it off (local testing only).
 */
export const useRecaptcha = () => {
    const siteKey = useRuntimeConfig().public.recaptchaSiteKey as string
    const { enabled: consented, openSettings } = useOptionalCookie('recaptcha')

    const configured = !!siteKey

    const load = () => {
        if (!loader) {
            loader = new Promise<void>((resolve, reject) => {
                const script = document.createElement('script')
                script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`
                script.async = true
                script.onload = () => resolve()
                script.onerror = () => {
                    loader = null
                    reject(new Error('reCAPTCHA failed to load'))
                }
                document.head.appendChild(script)
            })
        }
        return loader
    }

    const getToken = async (action: string): Promise<string> => {
        if (!configured) return ''
        if (!consented.value) throw new RecaptchaConsentError()
        await load()
        const grecaptcha = (window as unknown as { grecaptcha: Grecaptcha }).grecaptcha
        await new Promise<void>((resolve) => grecaptcha.ready(resolve))
        return grecaptcha.execute(siteKey, { action })
    }

    return { configured, consented, openSettings, getToken }
}
