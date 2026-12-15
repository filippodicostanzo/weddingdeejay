<!-- components/home/Artists.vue -->
<template>
  <section id="artists" ref="sectionEl" class="relative overflow-clip bg-wine py-24 lg:py-32">
    <div class="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <div class="sticky top-0 h-screen max-h-[1100px] w-full">
      <ClientOnly>
        <LazyThreeSectionBackdrop variant="lights" />
      </ClientOnly>
      </div>
    </div>
    <div class="container relative z-10 mx-auto px-6">
      <div class="mb-14 flex flex-wrap items-end justify-between gap-8">
        <div class="max-w-xl">
          <p ref="kickerEl" class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-white/80">
            <span class="h-px w-10 bg-primary"></span>
            Our professional
          </p>
          <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
            Meet the people behind the music.
          </h2>
        </div>

        <div v-if="data && data.length" class="flex items-center gap-6">
          <div class="font-montserrat text-lg font-bold text-white">
            {{ pad(activeIndex + 1) }}<span class="text-white/30"> / {{ pad(data.length) }}</span>
          </div>
          <div class="flex gap-3">
            <button type="button" class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary" @click="swiperInstance?.slidePrev()">
              <font-awesome-icon icon="fa-solid fa-chevron-left" class="text-xs" />
            </button>
            <button type="button" class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary" @click="swiperInstance?.slideNext()">
              <font-awesome-icon icon="fa-solid fa-chevron-right" class="text-xs" />
            </button>
          </div>
        </div>
      </div>

      <!-- Autoplay progress -->
      <div v-if="data && data.length" class="mb-8 h-px w-full overflow-hidden bg-white/10">
        <div class="h-full bg-primary" :style="{ width: autoplayPercent + '%' }"></div>
      </div>
    </div>

    <LoadSpinner v-if="loading" />

    <div v-else-if="!data || data.length === 0" class="flex min-h-[300px] items-center justify-center">
      <div class="text-center">
        <p class="text-lg text-white">No artists available at the moment.</p>
        <p class="mt-2 text-gray-400">Please check back later.</p>
      </div>
    </div>

    <Swiper
        v-else
        :modules="[Autoplay]"
        :slides-per-view="1.25"
        :space-between="20"
        :loop="true"
        :autoplay="{ delay: 6000, disableOnInteraction: false }"
        :breakpoints="{
          640: { slidesPerView: 2.1, spaceBetween: 24 },
          1024: { slidesPerView: 3.1, spaceBetween: 28 },
          1440: { slidesPerView: 3.7, spaceBetween: 32 },
        }"
        class="artists-swiper relative z-10 !overflow-visible !px-6 lg:!px-[6vw]"
        @swiper="onSwiperReady"
        @slideChange="onSlideChange"
        @autoplayTimeLeft="onAutoplayTick"
    >
      <SwiperSlide v-for="artist in data" :key="artist.identifier">
        <article class="artist-card group relative h-[64vh] min-h-[480px] overflow-hidden rounded-t-[220px] rounded-b-3xl bg-night">
          <div
              class="artist-image absolute inset-0 bg-cover bg-center"
              :style="{ backgroundImage: `url(${artist.cover ?? ''})` }"
          ></div>
          <div class="absolute inset-0 bg-linear-to-t from-wine via-wine/45 to-wine/5"></div>

          <NuxtLink :to="`/artists/${artist.identifier}`" class="absolute inset-0 z-10" :aria-label="artist.stage_name" />

          <div class="pointer-events-none relative z-20 flex h-full flex-col justify-end p-7 pb-9 lg:p-8">
            <span class="artist-category pointer-events-none w-fit font-montserrat text-sm font-bold tracking-wide text-primary">
              {{ artistLabel(artist) }}
            </span>
            <h3 class="artist-name pointer-events-none mt-2 font-display text-4xl font-normal leading-none text-white lg:text-5xl">
              {{ artist.stage_name }}
            </h3>
            <p class="artist-bio pointer-events-none mt-3 max-w-md font-montserrat text-sm leading-relaxed text-gray-300">
              {{ truncateText(htmlToText(artist.resume || artist.biography), 110) }}
            </p>

            <div class="artist-meta pointer-events-auto relative z-30 mt-6 flex items-center gap-4">
              <a
                  v-for="link in socialLinks(artist)"
                  :key="link.icon"
                  :href="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
                  @click.stop
              >
                <font-awesome-icon :icon="link.icon" class="text-xs" />
              </a>
              <NuxtLink
                  :to="`/artists/${artist.identifier}`"
                  class="ml-auto inline-flex items-center gap-2 font-montserrat text-sm font-bold text-white transition-colors hover:text-primary"
              >
                Discover
                <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
              </NuxtLink>
            </div>
          </div>
        </article>
      </SwiperSlide>
    </Swiper>

    <ArtistDisclaimer v-if="data && data.length" class="relative z-10 mt-14" />
  </section>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
import { truncateText } from '~/utils/truncate.js'

const props = defineProps({
  data: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const activeIndex = ref(0)
const autoplayPercent = ref(0)

const pad = (n) => String(n).padStart(2, '0')

const socialLinks = (artist) => {
  const links = []
  if (artist.social?.facebook) links.push({ icon: ['fab', 'facebook-f'], href: artist.social.facebook })
  if (artist.social?.instagram) links.push({ icon: ['fab', 'instagram'], href: artist.social.instagram })
  if (artist.social?.youtube) links.push({ icon: ['fab', 'youtube'], href: artist.social.youtube })
  if (artist.contacts?.website) links.push({ icon: ['fab', 'chrome'], href: artist.contacts.website })
  return links
}

let swiperInstance
let ctx

const onSwiperReady = (swiper) => {
  swiperInstance = swiper
  activeIndex.value = swiper.realIndex
}

const onAutoplayTick = (swiper, timeLeft, percentage) => {
  autoplayPercent.value = (1 - percentage) * 100
}

const onSlideChange = (swiper) => {
  activeIndex.value = swiper.realIndex
}

const setupAnimation = () => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    const { play } = useSplitReveal(headingEl.value)
    $gsap.set(kickerEl.value, { opacity: 0, y: 16 })

    $ScrollTrigger.create({
      trigger: sectionEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        $gsap.to(kickerEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        play({ delay: 0.15 })
      },
    })
  }, sectionEl.value)
}

onMounted(async () => {
  if (props.loading) return
  await nextTick()
  setupAnimation()
})

watch(
    () => props.loading,
    async (isLoading) => {
      if (isLoading) return
      await nextTick()
      ctx?.revert()
      setupAnimation()
    }
)

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
/* iOS Safari swallows taps (no `click` is ever dispatched) while this carousel's wrapper and slides
   carry CSS transitions. On touch devices the slide change is therefore instant: the carousel
   still swipes and autoplays, it just doesn't glide. */
@media (hover: none) {
  .artists-swiper :deep(.swiper-wrapper),
  .artists-swiper :deep(.swiper-slide) {
    transition: none !important;
  }
}

/* Slow zoom on the active slide. A CSS *animation*, not a transition: on iOS Safari a CSS
   transition that is running (or restarted every tick) makes WebKit swallow taps, so nothing
   on the page could be clicked. */
.artists-swiper :deep(.swiper-slide-active) .artist-image {
  animation: artist-zoom 1.6s ease-out forwards;
}

@keyframes artist-zoom {
  from { transform: scale(1); }
  to { transform: scale(1.08); }
}
</style>
