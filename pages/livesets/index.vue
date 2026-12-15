<!-- pages/livesets/index.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Recorded live" image="/images/header-livesets.webp" crumb="Livesets" intro="Full sets recorded at the weddings and venues we play — listen to how we build a night before you book it.">
      <template #title>Press play on <em class="text-primary">real wedding nights.</em></template>
    </PageHero>

    <!-- Grid -->
    <section class="relative bg-night py-16 lg:py-24">
      <div class="container mx-auto px-6">
        <LoadSpinner v-if="loading" />

        <div v-else-if="error" class="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading livesets: {{ error.message }}
        </div>

        <p v-else-if="!livesets?.length" class="py-20 text-center font-montserrat text-gray-400">
          No livesets available at the moment.
        </p>

        <ul v-else ref="gridEl" class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="liveset in livesets" :key="liveset.id" class="liveset-item">
            <NuxtLink
                :to="`/livesets/${liveset.identifier}`"
                class="liveset-card group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <!-- Covers already carry their own artwork and names, so keep the image clean. -->
              <div class="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-primary/60">
                <img
                    :src="liveset.cover.url"
                    :alt="liveset.name"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                >
                <div class="absolute inset-0 bg-night/0 transition-colors duration-300 group-hover:bg-night/50"></div>
                <div class="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span class="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-primary/30">
                    <font-awesome-icon icon="fa-solid fa-play" class="ml-0.5 text-lg" />
                  </span>
                </div>
              </div>

              <div class="px-2 pt-5">
                <h2 class="font-display text-2xl leading-tight text-white transition-colors group-hover:text-primary">{{ liveset.name }}</h2>
                <p v-if="liveset.artists?.name" class="mt-1 font-montserrat text-sm font-semibold text-primary">
                  {{ liveset.artists.name }}
                </p>
                <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-montserrat text-xs text-gray-400">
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
          </li>
        </ul>
      </div>
    </section>

    <PageCta kicker="Like what you hear?" secondary-to="/artists" secondary-label="Meet the artists">
      <template #title>Let's make your night <em class="text-primary">sound like this.</em></template>
    </PageCta>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'
import { useLiveSetService } from '~/api/services/livesets'

const { getLiveSets } = useLiveSetService()

const { data: livesets, pending: loading, error } = await useAsyncData('livesets', () => getLiveSets())

useLiveSetsSeo(livesets.value ?? [], 'list')

watch(livesets, (newLivesets) => {
  if (newLivesets?.length) {
    useLiveSetsSeo(newLivesets, 'list')
  }
})

const pageEl = ref(null)
const gridEl = ref(null)

let ctx: any

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp() as any
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {

    if (gridEl.value) {
      $gsap.set('.liveset-item', { opacity: 0 })
      $ScrollTrigger.create({
        trigger: gridEl.value,
        start: 'top 85%',
        once: true,
        onEnter: () =>
          $gsap.fromTo(
            '.liveset-item',
            { y: 40, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' }
          ),
      })
    }
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

