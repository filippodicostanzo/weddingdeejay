<!-- components/PageHero.vue
     Shared hero for every inner page, so they all share the same size, spacing and motion.
     Slots: `title` (the h1 content, may contain <em>), default (extras under the intro: chips, stats…). -->
<template>
  <section ref="rootEl" class="page-hero relative flex items-center overflow-hidden bg-night min-h-[100svh] pb-28 pt-36 lg:pt-40">
    <div class="absolute inset-0 bg-cover bg-center opacity-40" :style="{ backgroundImage: `url('${image}')` }"></div>
    <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/85 to-night/50"></div>
    <span class="hero-glow pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full" aria-hidden="true"></span>

    <div class="container relative z-10 mx-auto w-full px-6">
      <p ref="kickerEl" class="mb-5 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
        <span class="h-px w-10 bg-primary"></span>
        {{ kicker }}
        <span class="h-px w-10 bg-primary"></span>
      </p>

      <h1 ref="headingEl" class="mx-auto max-w-4xl text-center font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
        <slot name="title" />
      </h1>

      <p v-if="intro" ref="introEl" class="mx-auto mt-6 max-w-2xl text-center font-montserrat text-base leading-relaxed text-gray-300 lg:text-lg">
        {{ intro }}
      </p>

      <div v-if="$slots.default" ref="extrasEl" class="mt-10">
        <slot />
      </div>

      <div ref="crumbEl" class="mt-8 flex justify-center">
        <Breadcrumbs :title="crumb" />
      </div>
    </div>

    <!-- Scroll cue: a tiny equalizer that "plays" while you're invited to scroll. -->
    <button
        type="button"
        aria-label="Scroll to content"
        ref="cueEl"
        class="scroll-cue group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white"
        @click="scrollToNext"
    >
      <span class="eq flex h-8 items-end gap-[5px]" aria-hidden="true">
        <span v-for="n in 5" :key="n" class="eq-bar w-[3px] rounded-full bg-primary" :style="{ animationDelay: `${n * 0.13}s` }"></span>
      </span>
      <span class="font-montserrat text-[10px] font-bold uppercase tracking-[0.35em] text-white/60 transition-colors group-hover:text-white">Scroll</span>
    </button>

  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps({
  kicker: { type: String, required: true },
  image: { type: String, required: true },
  intro: { type: String, default: '' },
  crumb: { type: String, required: true },
})

const rootEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const introEl = ref(null)
const extrasEl = ref(null)
const crumbEl = ref(null)
const cueEl = ref(null)

const scrollToNext = () => {
  rootEl.value?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })
}

let ctx

onMounted(() => {
  const { $gsap } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {
    const { play: playHeading } = useSplitReveal(headingEl.value)
    const fades = [kickerEl.value, introEl.value].filter(Boolean)
    $gsap.set(fades, { opacity: 0, y: 20 })
    if (extrasEl.value) $gsap.set(extrasEl.value, { opacity: 0, y: 20 })
    $gsap.set([crumbEl.value, cueEl.value], { opacity: 0, y: 20 })

    const tl = $gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.to(kickerEl.value, { opacity: 1, y: 0, duration: 0.7 }, 0.1)
    playHeading({ delay: 0.2 })
    if (introEl.value) tl.to(introEl.value, { opacity: 1, y: 0, duration: 0.7 }, 0.6)
    if (extrasEl.value) tl.to(extrasEl.value, { opacity: 1, y: 0, duration: 0.7 }, 0.8)
    tl.to(crumbEl.value, { opacity: 1, y: 0, duration: 0.7 }, extrasEl.value ? 1 : 0.8)
    tl.to(cueEl.value, { opacity: 1, y: 0, duration: 0.7 }, extrasEl.value ? 1.2 : 1)
  }, rootEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
.hero-glow {
  background: radial-gradient(circle, rgb(220 39 81 / 0.3), transparent 70%);
}

.eq-bar {
  height: 100%;
  transform-origin: bottom;
  transform: scaleY(0.25);
  animation: eq 1.1s ease-in-out infinite;
}

.scroll-cue:hover .eq-bar {
  animation-duration: 0.6s;
}

@keyframes eq {
  0%, 100% { transform: scaleY(0.25); }
  50% { transform: scaleY(1); }
}

@media (prefers-reduced-motion: reduce) {
  .eq-bar { animation: none; transform: scaleY(0.6); }
}
</style>
