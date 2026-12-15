// Shared GSAP/Lenis tuning values, kept separate so the animation feel can be
// adjusted from one place once real scroll animations get built on top of this.

export const lenisOptions = {
    duration: 1.2,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1,
}

export const ease = {
    default: 'power3.out',
    smooth: 'power2.inOut',
    bounce: 'back.out(1.7)',
}

export const duration = {
    fast: 0.4,
    base: 0.8,
    slow: 1.2,
}
