<!-- components/artist/RelatedArtists.vue — "Discover the other artists": a swiper of similar artists. -->
<template>
  <section v-if="artists.length" class="overflow-hidden bg-night py-20 lg:py-28">
    <div class="container mx-auto mb-12 flex flex-wrap items-end justify-between gap-6 px-6">
      <h2 class="max-w-xl font-display text-4xl font-normal leading-[1.05] text-white lg:text-6xl">
        Discover the other artists
      </h2>
      <div class="flex gap-3">
        <button
            type="button"
            aria-label="Previous artists"
            class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            @click="swiper?.slidePrev()"
        >
          <font-awesome-icon icon="fa-solid fa-chevron-left" class="text-xs" />
        </button>
        <button
            type="button"
            aria-label="Next artists"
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
        <SwiperSlide v-for="artist in artists" :key="artist.identifier">
          <article class="group relative">
            <div class="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/10 bg-white/5">
              <img
                  v-if="artist.cover"
                  :src="artist.cover"
                  :alt="artist.stage_name"
                  loading="lazy"
                  draggable="false"
                  class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-linear-to-t from-night via-night/60 to-transparent"></div>
              <NuxtLink :to="`/artists/${artist.identifier}`" draggable="false" class="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white" :aria-label="artist.stage_name" />
              <div class="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-5 lg:p-6">
                <span class="font-montserrat text-sm font-bold text-primary">{{ artistLabel(artist) }}</span>
                <h3 class="mt-1 font-display text-3xl font-normal leading-none text-white lg:text-4xl">{{ artist.stage_name }}</h3>
                <p v-if="artist.resume" class="mt-2 line-clamp-3 font-montserrat text-sm leading-relaxed text-gray-300">
                  {{ htmlToText(artist.resume) }}
                </p>
              </div>
            </div>
          </article>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'

defineProps({
  artists: { type: Array, default: () => [] },
})

const swiper = ref(null)
</script>
