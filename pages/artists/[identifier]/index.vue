<!-- pages/artists/[identifier]/index.vue -->
<template>
  <div ref="pageEl">
    <LoadSpinner v-if="loading" />

    <section v-else-if="error" class="bg-night px-6 py-40 text-center font-montserrat text-red-300">
      Error loading artist data: {{ error.message }}
    </section>

    <section v-else-if="!artist" class="flex min-h-[70svh] flex-col items-center justify-center bg-night px-6 text-center">
      <h1 class="font-display text-5xl text-white">Artist not found</h1>
      <p class="mt-4 font-montserrat text-gray-300">This profile doesn't exist or is no longer available.</p>
      <NuxtLink to="/artists" class="mt-8 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark">
        See all artists
      </NuxtLink>
    </section>

    <template v-else>
      <!-- Hero: the artist's own cover, as backdrop and as the arched portrait -->
      <section class="artist-hero relative flex items-center overflow-hidden bg-night pb-24 pt-36 lg:min-h-[100svh] lg:pt-40">
        <div
            v-if="artist.cover"
            class="absolute inset-0 scale-110 bg-cover bg-center opacity-35 blur-2xl"
            :style="{ backgroundImage: `url('${artist.cover}')` }"
            aria-hidden="true"
        ></div>
        <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/80 to-night/50"></div>
        <span class="hero-glow pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full" aria-hidden="true"></span>

        <div class="container relative z-10 mx-auto grid items-center gap-14 px-6 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <p class="hero-fade mb-5 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
              <span class="h-px w-10 bg-primary"></span>
              {{ artistLabel(artist) }}
            </p>

            <h1 class="hero-fade font-display text-6xl font-normal leading-[0.98] text-white lg:text-8xl">
              {{ artist.stage_name }}
            </h1>
            <p v-if="artist.name && artist.name !== artist.stage_name" class="hero-fade mt-3 font-montserrat text-base text-gray-400">
              {{ artist.name }}
            </p>

            <div
                v-if="artist.resume"
                class="hero-fade resume mt-8 max-w-xl font-montserrat text-base leading-relaxed text-gray-300 lg:text-lg"
                v-html="artist.resume"
            ></div>

            <div class="hero-fade mt-10 flex flex-wrap items-center gap-4">
              <NuxtLink
                  to="/quote"
                  class="rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get your quote
              </NuxtLink>
              <a
                  :href="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <font-awesome-icon :icon="['fab', 'whatsapp']" />
                Ask on WhatsApp
              </a>
            </div>

            <div class="hero-fade mt-10">
              <Breadcrumbs :title="artist.stage_name" align="left" />
            </div>
          </div>

          <div v-if="artist.cover" class="hero-portrait relative mx-auto w-full max-w-sm lg:col-span-5 lg:mr-0 lg:max-w-md">
            <span class="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border border-primary/50" aria-hidden="true"></span>
            <div class="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/10 bg-white/5">
              <img :src="artist.cover" :alt="artist.stage_name" class="h-full w-full object-cover" fetchpriority="high" />
            </div>
          </div>
        </div>
      </section>

      <!-- Biography + booking -->
      <section class="bg-marble py-20 lg:py-28">
        <div class="container mx-auto grid gap-14 px-6 lg:grid-cols-12 lg:gap-20">
          <div class="lg:col-span-7">
            <h2 class="font-display text-4xl font-normal leading-tight text-night lg:text-5xl">The story</h2>
            <div class="bio mt-8 max-w-[68ch] font-montserrat text-base leading-[1.85] text-night/80" v-html="artist.biography"></div>
          </div>

          <aside class="lg:col-span-5">
            <div class="rounded-3xl bg-night p-8 text-white lg:sticky lg:top-28 lg:p-10">
              <h3 class="font-display text-3xl font-normal leading-tight">Book {{ artist.stage_name }}</h3>
              <p class="mt-3 font-montserrat text-sm leading-relaxed text-gray-300">
                Tell us the date and the place and we'll check availability.
              </p>

              <ul class="mt-8 space-y-3">
                <li v-for="c in contactLinks" :key="c.label">
                  <a
                      :href="c.href"
                      :target="c.external ? '_blank' : undefined"
                      rel="noopener noreferrer"
                      class="group flex items-center gap-4 rounded-2xl border border-white/10 px-5 py-4 font-montserrat text-sm font-bold transition-colors hover:border-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <font-awesome-icon :icon="c.icon" class="w-4 text-primary" />
                    {{ c.label }}
                  </a>
                </li>
              </ul>

              <div v-if="socialLinks.length" class="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span class="mr-1 font-montserrat text-sm text-gray-400">Follow</span>
                <a
                    v-for="s in socialLinks"
                    :key="s.href"
                    :href="s.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="s.label"
                    class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-primary hover:bg-primary"
                >
                  <font-awesome-icon :icon="s.icon" class="text-sm" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <!-- Videos: only when the artist has a YouTube playlist link -->
      <ArtistVideos v-if="playlistVideos.length" :videos="playlistVideos" />

      <!-- Gallery (only when the CRM has photos) -->
      <section v-if="artist.carousel?.length" :class="['bg-night pb-20 lg:pb-28', playlistVideos.length ? 'pt-0' : 'pt-20 lg:pt-28']">
        <div class="container mx-auto px-6">
          <h2 class="mb-10 font-display text-4xl font-normal text-white lg:text-5xl">On stage</h2>
          <ClientOnly>
            <PhotoGrid :item="artist" />
          </ClientOnly>
        </div>
      </section>

      <PageCta kicker="Like what you hear?" secondary-to="/artists" secondary-label="Meet the other artists">
        <template #title>Let's put {{ artist.stage_name }} <em class="text-primary">on your day.</em></template>
      </PageCta>

      <ArtistRelatedArtists :artists="relatedArtists" />
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useArtistService } from '~/api/services/artists'
import { useYoutubeService } from '~/api/services/youtube'
import PhotoGrid from '~/components/PhotoGrid.vue'

const route = useRoute()
const config = useRuntimeConfig()
const { getArtists } = useArtistService()
const pageEl = ref(null)

const { data: pageData, pending: loading, error } = await useAsyncData(
  `artist-${route.params.identifier}`,
  async () => {
    const all = await getArtists()
    const current = all.find((a) => a.identifier === route.params.identifier) ?? null
    return { artist: current, all }
  }
)

const artist = computed(() => pageData.value?.artist ?? null)

// Playlist id taken from the artist's `youtube_playlist` link (or, failing that, a playlist link in `youtube`).
const playlistId = computed(() => {
  const s = artist.value?.social ?? {}
  for (const link of [s.youtube_playlist, s.youtube]) {
    const id = link?.match(/[?&]list=([\w-]+)/)?.[1]
    if (id) return id
  }
  return null
})

const { getPlaylistVideos } = useYoutubeService()
const { data: playlistVideosData } = await useAsyncData(
  `artist-videos-${route.params.identifier}`,
  async () => (playlistId.value ? await getPlaylistVideos(playlistId.value) : []),
  { watch: [playlistId] }
)
const playlistVideos = computed(() => playlistVideosData.value ?? [])

// Up to 5 similar artists: same category first, then same type, then everyone else (by CRM order).
const relatedArtists = computed(() => {
  const current = artist.value
  if (!current) return []
  const score = (a) => (artistKey(a) === artistKey(current) ? 0 : a.type === current.type ? 1 : 2)
  return (pageData.value?.all ?? [])
    .filter((a) => a.identifier !== current.identifier)
    .sort((a, b) => score(a) - score(b) || a.order - b.order)
    .slice(0, 5)
})

if (artist.value) useArtistsSeo(artist.value, 'single')
watch(artist, (a) => { if (a) useArtistsSeo(a, 'single') })

const whatsappUrl = computed(() => `https://wa.me/${config.public.whatsApp_1}?text=Send%20Message%20to%20Start%20the%20Chat`)

const contactLinks = computed(() => {
  const list = [
    { label: 'Call us', icon: 'fa-solid fa-phone', href: `tel:${config.public.phone_1}` },
    { label: 'WhatsApp', icon: ['fab', 'whatsapp'], href: whatsappUrl.value, external: true },
    { label: 'Email', icon: 'fa-solid fa-envelope', href: `mailto:${config.public.mail}` },
  ]
  const site = artist.value?.contacts?.website
  if (site) list.push({ label: 'Artist website', icon: 'fa-solid fa-globe', href: site, external: true })
  return list
})

const socialLinks = computed(() => {
  const s = artist.value?.social ?? {}
  const out = []
  if (s.instagram) out.push({ label: 'Instagram', icon: ['fab', 'instagram'], href: s.instagram })
  if (s.facebook) out.push({ label: 'Facebook', icon: ['fab', 'facebook-f'], href: s.facebook })
  if (s.youtube) out.push({ label: 'YouTube', icon: ['fab', 'youtube'], href: s.youtube })
  return out
})

let ctx
onMounted(() => {
  if (!artist.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { $gsap } = useNuxtApp()
  ctx = $gsap.context(() => {
    const tl = $gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero-portrait', { y: 60, opacity: 0, duration: 1.1 }, 0)
      .from('.hero-fade', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.15)
  }, pageEl.value)
})
onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.hero-glow {
  background: radial-gradient(circle, rgb(220 39 81 / 0.3), transparent 70%);
}

.bio :deep(p) {
  margin-bottom: 1.4em;
}

.bio :deep(strong) {
  color: #0f0d14;
  font-weight: 700;
}

.resume :deep(p) + :deep(p) {
  margin-top: 1em;
}

.resume :deep(strong) {
  color: #fff;
  font-weight: 600;
}
</style>
