<!-- components/home/Showcase.vue -->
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
        <LazyThreeSectionBackdrop variant="waves" />
      </ClientOnly>
      </div>
    </div>

    <div class="container relative z-10 mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          Straight from the dance floor
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
          Some of our favorite nights.
        </h2>
      </div>

      <LoadSpinner v-if="loading" />

      <div v-else-if="!featured.length" class="flex min-h-[200px] items-center justify-center">
        <div class="text-center">
          <p class="text-lg text-white">No videos available at the moment.</p>
          <p class="mt-2 text-gray-400">Please check back later.</p>
        </div>
      </div>

      <div v-else class="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <button
            v-for="video in featured"
            :key="video.video_id"
            type="button"
            class="showcase-card group relative block w-full overflow-hidden rounded-2xl bg-white/5 text-left transition-colors hover:bg-white/[0.08]"
            @click="openVideo(video)"
        >
          <div class="relative aspect-video overflow-hidden">
            <img
                :src="thumbnailUrl(video)"
                :alt="video.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            >
            <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <span class="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <font-awesome-icon icon="fa-solid fa-play" class="ml-0.5 text-sm" />
              </span>
            </div>
          </div>
          <div class="p-5">
            <h3 class="line-clamp-2 font-montserrat text-base font-bold text-white">{{ video.title }}</h3>
            <p class="mt-2 line-clamp-3 font-montserrat text-sm leading-relaxed text-gray-400">{{ video.description }}</p>
            <div class="mt-4 flex items-center gap-4 font-montserrat text-xs text-gray-500">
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

      <div ref="ctaEl" class="mt-14 text-center">
        <NuxtLink to="/showcase" class="inline-flex items-center gap-3 rounded-full border-2 border-white/40 px-10 py-4 font-montserrat text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-primary hover:bg-primary">
          Watch the full showcase
          <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
        </NuxtLink>
      </div>
    </div>
  </section>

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
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'

const props = defineProps({
  data: {
    type: Array,
    required: true,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const featured = computed(() => props.data.slice(0, 6))
const thumbnailUrl = (video) => `https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`

const formatNumber = (num) => {
  if (!num) return '0'
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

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

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const ctaEl = ref(null)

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

    $gsap.utils.toArray('.showcase-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%' },
      })
    })

    $gsap.from(ctaEl.value, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: ctaEl.value, start: 'top 90%' },
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
  document.removeEventListener('keydown', onKeydown)
  const { $lenis } = useNuxtApp()
  $lenis?.start()
})
</script>
