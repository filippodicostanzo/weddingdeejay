<!-- components/home/Instagram.vue -->
<template>
  <section ref="sectionEl" class="relative bg-third py-24 lg:py-32">
    <div class="container mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          On Instagram
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-secondary lg:text-7xl">
          Postcards from the dance floor.
        </h2>
      </div>

      <LoadSpinner v-if="loading" />

      <div v-else-if="!data || data.length === 0" class="mt-16 flex min-h-[200px] items-center justify-center">
        <div class="text-center">
          <p class="text-lg text-gray-600">No photos available at the moment.</p>
          <p class="mt-2 text-gray-400">Please check back later.</p>
        </div>
      </div>

      <div v-else class="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3 lg:gap-6">
        <a
            v-for="post in data"
            :key="post.link"
            :href="post.link"
            target="_blank"
            rel="noopener noreferrer"
            class="post-card group relative block aspect-square overflow-hidden rounded-2xl bg-night shadow-lg transition-transform duration-300 hover:-translate-y-1"
        >
          <div
              class="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
              :style="{ backgroundImage: `url(${post.image})` }"
          ></div>
          <div class="absolute inset-0 bg-linear-to-t from-black/90 via-black/5 to-transparent"></div>

          <span class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors group-hover:bg-primary">
            <font-awesome-icon :icon="['fab', 'instagram']" class="text-sm" />
          </span>

          <!-- Full caption — revealed on hover -->
          <p
              v-if="post.text"
              class="absolute inset-x-0 bottom-14 line-clamp-4 translate-y-2 px-5 font-montserrat text-sm leading-relaxed text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            {{ post.text }}
          </p>

          <!-- Stats — always visible -->
          <div class="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 font-montserrat text-xs text-gray-200">
            <span v-if="formatDate(post.date)" class="uppercase tracking-wider">{{ formatDate(post.date) }}</span>
            <span class="flex items-center gap-3">
              <span v-if="post.like_count" class="flex items-center gap-1.5">
                <font-awesome-icon icon="fa-solid fa-heart" />
                {{ formatNumber(post.like_count) }}
              </span>
              <span v-if="post.comment_count" class="flex items-center gap-1.5">
                <font-awesome-icon icon="fa-solid fa-comment" />
                {{ formatNumber(post.comment_count) }}
              </span>
            </span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'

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

const formatDate = (unixSeconds) => {
  if (!unixSeconds) return ''
  const date = new Date(unixSeconds * 1000)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

const formatNumber = (num) => {
  if (!num) return '0'
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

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

    $gsap.utils.toArray('.post-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: (i % 3) * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%' },
      })
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
