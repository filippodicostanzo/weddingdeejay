// Read access to one optional cookie category (consent given in the cookie banner),
// plus a shortcut to reopen the preferences modal.
export function useOptionalCookie(id: string) {
    const { cookiesEnabledIds, isModalActive } = useCookieControl()

    const enabled = computed(() => (cookiesEnabledIds.value ?? []).includes(id))

    function openSettings() {
        isModalActive.value = true
    }

    return { enabled, openSettings }
}
