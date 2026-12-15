<!-- components/carousel/GoogleReviewsCarousel.vue -->
<!-- Google reviews as large pull-quotes: serif text, crimson quote mark, author at the foot.
     Reviews without text are skipped here (they still count in the summary). -->
<template>
  <div>
    <Swiper
        :modules="[Autoplay, Keyboard]"
        :slides-per-view="1.08"
        :space-between="16"
        :loop="withText.length > 3"
        :grab-cursor="true"
        :keyboard="{ enabled: true }"
        :autoplay="{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }"
        :breakpoints="{
          640: { slidesPerView: 1.5, spaceBetween: 20 },
          1024: { slidesPerView: 1.25, spaceBetween: 24 },
          1280: { slidesPerView: 1.6, spaceBetween: 28 },
        }"
        class="reviews-swiper"
        @swiper="onSwiper"
        @slide-change="onChange"
        @autoplay-time-left="onTick"
    >
      <SwiperSlide v-for="review in withText" :key="review.review_id" class="!h-auto">
        <article class="review-card flex h-full flex-col rounded-[28px] border border-night/10 bg-white p-7 lg:p-9">
          <div class="flex items-start justify-between">
            <span class="font-display text-8xl leading-[0.6] text-primary" aria-hidden="true">“</span>
            <div class="flex gap-0.5 text-primary" :aria-label="`${review.rating} out of 5 stars`">
              <font-awesome-icon
                  v-for="n in 5"
                  :key="n"
                  :icon="n <= review.rating ? 'fas fa-star' : 'far fa-star'"
                  class="text-sm"
              />
            </div>
          </div>

          <p class="mt-4 font-display text-[1.4rem] leading-[1.3] text-night lg:text-[1.55rem]">
            {{ truncateText(review.review_text, 230) }}
          </p>

          <ReviewPhotos :review="review" compact :max="3" />

          <footer class="mt-auto flex items-center gap-4 pt-8">
            <!-- Initial shows through if Google's avatar can't be loaded -->
            <span class="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-night font-display text-xl text-white">
              {{ review.author_name?.trim().charAt(0).toUpperCase() }}
              <img
                  :src="review.author_photo_url"
                  :alt="review.author_name"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                  class="absolute inset-0 h-full w-full rounded-full object-cover"
                  @error="($event.target as HTMLImageElement).style.display = 'none'"
              />
            </span>
            <div class="min-w-0 flex-1">
              <h3 class="truncate font-montserrat text-sm font-bold text-night">{{ review.author_name }}</h3>
              <p class="font-montserrat text-xs text-gray-500">{{ formatDate(review.review_datetime_utc) }}</p>
            </div>
            <a
                :href="review.review_link"
                target="_blank"
                rel="noopener noreferrer"
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-night/10 transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary"
                :aria-label="`Read ${review.author_name}'s review on Google`"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            </a>
          </footer>
        </article>
      </SwiperSlide>
    </Swiper>

    <!-- Controls: counter, progress line, arrows -->
    <div class="mt-8 flex items-center gap-6">
      <p class="font-montserrat text-sm font-bold text-night">
        {{ pad(activeIndex + 1) }}<span class="text-night/30"> / {{ pad(withText.length) }}</span>
      </p>
      <div class="h-px flex-1 overflow-hidden bg-night/10">
        <div class="h-full bg-primary" :style="{ width: progress + '%' }"></div>
      </div>
      <div class="flex gap-3">
        <button type="button" class="nav-btn" aria-label="Previous review" @click="swiper?.slidePrev()">
          <font-awesome-icon icon="fa-solid fa-chevron-left" class="text-xs" />
        </button>
        <button type="button" class="nav-btn" aria-label="Next review" @click="swiper?.slideNext()">
          <font-awesome-icon icon="fa-solid fa-chevron-right" class="text-xs" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Keyboard } from 'swiper/modules'
import { format } from 'date-fns'
import type { GoogleReview } from '~/api/types'

const props = defineProps({
  reviews: {
    type: Array as () => GoogleReview[],
    required: true,
  },
})

const withText = computed(() => props.reviews.filter((r) => r.review_text && r.review_text.trim().length > 0))

const swiper = ref<any>(null)
const activeIndex = ref(0)
const progress = ref(0)

const pad = (n: number) => String(n).padStart(2, '0')

const onSwiper = (s: any) => {
  swiper.value = s
}
const onChange = (s: any) => {
  activeIndex.value = s.realIndex
}
const onTick = (_s: any, _time: number, percentage: number) => {
  progress.value = (1 - percentage) * 100
}

const truncateText = (text: string, length: number) => {
  if (!text) return ''
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= length) return clean
  return clean.substring(0, length).trimEnd() + '…'
}

const formatDate = (dateString: string) => {
  try {
    return format(new Date(dateString), 'MMMM yyyy')
  } catch {
    return ''
  }
}
</script>

<style scoped>
.nav-btn {
  display: flex;
  height: 2.75rem;
  width: 2.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgb(15 13 20 / 0.15);
  color: var(--color-night);
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.nav-btn:hover,
.nav-btn:focus-visible {
  border-color: var(--color-primary);
  background-color: var(--color-primary);
  color: #fff;
}

/* Cards sit visibly in a row; the ones off to the side recede a little. */
.reviews-swiper :deep(.swiper-slide) {
  opacity: 0.55;
}

.reviews-swiper :deep(.swiper-slide-active),
.reviews-swiper :deep(.swiper-slide-next) {
  opacity: 1;
}

/* The card that just left stays out of sight instead of being cut by the edge. */
.reviews-swiper :deep(.swiper-slide-prev) {
  opacity: 0;
  pointer-events: none;
}

@media (max-width: 639px) {
  .reviews-swiper :deep(.swiper-slide),
  .reviews-swiper :deep(.swiper-slide-prev) {
    opacity: 1;
    pointer-events: auto;
  }
}
</style>
