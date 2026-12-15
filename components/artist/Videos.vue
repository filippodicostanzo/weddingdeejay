<!-- components/artist/Videos.vue -->
<template>
  <section class="bg-night py-20 lg:py-28">
    <div class="container mx-auto px-6">
      <h2 class="mb-10 font-display text-4xl font-normal text-white lg:text-5xl">On video</h2>

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <button
            v-for="video in videos"
            :key="video.video_id"
            type="button"
            class="group relative block w-full overflow-hidden rounded-2xl bg-white/5 text-left transition-colors hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            @click="activeVideo = video"
        >
          <div class="relative aspect-video overflow-hidden">
            <img
                :src="`https://img.youtube.com/vi/${video.video_id}/hqdefault.jpg`"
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
          <p class="line-clamp-2 p-5 font-montserrat text-sm font-bold leading-snug text-white">{{ video.title }}</p>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <div
          v-if="activeVideo"
          class="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm lg:p-10"
          @click.self="activeVideo = null"
      >
        <button
            type="button"
            aria-label="Close"
            class="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
            @click="activeVideo = null"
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
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps({
  videos: { type: Array, required: true },
})

const activeVideo = ref(null)

const onKey = (e) => { if (e.key === 'Escape') activeVideo.value = null }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>
