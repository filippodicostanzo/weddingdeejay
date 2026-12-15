<!-- pages/artists/index.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Our professionals" image="/images/header-artists.webp" crumb="Artists" intro="DJs, saxophonists, vocalists and performers — hand-picked artists who bring real experience, great taste and a lot of energy to your celebration.">
      <template #title>Meet the people <em class="text-primary">behind the music.</em></template>
    </PageHero>

    <!-- Filter + grid -->
    <section class="relative bg-night py-16 lg:py-24">
      <div class="container mx-auto px-6">
        <LoadSpinner v-if="loading" />

        <div v-else-if="error" class="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading artist data: {{ error.message }}
        </div>

        <template v-else>
          <!-- Filter -->
          <div ref="filtersEl" class="mb-12 flex flex-wrap justify-center gap-3" role="group" aria-label="Filter artists by type">
            <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                class="filter-chip inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-montserrat text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                :class="currentFilter === cat.id
                  ? 'border-primary bg-primary text-white'
                  : 'border-white/20 bg-white/5 text-white/80 hover:border-primary hover:text-white'"
                :aria-pressed="currentFilter === cat.id"
                @click="setFilter(cat.id)"
            >
              {{ cat.name }}
              <span class="text-xs" :class="currentFilter === cat.id ? 'text-white/80' : 'text-primary'">{{ cat.count }}</span>
            </button>
          </div>

          <ArtistDisclaimer class="-mt-4 mb-12" />

          <!-- Grid -->
          <ul ref="gridEl" class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            <li v-for="artist in visibleArtists" :key="artist.id" class="artist-item">
              <article class="artist-card group relative">
                <div class="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/10 bg-white/5">
                  <img
                      :src="artist.cover ?? ''"
                      :alt="artist.stage_name"
                      class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                  />
                  <div class="absolute inset-0 bg-linear-to-t from-night via-night/30 to-transparent opacity-90"></div>

                  <NuxtLink :to="`/artists/${artist.identifier}`" class="absolute inset-0 z-10" :aria-label="artist.stage_name" />

                  <div class="absolute inset-x-0 bottom-0 z-20 p-5">
                    <span class="pointer-events-none font-montserrat text-xs font-bold uppercase tracking-widest text-primary">
                      {{ artistLabel(artist) }}
                    </span>
                    <h2 class="pointer-events-none mt-1 font-display text-3xl font-normal leading-none text-white">
                      {{ artist.stage_name }}
                    </h2>
                  </div>
                </div>

                <div class="px-2 pt-5">
                  <p class="line-clamp-3 font-montserrat text-sm leading-relaxed text-gray-400">
                    {{ excerpt(artist.resume || artist.biography) }}
                  </p>
                  <div class="mt-5 flex items-center gap-3">
                    <a
                        v-for="link in socialLinks(artist)"
                        :key="link.href"
                        :href="link.href"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
                    >
                      <font-awesome-icon :icon="link.icon" class="text-xs" />
                    </a>
                    <NuxtLink
                        :to="`/artists/${artist.identifier}`"
                        class="ml-auto inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-white transition-colors hover:text-primary"
                    >
                      Discover
                      <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
                    </NuxtLink>
                  </div>
                </div>
              </article>
            </li>
          </ul>

          <p v-if="!visibleArtists.length" class="py-20 text-center font-montserrat text-gray-400">
            No artists available at the moment.
          </p>

        </template>
      </div>
    </section>

    <PageCta kicker="Found your sound?" secondary-to="/livesets" secondary-label="Listen to our livesets">
      <template #title>Let's pick the right artists <em class="text-primary">for your day.</em></template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useArtistService } from '~/api/services/artists'

const { getArtists } = useArtistService()

const { data: artistsData, pending: loading, error } = await useAsyncData('artists', () => getArtists())

useArtistsSeo(artistsData.value ?? [], 'list')

watch(artistsData, (newArtists) => {
  if (newArtists?.length) {
    useArtistsSeo(newArtists, 'list')
  }
})

const artists = computed(() => artistsData.value ?? [])

// "All" first, then the categories that actually have artists, alphabetically.
const categories = computed(() => {
  const map = new Map()
  artists.value.forEach((a) => {
    const key = artistKey(a)
    if (!map.has(key)) map.set(key, { id: key, name: artistLabel(a), count: 0 })
    map.get(key).count++
  })
  const list = [...map.values()].sort((a, b) => a.name.localeCompare(b.name))
  return [{ id: 'all', name: 'All', count: artists.value.length }, ...list]
})

const currentFilter = ref('all')
const visibleArtists = computed(() =>
  currentFilter.value === 'all' ? artists.value : artists.value.filter((a) => artistKey(a) === currentFilter.value)
)

const excerpt = (html) => htmlToText(html)

const socialLinks = (artist) => {
  const links = []
  if (artist.social?.facebook) links.push({ icon: ['fab', 'facebook-f'], href: artist.social.facebook })
  if (artist.social?.instagram) links.push({ icon: ['fab', 'instagram'], href: artist.social.instagram })
  if (artist.social?.youtube) links.push({ icon: ['fab', 'youtube'], href: artist.social.youtube })
  if (artist.contacts?.website) links.push({ icon: ['fab', 'chrome'], href: artist.contacts.website })
  return links
}

const pageEl = ref(null)
const filtersEl = ref(null)
const gridEl = ref(null)

let ctx
let reduceMotion = false

const animateIn = () => {
  const { $gsap } = useNuxtApp()
  const items = gridEl.value?.querySelectorAll('.artist-item')
  if (!items?.length) return
  $gsap.fromTo(
    items,
    { y: 40, opacity: 0, scale: 0.96 },
    { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' }
  )
}

// Fade the current cards out, swap the list, then bring the new ones in.
const setFilter = async (id) => {
  if (id === currentFilter.value) return
  if (reduceMotion || !gridEl.value) {
    currentFilter.value = id
    return
  }
  const { $gsap } = useNuxtApp()
  const items = gridEl.value.querySelectorAll('.artist-item')
  await $gsap.to(items, { y: -16, opacity: 0, duration: 0.25, stagger: 0.02, ease: 'power2.in' })
  currentFilter.value = id
  await nextTick()
  animateIn()
  useNuxtApp().$ScrollTrigger?.refresh()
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
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: filtersEl.value, start: 'top 90%', once: true },
      })
    }

    // Cards reveal as the grid scrolls into view (filter changes use animateIn).
    $ScrollTrigger.create({
      trigger: gridEl.value,
      start: 'top 85%',
      once: true,
      onEnter: animateIn,
    })
    $gsap.set(gridEl.value?.querySelectorAll('.artist-item') ?? [], { opacity: 0 })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

