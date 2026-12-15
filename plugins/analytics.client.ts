// Google Analytics starts only after the visitor accepts the "analytics" cookie category.
export default defineNuxtPlugin({
    name: 'analytics-consent',
    setup() {
        const { cookiesEnabledIds } = useCookieControl()
        const { initialize } = useGtag()

        let started = false
        watch(
            () => cookiesEnabledIds.value,
            (ids) => {
                if (!started && (ids ?? []).includes('analytics')) {
                    started = true
                    initialize()
                }
            },
            { immediate: true }
        )
    },
})
