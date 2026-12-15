// Wraps GSAP's SplitText for the "lines slide up from a mask" reveal used
// across the animated sections — splits real rendered lines (respects
// responsive wrapping) instead of hand-authoring <span> per line in markup.
//
// SplitText installs its own ResizeObserver and silently re-splits (creating
// fresh line elements) on the first layout pass and again on real resizes —
// so the hidden starting state has to be (re-)applied from `onSplit`, not
// just once right after construction, or it gets discarded under your feet.
export function useSplitReveal(elements: (Element | null | undefined)[] | Element | null | undefined) {
    const { $gsap, $SplitText } = useNuxtApp()

    const targets = (Array.isArray(elements) ? elements : [elements]).filter(Boolean) as Element[]
    let hasPlayed = false

    const splits = targets.map(
        (el) =>
            new $SplitText(el, {
                type: 'lines',
                linesClass: 'split-line-mask',
                onSplit: (self: { lines: Element[] }) => {
                    $gsap.set(self.lines, { yPercent: hasPlayed ? 0 : 135 })
                },
            })
    )

    const play = (vars: Record<string, unknown> = {}) => {
        hasPlayed = true
        const lines = splits.flatMap((s) => s.lines)
        return $gsap.to(lines, {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            ...vars,
        })
    }

    const revert = () => splits.forEach((s) => s.revert())

    return { splits, play, revert }
}
