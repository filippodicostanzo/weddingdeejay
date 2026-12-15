import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

export default defineNuxtPlugin({
    name: 'gsap',
    setup() {
        gsap.registerPlugin(ScrollTrigger, SplitText)

        // Images/fonts finishing load after mount change layout heights, which can
        // leave earlier-computed ScrollTrigger start/end positions stale.
        const refresh = () => ScrollTrigger.refresh()
        window.addEventListener('load', refresh)
        document.fonts?.ready?.then(refresh)

        return {
            provide: {
                gsap,
                ScrollTrigger,
                SplitText,
            },
        }
    },
})
