<!-- components/ReviewPhotos.vue — foto allegate a una recensione Google, con zoom (lightGallery) -->
<template>
  <div v-if="photos.length" :class="compact ? 'mt-4' : 'mt-5'">
    <ClientOnly>
      <Lightgallery :settings="{ speed: 400, plugins, selector: '.review-photo', download: false }">
        <div :class="compact ? 'flex gap-1.5' : 'grid grid-cols-3 gap-2'">
          <a
              v-for="(photo, i) in photos"
              :key="photo"
              :href="full(photo)"
              :data-src="full(photo)"
              data-sub-html=""
              :class="[
                'review-photo relative block overflow-hidden hover:cursor-zoom-in',
                compact ? 'h-20 w-20 shrink-0 rounded-xl sm:h-[100px] sm:w-[100px]' : 'aspect-square rounded-xl',
                { hidden: compact && i >= max },
              ]"
              :aria-label="`Open photo ${i + 1} of ${photos.length}`"
          >
            <img
                :src="thumb(photo)"
                :alt="`Photo ${i + 1} from ${author}'s review`"
                loading="lazy"
                referrerpolicy="no-referrer"
                class="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
            />
            <span
                v-if="compact && i === max - 1 && photos.length > max"
                class="absolute inset-0 flex items-center justify-center bg-night/60 font-montserrat text-xs font-bold text-white"
            >+{{ photos.length - max }}</span>
          </a>
        </div>
      </Lightgallery>
      <template #fallback>
        <div :class="compact ? 'flex gap-1.5' : 'grid grid-cols-3 gap-2'">
          <div
              v-for="(photo, i) in photos"
              :key="photo"
              :class="[compact ? 'h-20 w-20 shrink-0 rounded-xl sm:h-[100px] sm:w-[100px]' : 'aspect-square rounded-xl', 'overflow-hidden', { hidden: compact && i >= max }]"
          >
            <img :src="thumb(photo)" alt="" loading="lazy" referrerpolicy="no-referrer" class="h-full w-full object-cover" />
          </div>
        </div>
      </template>
    </ClientOnly>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import lgZoom from 'lightgallery/plugins/zoom'
import 'lightgallery/css/lightgallery.css'
import 'lightgallery/css/lg-zoom.css'

const Lightgallery = defineAsyncComponent(() => import('lightgallery/vue'))

const props = defineProps({
  review: { type: Object, required: true },
  /** Piccole anteprime in riga (es. carosello home) invece della griglia. */
  compact: { type: Boolean, default: false },
  /** Anteprime visibili in modalità compact; le altre restano nello zoom. */
  max: { type: Number, default: 4 }
})

const plugins = [lgZoom]
const author = computed(() => props.review.author_name || 'a guest')

const photos = computed(() => {
  const fromImages = (props.review.review_images ?? []).filter((i) => !i.type || i.type === 'photo').map((i) => i.url)
  return fromImages.length ? fromImages : (props.review.review_photos ?? [])
})

// Le immagini Google accettano il formato nel suffisso dell'URL (=k-no → originale)
const resize = (url, size) => url.replace(/=[^=/]*$/, `=${size}`)
const thumb = (url) => resize(url, 'w400-h400-c-k-no')
const full = (url) => resize(url, 'w1600-k-no')
</script>
