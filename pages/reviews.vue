<!-- pages/reviews.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Verified on Google" image="/images/header-reviews.webp" crumb="Reviews" intro="These are their words, as they wrote them — from the weddings we've had the privilege to soundtrack.">
      <template #title>What couples <em class="text-primary">are saying.</em></template>
      <ul v-if="reviews.length" class="mx-auto flex flex-wrap justify-center gap-3">
        <li class="flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          <span class="text-primary">{{ averageRating }}</span>
          <span class="flex gap-0.5 text-primary" aria-hidden="true">
            <font-awesome-icon v-for="n in 5" :key="n" icon="fas fa-star" class="text-xs" />
          </span>
        </li>
        <li class="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          <span class="text-primary">{{ reviews.length }}</span> reviews
        </li>
        <li class="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          <span class="text-primary">{{ fiveStarPercentage }}%</span> five stars
        </li>
      </ul>
    </PageHero>

    <!-- Reviews -->
    <section class="relative bg-night py-16 lg:py-24">
      <div class="container mx-auto px-6">
        <LoadSpinner v-if="loading" />

        <div v-else-if="error" class="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading reviews: {{ error.message }}
        </div>

        <p v-else-if="!reviews.length" class="py-20 text-center font-montserrat text-gray-400">
          No reviews available at the moment.
        </p>

        <template v-else>
          <ul class="columns-1 gap-6 md:columns-2 lg:columns-3">
            <li v-for="review in visibleReviews" :key="review.review_id" class="review-card mb-6 break-inside-avoid">
              <article class="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-7 transition-colors duration-300 hover:border-primary/40">
                <div class="flex items-center justify-between">
                  <div class="flex gap-0.5 text-primary" :aria-label="`${review.rating} out of 5 stars`">
                    <font-awesome-icon
                        v-for="n in 5"
                        :key="n"
                        :icon="n <= review.rating ? 'fas fa-star' : 'far fa-star'"
                        class="text-sm"
                    />
                  </div>
                  <span class="font-montserrat text-xs text-gray-500">{{ formatDate(review.review_datetime_utc) }}</span>
                </div>

                <p class="mt-5 font-montserrat text-sm leading-relaxed text-gray-200">
                  <span class="mr-1 text-3xl leading-none text-primary">&ldquo;</span>{{ review.review_text }}
                </p>

                <ReviewPhotos :review="review" />

                <div class="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <img
                      :src="review.author_photo_url"
                      :alt="review.author_name"
                      loading="lazy"
                      referrerpolicy="no-referrer"
                      class="h-11 w-11 rounded-full object-cover"
                  />
                  <div class="min-w-0 flex-1">
                    <h2 class="truncate font-montserrat text-sm font-bold text-white">{{ review.author_name }}</h2>
                    <p class="font-montserrat text-xs text-gray-500">
                      {{ review.author_review_count }} reviews<span v-if="review.author_is_local_guide"> · Local Guide</span>
                    </p>
                  </div>
                  <a
                      :href="review.review_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
                      :aria-label="`Read ${review.author_name}'s full review on Google`"
                  >
                    <font-awesome-icon :icon="['fab', 'google']" class="text-xs" />
                  </a>
                </div>
              </article>
            </li>
          </ul>

          <div v-if="reviews.length > visibleCount" class="mt-8 text-center">
            <button
                type="button"
                class="inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                @click="showMore"
            >
              Show more reviews
              <span class="text-primary">{{ reviews.length - visibleCount }}</span>
            </button>
          </div>
        </template>
      </div>
    </section>

    <PageCta kicker="Your turn" secondary-to="/showcase" secondary-label="Watch our wedding films">
      <template #title>Be the next couple <em class="text-primary">on this page.</em></template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useGoogleReviewsService } from '~/api/services/googlereviews'
import { format } from 'date-fns'

const { getReviews } = useGoogleReviewsService()
const { getOrganizationWithReviews, injectStructuredData } = useStructuredData()

const { data: reviewsData, pending: loading, error } = await useAsyncData('reviews', () => getReviews())

const applyReviewsSeo = (list) => {
  useReviewsSeo(list ?? [])

  if (!list?.length) {
    return
  }

  const reviewSchemas = list.slice(0, 10).map((review) => ({
    author: review.author_name || 'Anonymous',
    reviewBody: review.review_text || '',
    datePublished: review.review_datetime_utc || new Date().toISOString(),
    reviewRating: review.rating || 5,
  }))

  const avgRating = list.reduce((acc, review) => acc + review.rating, 0) / list.length

  injectStructuredData(getOrganizationWithReviews(
    reviewSchemas,
    {
      ratingValue: parseFloat(avgRating.toFixed(1)),
      reviewCount: list.length,
    }
  ))
}

applyReviewsSeo(reviewsData.value)

watch(reviewsData, (list) => {
  applyReviewsSeo(list)
})

const reviews = computed(() => reviewsData.value ?? [])

const averageRating = computed(() => {
  if (!reviews.value.length) return 0
  return (reviews.value.reduce((acc, r) => acc + r.rating, 0) / reviews.value.length).toFixed(1)
})

const fiveStarPercentage = computed(() => {
  if (!reviews.value.length) return 0
  return Math.round((reviews.value.filter((r) => r.rating === 5).length / reviews.value.length) * 100)
})

const formatDate = (dateString) => {
  if (!dateString) return ''
  try {
    return format(new Date(dateString), 'MMM dd, yyyy')
  } catch (e) {
    return ''
  }
}

const visibleCount = ref(9)
const visibleReviews = computed(() => reviews.value.slice(0, visibleCount.value))

const showMore = async () => {
  const from = visibleCount.value
  visibleCount.value += 9
  await nextTick()
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const fresh = [...document.querySelectorAll('.review-card')].slice(from)
  if (fresh.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $gsap.from(fresh, { y: 40, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' })
  }
  $ScrollTrigger?.refresh()
}

const pageEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {

    $gsap.utils.toArray('.review-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: (i % 3) * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 92%', once: true },
      })
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

