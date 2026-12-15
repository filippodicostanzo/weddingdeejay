<!-- components/CustomCursor.vue -->
<!-- Desktop-only replacement cursor: a small dot plus a larger ring that trails
     it slightly. mix-blend-mode keeps it visible over both light and dark
     sections without tracking background colour. -->
<template>
  <div v-if="isEnabled" aria-hidden="true">
    <div ref="ringEl" class="cursor-ring pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-white opacity-0 mix-blend-difference transition-opacity duration-200"></div>
    <div ref="dotEl" class="cursor-dot pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-200"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isEnabled = ref(false)
const dotEl = ref(null)
const ringEl = ref(null)

let moveDotX, moveDotY, moveRingX, moveRingY

let hasMoved = false

const onMove = (e) => {
  if (!hasMoved) {
    hasMoved = true
    show()
  }
  moveDotX(e.clientX)
  moveDotY(e.clientY)
  moveRingX(e.clientX)
  moveRingY(e.clientY)
}

const show = () => {
  dotEl.value.style.opacity = 1
  ringEl.value.style.opacity = 1
}
const hide = () => {
  dotEl.value.style.opacity = 0
  ringEl.value.style.opacity = 0
}

let scaleRing

const onOver = (e) => {
  if (e.target.closest?.('a, button, [role="button"], input, textarea, select, .cursor-hover')) {
    scaleRing?.(1.6)
  }
}
const onOut = (e) => {
  if (e.target.closest?.('a, button, [role="button"], input, textarea, select, .cursor-hover')) {
    scaleRing?.(1)
  }
}

onMounted(() => {
  const isDesktop = window.matchMedia('(pointer: fine)').matches
  if (!isDesktop) return
  isEnabled.value = true

  requestAnimationFrame(() => {
    const { $gsap } = useNuxtApp()
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fastVars = { duration: prefersReducedMotion ? 0 : 0.1, ease: 'power3' }
    const slowVars = { duration: prefersReducedMotion ? 0 : 0.35, ease: 'power3' }

    // Centre each dot/ring on the cursor point via xPercent/yPercent so it
    // composes cleanly with the x/y quickTo tweens below (both end up in the
    // same transform — a plain CSS translate class would just get clobbered).
    $gsap.set([dotEl.value, ringEl.value], { xPercent: -50, yPercent: -50 })

    moveDotX = $gsap.quickTo(dotEl.value, 'x', fastVars)
    moveDotY = $gsap.quickTo(dotEl.value, 'y', fastVars)
    moveRingX = $gsap.quickTo(ringEl.value, 'x', slowVars)
    moveRingY = $gsap.quickTo(ringEl.value, 'y', slowVars)
    scaleRing = $gsap.quickTo(ringEl.value, 'scale', { duration: 0.25, ease: 'power3' })

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', hide)
    document.documentElement.addEventListener('mouseenter', show)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', onMove)
  document.documentElement.removeEventListener('mouseleave', hide)
  document.documentElement.removeEventListener('mouseenter', show)
  document.removeEventListener('mouseover', onOver)
  document.removeEventListener('mouseout', onOut)
})
</script>
