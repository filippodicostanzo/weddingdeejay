import Lenis from 'lenis'
import { lenisOptions } from '~/config/animations'

// Smooth scroll, driven by GSAP's ticker so it stays perfectly in sync with
// ScrollTrigger-based animations (the officially recommended GSAP+Lenis wiring).
export default defineNuxtPlugin({
    name: 'lenis',
    dependsOn: ['gsap'],
    setup(nuxtApp) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (prefersReducedMotion) {
            return { provide: { lenis: null } }
        }

        const { $gsap, $ScrollTrigger } = nuxtApp as unknown as {
            $gsap: typeof import('gsap').gsap
            $ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
        }

        const lenis = new Lenis({ ...lenisOptions, autoRaf: false })

        lenis.on('scroll', $ScrollTrigger.update)
        $gsap.ticker.add((time: number) => {
            lenis.raf(time * 1000)
        })
        $gsap.ticker.lagSmoothing(0)

        // Lenis keeps its own scroll target, so it can drag the page back to the old
        // position after Nuxt's default scroll-to-top. Reset it on route changes.
        const router = useRouter()
        router.afterEach((to, from) => {
            if (to.path === from.path || to.hash) return
            lenis.scrollTo(0, { immediate: true, force: true })
        })

        // Positions of scroll-triggered elements shift after client-side navigation
        // (new page content, old page's height gone) — refresh once it's settled.
        nuxtApp.hook('page:finish', () => {
            requestAnimationFrame(() => $ScrollTrigger.refresh())
        })

        return {
            provide: { lenis },
        }
    },
})
