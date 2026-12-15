<!-- pages/showcase.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Real weddings, real nights" image="/images/header-showcase.webp" crumb="Showcase" intro="A look at the weddings we've soundtracked and the venues that keep calling us back.">
      <template #title>Every dance floor <em class="text-primary">tells its own story.</em></template>
      <ul class="mx-auto flex flex-wrap justify-center gap-3">
        <li class="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          <span class="text-primary">{{ videos.length }}</span> wedding films
        </li>
        <li class="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          <span class="text-primary">{{ venues.length }}</span> partner venues
        </li>
      </ul>
    </PageHero>

    <!-- Wedding films -->
    <section ref="filmsEl" class="relative overflow-clip bg-night py-24 lg:py-32">
      <div class="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <div class="sticky top-0 h-screen max-h-[1100px] w-full">
          <ClientOnly>
            <LazyThreeSectionBackdrop variant="waves" />
          </ClientOnly>
        </div>
      </div>

      <div class="container relative z-10 mx-auto px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p ref="filmsKickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            Wedding films
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 ref="filmsHeadingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-6xl">
            Watch the nights unfold.
          </h2>
        </div>

        <div v-if="isLoading" class="mt-16 flex min-h-[200px] items-center justify-center">
          <LoadSpinner />
        </div>

        <div v-else-if="error" class="mt-16 rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center">
          <p class="font-montserrat text-red-300">{{ error.message }}</p>
          <button
              type="button"
              class="mt-4 inline-flex items-center rounded-full bg-primary px-6 py-2.5 font-montserrat text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-primary-dark disabled:opacity-50"
              :disabled="isRetrying"
              @click="retryFetch"
          >
            Retry
          </button>
        </div>

        <div v-else-if="!videos.length" class="mt-16 text-center font-montserrat text-gray-400">
          No films available at the moment.
        </div>

        <template v-else>
          <div class="mt-16 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            <button
                v-for="(video, i) in visibleVideos"
                :key="video.video_id"
                type="button"
                class="video-card group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                @click="openVideo(video)"
            >
              <div class="relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-primary/60">
                <img
                    :src="thumbnailUrl(video)"
                    :alt="video.title"
                    loading="lazy"
                    class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                >
                <div class="absolute inset-0 bg-linear-to-t from-night/80 via-transparent to-transparent"></div>
                <span class="absolute left-5 top-3 font-display text-3xl text-primary">{{ pad(i + 1) }}</span>
                <div class="absolute inset-0 flex items-center justify-center">
                  <span class="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-night/40 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary">
                    <font-awesome-icon icon="fa-solid fa-play" class="ml-0.5 text-lg" />
                  </span>
                </div>
              </div>
              <div class="px-2 pt-5">
                <h3 class="line-clamp-2 font-display text-2xl leading-tight text-white transition-colors group-hover:text-primary">{{ video.title }}</h3>
                <div class="mt-3 flex items-center gap-4 font-montserrat text-xs text-gray-500">
                  <span class="flex items-center gap-1.5">
                    <font-awesome-icon icon="fa-solid fa-eye" />
                    {{ formatNumber(video.view_count) }}
                  </span>
                  <span class="flex items-center gap-1.5">
                    <font-awesome-icon icon="fa-solid fa-heart" />
                    {{ formatNumber(video.like_count) }}
                  </span>
                </div>
              </div>
            </button>
          </div>

          <div v-if="videos.length > visibleCount" class="mt-14 text-center">
            <button
                type="button"
                class="inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                @click="showMore"
            >
              Show more films
              <span class="text-primary">{{ videos.length - visibleCount }}</span>
            </button>
          </div>
        </template>
      </div>
    </section>

    <!-- Venue logos -->
    <section ref="venuesEl" class="bg-wine py-24 lg:py-32">
      <div class="container mx-auto px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p ref="venuesKickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary lg:text-xl">
            <span class="h-px w-10 bg-primary"></span>
            Trusted by
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 ref="venuesHeadingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-6xl">
            Venues who <em class="text-primary">call us back.</em>
          </h2>
          <p class="mt-5 font-montserrat text-base leading-relaxed text-gray-300 lg:text-lg">
            From cliffside terraces to five-star resorts across the Amalfi Coast and beyond.
          </p>
        </div>

        <ul v-if="venues.length" class="venue-grid mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          <li v-for="venue in venues" :key="venue.identifier" class="venue-card">
            <NuxtLink
                :to="`/venues/${venue.identifier}`"
                class="group relative flex aspect-[4/3] flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <img :src="venue.logo" :alt="venue.name" loading="lazy" class="brightness-0 invert max-h-14 w-auto max-w-full object-contain opacity-80 transition-opacity duration-300 group-hover:opacity-100">
              <span class="absolute inset-x-0 bottom-2 text-center font-montserrat text-[10px] font-semibold uppercase tracking-wider text-gray-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {{ venue.name }}
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <PageCta kicker="Your story is next" secondary-to="/venues" secondary-label="Explore our venues">
      <template #title>Let's write the soundtrack <em class="text-primary">of your night.</em></template>
    </PageCta>
  </div>

  <!-- Video lightbox -->
  <Teleport to="body">
    <div
        v-if="activeVideo"
        class="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm lg:p-10"
        @click.self="closeVideo"
    >
      <button
          type="button"
          class="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
          aria-label="Close video"
          @click="closeVideo"
      >
        <font-awesome-icon icon="fa-solid fa-xmark" />
      </button>
      <div class="aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl">
        <iframe
            :src="`https://www.youtube.com/embed/${activeVideo.video_id}?autoplay=1&rel=0`"
            :title="activeVideo.title"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
            class="h-full w-full"
        ></iframe>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useYoutubeService } from '~/api/services/youtube'
import { useVenueService } from '~/api/services/venues'
import LoadSpinner from '~/components/LoadSpinner.vue'
import Breadcrumbs from '~/components/Breadcrumbs.vue'

const youtubeService = useYoutubeService()
const venueService = useVenueService()

const { data: showcaseData, pending: isLoading, error: fetchError } = await useAsyncData('showcase', async () => {
  try {
    const [videosResponse, venues] = await Promise.all([
      youtubeService.getVideos('UCbsFSdZDpD2vCNHD6Vyf-PQ', 20),
      venueService.getVenues()
    ])

    return {
      videos: videosResponse.data || [],
      venues: venues || []
    }
  } catch (err) {
    console.error('Errore nel caricamento dei dati showcase:', err)
    throw createError({
      message: 'Si è verificato un errore nel caricamento dei video. Riprova più tardi.'
    })
  }
})

const videos = computed(() => showcaseData.value?.videos ?? [])
const venues = computed(() => showcaseData.value?.venues ?? [])
const error = computed(() => fetchError.value)
const isRetrying = ref(false)

const updateSeo = () => {
  useShowcaseSeo(videos.value, venues.value)
}

updateSeo()

watch(showcaseData, () => {
  updateSeo()
}, { deep: true })

const formatNumber = (num) => {
  if (!num) return '0'
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

const retryFetch = async () => {
  isRetrying.value = true
  await refreshNuxtData('showcase')
  isRetrying.value = false
}

const thumbnailUrl = (video) => `https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`

const activeVideo = ref(null)
const openVideo = (video) => { activeVideo.value = video }
const closeVideo = () => { activeVideo.value = null }

const onKeydown = (e) => {
  if (e.key === 'Escape') closeVideo()
}

watch(activeVideo, (video) => {
  const { $lenis } = useNuxtApp()
  if (video) {
    $lenis?.stop()
    document.addEventListener('keydown', onKeydown)
  } else {
    $lenis?.start()
    document.removeEventListener('keydown', onKeydown)
  }
})

const pad = (n) => String(n).padStart(2, '0')

const visibleCount = ref(6)
const visibleVideos = computed(() => videos.value.slice(0, visibleCount.value))
const showMore = async () => {
  const from = visibleCount.value
  visibleCount.value += 6
  await nextTick()
  const { $gsap } = useNuxtApp()
  const cards = document.querySelectorAll('.video-card')
  const fresh = [...cards].slice(from)
  if (fresh.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $gsap.from(fresh, { y: 40, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' })
  }
  useNuxtApp().$ScrollTrigger?.refresh()
}

const pageEl = ref(null)
const filmsEl = ref(null)
const filmsKickerEl = ref(null)
const filmsHeadingEl = ref(null)
const venuesEl = ref(null)
const venuesKickerEl = ref(null)
const venuesHeadingEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {

    // Films
    const { play: playFilmsHeading } = useSplitReveal(filmsHeadingEl.value)
    $gsap.set(filmsKickerEl.value, { opacity: 0, y: 16 })
    $ScrollTrigger.create({
      trigger: filmsEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        $gsap.to(filmsKickerEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        playFilmsHeading({ delay: 0.15 })
      },
    })
    $gsap.utils.toArray('.video-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: (i % 3) * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true },
      })
    })

    // Venues
    const { play: playVenuesHeading } = useSplitReveal(venuesHeadingEl.value)
    $gsap.set(venuesKickerEl.value, { opacity: 0, y: 16 })
    $ScrollTrigger.create({
      trigger: venuesEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        $gsap.to(venuesKickerEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        playVenuesHeading({ delay: 0.15 })
      },
    })
    $gsap.from('.venue-card', {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: { each: 0.03, from: 'start' },
      ease: 'power3.out',
      scrollTrigger: { trigger: '.venue-grid', start: 'top 88%', once: true },
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
  document.removeEventListener('keydown', onKeydown)
  const { $lenis } = useNuxtApp()
  $lenis?.start()
})
</script>

