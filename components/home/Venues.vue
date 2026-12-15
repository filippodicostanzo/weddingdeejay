<template>
  <section ref="sectionEl" class="relative overflow-hidden bg-night py-24 lg:py-32">
    <!-- Pattern of Amalfi arches, faded out towards the edges -->
    <div class="arch-pattern pointer-events-none absolute inset-0" aria-hidden="true"></div>

    <div class="container relative z-10 mx-auto px-4">
      <div class="mx-auto mb-14 max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary/60"></span>
          Trusted by
          <span class="h-px w-10 bg-primary/60"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
          The venues that welcome us back.
        </h2>
        <p ref="introEl" class="mt-5 font-montserrat text-base leading-relaxed text-white/80 lg:text-lg">
          A few of the properties that trust us with their guests, season after season.
        </p>
      </div>

      <div ref="logosEl" class="mx-auto relative">
        <Swiper v-bind="swiperConfig" class="pb-24! sm:pb-12!">
          <SwiperSlide
              v-for="venue in data"
              :key="venue.identifier"
          >
            <NuxtLink
                :to="`/venues/${venue.identifier}`"
                class="block"
            >
              <img
                  :src="venue.logo"
                  :alt="venue.identifier"
                  class="brightness-0 invert w-full h-auto"
              >
            </NuxtLink>
          </SwiperSlide>

          <div class="swiper-pagination bottom-0!"></div>
        </Swiper>

        <div class="mt-12 text-center sm:mt-10">
          <NuxtLink to="/venues" class="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 font-montserrat text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-105 hover:bg-primary-dark">
            See all venues
            <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<!-- components/home/Venues.vue -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Navigation, Autoplay } from 'swiper/modules'


defineProps({
  data: {
    type: Array,
    required: true
  }
})

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const introEl = ref(null)
const logosEl = ref(null)

let ctx

// Configurazione Swiper
const swiperModules = [Pagination, Navigation, Autoplay]
const swiperConfig = {
  modules: swiperModules,
  slidesPerView: 1,
  spaceBetween: 50,
  loop: true,
  autoplay: {
    delay: 5000
  },
  loopFillGroupWithBlank: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  },
  breakpoints: {
    499: {
      slidesPerView: 2,
      spaceBetween: 50
    },
    999: {
      slidesPerView: 4,
      spaceBetween: 50
    },
    1240: {
      slidesPerView: 6,
      spaceBetween: 50
    }
  }
}

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    const { play: playHeading } = useSplitReveal(headingEl.value)
    const slides = logosEl.value.querySelectorAll('.swiper-slide')

    // Everything starts hidden and plays in sequence: kicker → title → intro → logos,
    // so nothing is on screen (or overlapping) before its turn.
    $gsap.set([kickerEl.value, introEl.value], { opacity: 0, y: 16 })
    $gsap.set(logosEl.value, { opacity: 0 })
    $gsap.set(slides, { opacity: 0, y: 32 })

    $ScrollTrigger.create({
      trigger: sectionEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        const tl = $gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.to(kickerEl.value, { opacity: 1, y: 0, duration: 0.6 }, 0)
        playHeading({ delay: 0.15 })
        tl.to(introEl.value, { opacity: 1, y: 0, duration: 0.7 }, 0.9)
        tl.set(logosEl.value, { opacity: 1 }, 1.1)
        tl.to(slides, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.1)
      },
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
/* Repeating row of arches: staggered rows, hairline strokes, brand crimson tint. */
.arch-pattern {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96' fill='none'%3E%3Cg stroke='%23dc2751' stroke-opacity='.28' stroke-width='1'%3E%3Cpath d='M0 48V24a24 24 0 0 1 48 0v24'/%3E%3Cpath d='M48 96V72a24 24 0 0 1 48 0v24'/%3E%3Cpath d='M-48 96V72a24 24 0 0 1 48 0v24'/%3E%3C/g%3E%3Cg stroke='%23ffffff' stroke-opacity='.07' stroke-width='1'%3E%3Cpath d='M6 48V24a18 18 0 0 1 36 0v24'/%3E%3Cpath d='M54 96V72a18 18 0 0 1 36 0v24'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 96px 96px;
  -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, #000 20%, transparent 100%);
  mask-image: radial-gradient(ellipse 75% 70% at 50% 50%, #000 20%, transparent 100%);
}

:deep(.swiper-pagination-bullet) {
  background: white;
  opacity: 0.5;
}

:deep(.swiper-pagination-bullet-active) {
  opacity: 1;
}

/* Mobile: many bullets wrap on several rows, so keep them small and well spaced from logo and button. */
@media (max-width: 639px) {
  :deep(.swiper-pagination-bullet) {
    width: 6px;
    height: 6px;
    margin: 3px 3px !important;
  }
}

</style>
