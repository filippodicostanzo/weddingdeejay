<!-- components/home/GoogleReviews.vue -->
<template>
  <section id="google-reviews" ref="sectionEl" class="relative overflow-hidden bg-marble py-24 lg:py-32">
    <div class="container mx-auto px-6">
      <LoadSpinner v-if="loading" />

      <div v-else-if="!data || data.length === 0" class="flex min-h-[200px] items-center justify-center">
        <div class="text-center">
          <p class="text-lg text-gray-900">No reviews available at the moment.</p>
          <p class="mt-2 text-gray-600">Please check back later.</p>
        </div>
      </div>

      <div v-else class="grid items-start gap-14 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
        <!-- Summary -->
        <div class="lg:sticky lg:top-28">
          <p ref="kickerEl" class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            Verified on Google
          </p>
          <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-night lg:text-6xl">
            What couples are saying.
          </h2>

          <div ref="summaryEl" class="mt-10 flex items-end gap-5">
            <span class="font-display text-[7rem] leading-[0.8] text-night lg:text-[8.5rem]">
              <span ref="ratingEl">{{ averageRating }}</span>
            </span>
            <div class="pb-2">
              <div class="flex gap-0.5 text-primary" aria-hidden="true">
                <font-awesome-icon v-for="n in 5" :key="n" icon="fas fa-star" class="text-lg" />
              </div>
              <p class="mt-2 font-montserrat text-sm text-gray-600">
                <span ref="countEl" class="font-bold text-night">{{ data.length }}</span> reviews on Google
              </p>
            </div>
          </div>

          <p class="mt-6 max-w-sm font-montserrat text-sm leading-relaxed text-gray-600">
            {{ fiveStarPercentage }}% of our couples gave us five stars. These are their words, as they wrote them.
          </p>

          <NuxtLink
              to="/quote"
              class="mt-8 inline-flex items-center gap-3 rounded-full bg-night px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Get your quote
            <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
          </NuxtLink>
        </div>

        <!-- Reviews -->
        <div ref="carouselEl" class="min-w-0">
          <GoogleReviewsCarousel :reviews="data" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import GoogleReviewsCarousel from "~/components/carousel/GoogleReviewsCarousel.vue"
import LoadSpinner from "~/components/LoadSpinner.vue"
import type { GoogleReview } from '~/api/types'

const props = defineProps({
    data: {
        type: Array as () => GoogleReview[],
        required: true
    },
    loading: {
        type: Boolean,
        default: false
    }
})

const averageRating = computed(() => {
    if (!props.data || props.data.length === 0) return 0
    const sum = props.data.reduce((acc, review) => acc + review.rating, 0)
    return (sum / props.data.length).toFixed(1)
})

const fiveStarPercentage = computed(() => {
    if (!props.data || props.data.length === 0) return 0
    const fiveStarCount = props.data.filter(review => review.rating === 5).length
    return Math.round((fiveStarCount / props.data.length) * 100)
})

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const summaryEl = ref(null)
const ratingEl = ref(null)
const countEl = ref(null)
const carouselEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion || !headingEl.value) return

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

    // The big rating counts up once when the summary scrolls into view.
    if (summaryEl.value && ratingEl.value && countEl.value) {
      const target = { rating: 0, count: 0 }
      const finalRating = Number(averageRating.value)
      const finalCount = props.data.length
      $ScrollTrigger.create({
        trigger: summaryEl.value,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          $gsap.to(target, {
            rating: finalRating,
            count: finalCount,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => {
              ratingEl.value.textContent = target.rating.toFixed(1)
              countEl.value.textContent = Math.round(target.count)
            },
          })
        },
      })
    }

    if (carouselEl.value) {
      $gsap.from(carouselEl.value, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: carouselEl.value, start: 'top 88%' },
      })
    }
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
