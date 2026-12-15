<!-- components/home/Livesets.vue -->
<template>
  <section ref="sectionEl" class="relative overflow-clip bg-night py-24 lg:py-32">
    <div
        class="absolute inset-0 bg-cover bg-center opacity-25"
        style="background-image: url('/images/parallax-showcase.webp')"
    ></div>
    <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-secondary via-secondary/90 to-secondary/70"></div>
    <div class="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <div class="sticky top-0 h-screen max-h-[1100px] w-full">
      <ClientOnly>
        <LazyThreeSectionBackdrop variant="vinyl" />
      </ClientOnly>
      </div>
    </div>

    <div class="container relative z-10 mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          Recorded live
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
          Livesets from real weddings.
        </h2>
      </div>

      <LoadSpinner v-if="loading" />

      <div v-else-if="!data || data.length === 0" class="mt-16 flex min-h-[200px] items-center justify-center">
        <div class="text-center">
          <p class="text-lg text-white">No livesets available at the moment.</p>
          <p class="mt-2 text-gray-400">Please check back later.</p>
        </div>
      </div>

      <div v-else class="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
            v-for="liveset in data"
            :key="liveset.id"
            :to="`/livesets/${liveset.identifier}`"
            class="liveset-card group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <!-- Covers carry their own artwork and names, so the whole square is shown untouched. -->
          <div class="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-primary/60">
            <img
                :src="liveset.cover.url"
                :alt="liveset.name"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            >
            <div class="absolute inset-0 bg-night/0 transition-colors duration-300 group-hover:bg-night/50"></div>
            <div class="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span class="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30">
                <font-awesome-icon icon="fa-solid fa-play" class="ml-0.5 text-lg" />
              </span>
            </div>
          </div>

          <div class="px-1 pt-4">
            <h3 class="font-display text-xl leading-tight text-white transition-colors group-hover:text-primary">{{ liveset.name }}</h3>
            <p v-if="liveset.artists?.name" class="mt-1 font-montserrat text-sm font-semibold text-primary">
              {{ liveset.artists.name }}
            </p>
            <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-montserrat text-xs text-gray-400">
              <span v-if="liveset.locations?.name" class="flex items-center gap-1.5">
                <font-awesome-icon icon="fa-solid fa-location-dot" />
                {{ liveset.locations.name }}
              </span>
              <span v-if="liveset.date" class="flex items-center gap-1.5">
                <font-awesome-icon icon="fa-solid fa-calendar" />
                {{ liveset.date }}
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from "~/components/LoadSpinner.vue"

defineProps({
  data: {
    type: Array as () => any[],
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    const { play: playHeading } = useSplitReveal(headingEl.value)
    $gsap.set(kickerEl.value, { opacity: 0, y: 16 })

    $ScrollTrigger.create({
      trigger: sectionEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        $gsap.to(kickerEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        playHeading({ delay: 0.15 })
      },
    })

    $gsap.utils.toArray('.liveset-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
      })
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
