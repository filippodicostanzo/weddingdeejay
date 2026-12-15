<!-- components/home/Playlists.vue -->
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
        <LazyThreeSectionBackdrop variant="beams" />
      </ClientOnly>
      </div>
    </div>

    <div class="container relative z-10 mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          Discover our
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
          Playlists that set the mood.
        </h2>
      </div>

      <LoadSpinner v-if="loading" />

      <div v-else-if="!data || data.length === 0" class="mt-16 flex min-h-[200px] items-center justify-center">
        <div class="text-center">
          <p class="text-lg text-white">No playlists available at the moment.</p>
          <p class="mt-2 text-gray-400">Please check back later.</p>
        </div>
      </div>

      <div v-else class="mt-16 grid gap-8 md:grid-cols-3">
        <div
            v-for="playlist in data"
            :key="playlist.id"
            class="playlist-card overflow-hidden rounded-2xl bg-white/5"
        >
          <div class="flex items-center justify-between px-5 py-4">
            <h3 class="font-montserrat text-base font-bold text-white">{{ playlist.name }}</h3>
            <a
                :href="spotifyUrl(playlist.url)"
                target="_blank"
                rel="noopener noreferrer"
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
                :aria-label="`Open ${playlist.name} on Spotify`"
            >
              <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" class="text-[10px]" />
            </a>
          </div>
          <iframe
              :src="playlist.url"
              width="100%"
              height="352"
              frameborder="0"
              allowtransparency="true"
              allow="encrypted-media"
              loading="lazy"
              class="block"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'

defineProps({
  data: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const spotifyUrl = (embedUrl) => embedUrl.replace('/embed/playlist/', '/playlist/')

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

    $gsap.utils.toArray('.playlist-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.1,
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
