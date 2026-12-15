<!-- pages/venues/index.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Where we play" image="/images/header-venues.webp" crumb="Venues" intro="Cliffside villas, five-star resorts and private estates across the Amalfi Coast and Italy — properties that trust us with their guests, season after season.">
      <template #title>The venues that <em class="text-primary">welcome us back.</em></template>
    </PageHero>

    <!-- Filter + grid -->
    <section class="relative bg-night py-16 lg:py-24">
      <div class="container mx-auto px-6">
        <LoadSpinner v-if="loading" />

        <div v-else-if="error" class="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading venues: {{ error.message }}
        </div>

        <template v-else>
          <!-- Filter by area -->
          <div ref="filtersEl" class="mb-12 flex flex-wrap justify-center gap-3" role="group" aria-label="Filter venues by area">
            <button
                v-for="area in areas"
                :key="area.id"
                type="button"
                class="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-montserrat text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                :class="currentFilter === area.id
                  ? 'border-primary bg-primary text-white'
                  : 'border-white/20 bg-white/5 text-white/80 hover:border-primary hover:text-white'"
                :aria-pressed="currentFilter === area.id"
                @click="setFilter(area.id)"
            >
              {{ area.name }}
              <span class="text-xs" :class="currentFilter === area.id ? 'text-white/80' : 'text-primary'">{{ area.count }}</span>
            </button>
          </div>

          <ul ref="gridEl" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <li v-for="venue in visibleVenues" :key="venue.identifier" class="venue-item">
              <div class="venue-card group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-primary/60 focus-within:border-primary/60">
                <NuxtLink
                    :to="`/venues/${venue.identifier}`"
                    :aria-label="venue.name"
                    class="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                ></NuxtLink>
                <img
                    :src="venue.cover"
                    :alt="venue.name"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                >
                <div class="absolute inset-0 bg-linear-to-t from-night via-night/40 to-night/10"></div>

                <span v-if="venue.city" class="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-night/40 px-4 py-1.5 font-montserrat text-xs font-bold text-white backdrop-blur-md">
                  <font-awesome-icon icon="fa-solid fa-location-dot" class="text-[10px] text-primary" />
                  {{ venue.city }}
                </span>

                <a
                    v-if="venue.instagram_highlights_url"
                    :href="venue.instagram_highlights_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="`${venue.name} on Instagram`"
                    class="absolute right-5 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-night/40 text-white backdrop-blur-md transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <font-awesome-icon icon="fa-brands fa-instagram" class="text-base" />
                </a>

                <div class="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center p-6 text-center">
                  <img :src="venue.logo" :alt="`${venue.name} logo`" class="brightness-0 invert h-auto max-h-20 w-44 object-contain">
                  <span class="mt-4 inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-white/0 transition-colors duration-300 group-hover:text-white">
                    Discover
                    <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
                  </span>
                </div>
              </div>
            </li>
          </ul>

          <p v-if="!visibleVenues.length" class="py-20 text-center font-montserrat text-gray-400">
            No venues available at the moment.
          </p>
        </template>
      </div>
    </section>

    <PageCta kicker="Your venue isn't listed?" text="Tell us where you're getting married and we'll take care of sound, lighting and logistics." secondary-to="/showcase" secondary-label="Watch our wedding films">
      <template #title>We travel <em class="text-primary">wherever your day is.</em></template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useVenueService } from '~/api/services/venues'

const { getVenues } = useVenueService()

const { data: venuesData, pending: loading, error } = await useAsyncData('venues', () => getVenues())

useVenuesSeo(venuesData.value ?? [], 'list')

watch(venuesData, (newVenues) => {
  if (newVenues?.length) {
    useVenuesSeo(newVenues, 'list')
  }
})

const venues = computed(() => venuesData.value ?? [])

// "All" first, then each area that has venues, alphabetically.
const areas = computed(() => {
  const map = new Map()
  venues.value.forEach((l) => {
    if (!l.city) return
    map.set(l.city, (map.get(l.city) ?? 0) + 1)
  })
  const list = [...map.entries()]
    .map(([name, count]) => ({ id: name, name, count }))
    .sort((a, b) => a.name.localeCompare(b.name))
  return [{ id: 'all', name: 'All', count: venues.value.length }, ...list]
})

const currentFilter = ref('all')
const visibleVenues = computed(() =>
  currentFilter.value === 'all' ? venues.value : venues.value.filter((l) => l.city === currentFilter.value)
)

const pageEl = ref(null)
const filtersEl = ref(null)
const gridEl = ref(null)

let ctx
let reduceMotion = false

const animateIn = () => {
  const { $gsap } = useNuxtApp()
  const items = gridEl.value?.querySelectorAll('.venue-item')
  if (!items?.length) return
  $gsap.fromTo(
    items,
    { y: 40, opacity: 0, scale: 0.96 },
    { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }
  )
}

// Fade the current cards out, swap the list, then bring the new ones in.
const setFilter = async (id) => {
  if (id === currentFilter.value) return
  if (reduceMotion || !gridEl.value) {
    currentFilter.value = id
    return
  }
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const items = gridEl.value.querySelectorAll('.venue-item')
  await $gsap.to(items, { y: -16, opacity: 0, duration: 0.25, stagger: 0.015, ease: 'power2.in' })
  currentFilter.value = id
  await nextTick()
  animateIn()
  $ScrollTrigger?.refresh()
}

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) return

  ctx = $gsap.context(() => {

    if (filtersEl.value) {
      $gsap.from(filtersEl.value.children, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: filtersEl.value, start: 'top 90%', once: true },
      })
    }

    if (gridEl.value) {
      $gsap.set(gridEl.value.querySelectorAll('.venue-item'), { opacity: 0 })
      $ScrollTrigger.create({ trigger: gridEl.value, start: 'top 85%', once: true, onEnter: animateIn })
    }
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

