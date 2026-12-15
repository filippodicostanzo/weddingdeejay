// iOS Safari sometimes decides a tap "changed the page" (a hover-triggered style change, a running
// CSS transition, ...) and then never dispatches the `click`, so buttons and links look dead until
// they are tapped a second time. If a plain tap on something clickable produces no click within a
// moment, we dispatch it ourselves. Taps that did produce a click are left alone.
const CLICKABLE = 'a[href], button, [role="button"], summary, label, input, select, textarea'

export default defineNuxtPlugin(() => {
    if (!window.matchMedia('(hover: none)').matches) return

    let startX = 0
    let startY = 0
    let moved = false
    let lastClick = 0

    document.addEventListener('click', () => { lastClick = performance.now() }, true)

    document.addEventListener('touchstart', (event) => {
        const touch = event.touches[0]
        if (!touch) return
        startX = touch.clientX
        startY = touch.clientY
        moved = event.touches.length > 1
    }, { passive: true, capture: true })

    document.addEventListener('touchmove', (event) => {
        const touch = event.touches[0]
        if (touch && Math.hypot(touch.clientX - startX, touch.clientY - startY) > 10) moved = true
    }, { passive: true, capture: true })

    document.addEventListener('touchend', (event) => {
        if (moved || event.defaultPrevented) return
        const target = (event.target as Element | null)?.closest?.(CLICKABLE) as HTMLElement | null
        if (!target || (target as HTMLButtonElement).disabled) return

        const tappedAt = performance.now()
        window.setTimeout(() => {
            if (lastClick >= tappedAt) return // the browser did its job
            if (!target.isConnected) return
            const isField = /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)
            const isToggle = target.tagName === 'INPUT' && /^(checkbox|radio|submit|button|reset)$/.test((target as HTMLInputElement).type)
            if (isField && !isToggle) target.focus()
            else target.click()
        }, 400)
    }, { passive: true, capture: true })
})
