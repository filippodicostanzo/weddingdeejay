<!-- components/DownloadApp.vue -->
<template>
  <!-- Background runs from the contacts section above (marble) down into the footer (fourth), so the card bridges the two instead of sitting on a white band. -->
  <section ref="sectionEl" class="bg-linear-to-b from-marble from-45% to-fourth py-20 lg:py-24">
    <div class="container mx-auto px-6">
      <div ref="cardEl" class="relative overflow-hidden rounded-3xl bg-night shadow-2xl shadow-night/30 px-8 py-14 text-center lg:min-h-[34rem] lg:px-20 lg:py-24">
        <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-[100px]"></div>
        <div class="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]"></div>
        <!-- Glow behind the phone: a big blurred blob that fades out well inside the card -->
        <div class="pointer-events-none absolute -bottom-10 right-0 hidden h-[110%] w-[55%] rounded-full bg-primary/25 blur-[140px] lg:block"></div>
        <div class="pointer-events-none absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[110px] lg:hidden"></div>

        <div class="relative z-10 mx-auto max-w-2xl lg:mx-0 lg:max-w-[52%] lg:text-left">
          <p class="mb-4 flex items-center justify-center gap-3 lg:justify-start font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            Take it with you
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
            Your wedding playlist, in your pocket.
          </h2>
          <p class="mx-auto mt-5 max-w-lg font-montserrat lg:mx-0 text-base leading-relaxed text-gray-300 lg:text-lg">
            Browse songs, save your favorites and build your day's soundtrack with our official
            app — then share it with us before the big day.
          </p>

          <div class="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a :href="config.public.linkAppStore" target="_blank" rel="noopener noreferrer" class="transition-transform hover:scale-105">
              <img src="/images/appstore.svg" width="160" alt="Download on the App Store">
            </a>
            <a :href="config.public.linkPlayStore" target="_blank" rel="noopener noreferrer" class="transition-transform hover:scale-105">
              <img src="/images/googleplay.svg" width="160" alt="Get it on Google Play">
            </a>
          </div>
        </div>

        <!-- 3D phone: below the copy on small screens, floating at the right on desktop -->
        <div class="pointer-events-none relative z-0 mx-auto mt-8 h-96 w-full max-w-sm lg:absolute lg:inset-y-0 lg:right-4 lg:mt-0 lg:h-auto lg:w-[44%] lg:max-w-none" aria-hidden="true">
          <ClientOnly>
            <LazyThreePhoneMockup />
          </ClientOnly>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRuntimeConfig } from '#app'

const config = useRuntimeConfig()

const sectionEl = ref(null)
const cardEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    $gsap.from(cardEl.value, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: cardEl.value, start: 'top 85%' },
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
