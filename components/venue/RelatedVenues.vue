<!-- components/venue/RelatedVenues.vue — "Discover other venues": a swiper of similar venues. -->
<template>
  <section v-if="venues.length" class="overflow-hidden bg-night py-20 lg:py-28">
    <div class="container mx-auto mb-12 flex flex-wrap items-end justify-between gap-6 px-6">
      <h2 class="max-w-xl font-display text-4xl font-normal leading-[1.05] text-white lg:text-6xl">
        Discover other venues
      </h2>
      <div class="flex gap-3">
        <button
            type="button"
            aria-label="Previous venues"
            class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            @click="swiper?.slidePrev()"
        >
          <font-awesome-icon icon="fa-solid fa-chevron-left" class="text-xs" />
        </button>
        <button
            type="button"
            aria-label="Next venues"
            class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            @click="swiper?.slideNext()"
        >
          <font-awesome-icon icon="fa-solid fa-chevron-right" class="text-xs" />
        </button>
      </div>
    </div>

    <div class="container mx-auto px-6">
      <Swiper
          :slides-per-view="1.3"
          :space-between="20"
          :breakpoints="{
            640: { slidesPerView: 2.2, spaceBetween: 24 },
            1024: { slidesPerView: 3.0, spaceBetween: 28 },
            1440: { slidesPerView: 3.6, spaceBetween: 32 },
          }"
          :touch-start-prevent-default="false"
          :touch-angle="30"
          :threshold="8"
          :grab-cursor="true"
          class="!overflow-visible"
          @swiper="(s) => (swiper = s)"
      >
        <SwiperSlide v-for="venue in venues" :key="venue.identifier">
          <NuxtLink
              :to="`/venues/${venue.identifier}`"
              draggable="false"
              class="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
                :src="venue.cover"
                :alt="venue.name"
                loading="lazy"
                draggable="false"
                class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-linear-to-t from-night via-night/40 to-night/10"></div>
            <span v-if="venue.city" class="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-night/40 px-4 py-1.5 font-montserrat text-xs font-bold text-white backdrop-blur-md">
              <font-awesome-icon icon="fa-solid fa-location-dot" class="text-[10px] text-primary" />
              {{ venue.city }}
            </span>
            <div class="absolute inset-x-0 bottom-0 flex flex-col items-center p-6 text-center">
              <img :src="venue.logo" :alt="`${venue.name} logo`" draggable="false" class="brightness-0 invert h-auto max-h-20 w-44 object-contain" />
            </div>
          </NuxtLink>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'

defineProps({
  venues: { type: Array, default: () => [] },
})

const swiper = ref(null)
</script>
