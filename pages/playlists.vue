<!-- pages/playlists.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Discover our" image="/images/header-playlists.webp" crumb="Playlists" intro="A taste of the music we love to play — from the ceremony to the last dance. Press play, then tell us which songs you want on yours.">
      <template #title>Playlists that <em class="text-primary">set the mood.</em></template>
    </PageHero>

    <!-- Playlists -->
    <section class="relative overflow-clip bg-night py-16 lg:py-24">
      <div class="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
        <div class="sticky top-0 h-screen max-h-[1100px] w-full">
          <ClientOnly>
            <LazyThreeSectionBackdrop variant="beams" />
          </ClientOnly>
        </div>
      </div>

      <div class="container relative z-10 mx-auto px-6">
        <LoadSpinner v-if="loading" />

        <div v-else-if="error" class="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading playlist data: {{ error.message }}
        </div>

        <div v-else-if="!playlistsData?.length" class="flex min-h-[200px] items-center justify-center text-center">
          <div>
            <p class="text-lg text-white">No playlists available at the moment.</p>
            <p class="mt-2 text-gray-400">Please check back later.</p>
          </div>
        </div>

        <ul v-else ref="gridEl" class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(playlist, i) in playlistsData" :key="playlist.id" class="playlist-card">
            <div class="overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-primary/50">
              <div class="flex items-center justify-between gap-4 px-6 py-5">
                <div class="flex items-center gap-4">
                  <span class="font-display text-3xl text-primary">{{ pad(i + 1) }}</span>
                  <h2 class="font-display text-2xl leading-tight text-white">{{ playlist.name }}</h2>
                </div>
                <a
                    :href="spotifyUrl(playlist.url)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
                    :aria-label="`Open ${playlist.name} on Spotify`"
                >
                  <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" class="text-[10px]" />
                </a>
              </div>
              <iframe
                  :src="playlist.url"
                  :title="playlist.name"
                  width="100%"
                  height="352"
                  frameborder="0"
                  allowtransparency="true"
                  allow="encrypted-media"
                  loading="lazy"
                  class="block"
              ></iframe>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <PageCta kicker="Your songs, your night" text="Tell us your must-plays and your do-not-plays — we take care of the rest." secondary-to="/livesets" secondary-label="Listen to our livesets">
      <template #title>We'll build the perfect playlist <em class="text-primary">with you.</em></template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'
import { usePlaylistService } from '~/api/services/playlists'

const { getSortedPlaylists } = usePlaylistService()

const { data: playlistsData, pending: loading, error } = await useAsyncData('playlists', () => getSortedPlaylists())

usePlaylistsSeo(playlistsData.value ?? [])

const pad = (n) => String(n).padStart(2, '0')
const spotifyUrl = (embedUrl) => embedUrl.replace('/embed/playlist/', '/playlist/')

const pageEl = ref(null)
const gridEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {

    $gsap.utils.toArray('.playlist-card').forEach((card, i) => {
      $gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: (i % 3) * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true },
      })
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

