<!-- pages/venues/[identifier]/index.vue -->
<template>
  <div ref="pageEl">
    <LoadSpinner v-if="loading" />

    <section v-else-if="error" class="bg-night px-6 py-40 text-center font-montserrat text-red-300">
      Error loading venue data: {{ error.message }}
    </section>

    <section v-else-if="!venue" class="flex min-h-[70svh] flex-col items-center justify-center bg-night px-6 text-center">
      <h1 class="font-display text-5xl text-white">Venue not found</h1>
      <p class="mt-4 font-montserrat text-gray-300">This venue doesn't exist or is no longer available.</p>
      <NuxtLink to="/venues" class="mt-8 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark">
        See all venues
      </NuxtLink>
    </section>

    <template v-else>
      <!-- Hero: the venue's own cover, as backdrop and as the arched portrait -->
      <section class="venue-hero relative flex items-center overflow-hidden bg-night pb-24 pt-36 lg:min-h-[100svh] lg:pt-40">
        <div
            v-if="venue.cover"
            class="absolute inset-0 scale-110 bg-cover bg-center opacity-35 blur-2xl"
            :style="{ backgroundImage: `url('${venue.cover}')` }"
            aria-hidden="true"
        ></div>
        <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/80 to-night/50"></div>
        <span class="hero-glow pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full" aria-hidden="true"></span>

        <div class="container relative z-10 mx-auto grid items-center gap-14 px-6 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <p v-if="venue.city" class="hero-fade mb-5 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
              <span class="h-px w-10 bg-primary"></span>
              <font-awesome-icon icon="fa-solid fa-location-dot" class="text-xs" />
              {{ venue.city }}
            </p>

            <h1 class="hero-fade font-display text-6xl font-normal leading-[0.98] text-white lg:text-8xl">
              {{ venue.name }}
            </h1>

            <p v-if="excerpt" class="hero-fade mt-8 line-clamp-5 max-w-xl font-montserrat text-base leading-relaxed text-gray-300 lg:text-lg">
              {{ excerpt }}
            </p>

            <div class="hero-fade mt-10 flex flex-wrap items-center gap-4">
              <NuxtLink
                  to="/quote"
                  class="rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Get your quote
              </NuxtLink>
              <a
                  v-if="venue.url"
                  :href="venue.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <font-awesome-icon icon="fa-solid fa-play" class="text-xs" />
                View highlights video
              </a>
            </div>

            <div class="hero-fade mt-10">
              <Breadcrumbs :title="venue.name" align="left" />
            </div>
          </div>

          <div v-if="venue.cover" class="hero-portrait relative mx-auto w-full max-w-sm lg:col-span-5 lg:mr-0 lg:max-w-md">
            <span class="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border border-primary/50" aria-hidden="true"></span>
            <div class="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/10 bg-white/5">
              <img :src="venue.cover" :alt="venue.name" class="h-full w-full object-cover" fetchpriority="high" />
              <div class="absolute inset-0 bg-night/45"></div>
              <div v-if="venue.logo" class="absolute inset-0 flex items-center justify-center p-10">
                <img :src="venue.logo" :alt="`${venue.name} logo`" class="brightness-0 invert h-auto max-h-32 w-full max-w-[16rem] object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- About the venue + booking -->
      <section class="bg-marble py-20 lg:py-28">
        <div class="container mx-auto grid gap-14 px-6 lg:grid-cols-12 lg:gap-20">
          <div class="lg:col-span-7">
            <h2 class="font-display text-4xl font-normal leading-tight text-night lg:text-5xl">The venue</h2>
            <div class="bio mt-8 max-w-[68ch] font-montserrat text-base leading-[1.85] text-night/80" v-html="venue.description"></div>
          </div>

          <aside class="lg:col-span-5">
            <div class="rounded-3xl bg-night p-8 text-white lg:sticky lg:top-28 lg:p-10">
              <h3 class="font-display text-3xl font-normal leading-tight">Planning your day at {{ venue.name }}?</h3>
              <p class="mt-3 font-montserrat text-sm leading-relaxed text-gray-300">
                Tell us the date and we'll take care of music, sound and lighting.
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
            </div>
          </aside>
        </div>
      </section>

      <PageCta kicker="Love this location?" secondary-to="/venues" secondary-label="See all venues">
        <template #title>Let's make {{ venue.name }} <em class="text-primary">unforgettable.</em></template>
      </PageCta>

      <VenueRelatedVenues :venues="relatedVenues" />
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useVenueService } from '~/api/services/venues'

const route = useRoute()
const config = useRuntimeConfig()
const { getVenues } = useVenueService()
const pageEl = ref(null)

const { data: pageData, pending: loading, error } = await useAsyncData(
  `venue-${route.params.identifier}`,
  async () => {
    const all = await getVenues()
    const current = all.find((v) => v.identifier === route.params.identifier) ?? null
    return { venue: current, all }
  }
)

const venue = computed(() => pageData.value?.venue ?? null)
const excerpt = computed(() => (venue.value?.description ? htmlToText(venue.value.description) : ''))

// Up to 6 other venues: same city first, then everyone else (by CRM order).
const relatedVenues = computed(() => {
  const current = venue.value
  if (!current) return []
  const score = (v) => (v.city && v.city === current.city ? 0 : 1)
  return (pageData.value?.all ?? [])
    .filter((v) => v.identifier !== current.identifier)
    .sort((a, b) => score(a) - score(b) || a.order - b.order)
    .slice(0, 6)
})

if (venue.value) useVenuesSeo(venue.value, 'single')
watch(venue, (v) => { if (v) useVenuesSeo(v, 'single') })

const whatsappUrl = computed(() => `https://wa.me/${config.public.whatsApp_1}?text=Send%20Message%20to%20Start%20the%20Chat`)

const contactLinks = computed(() => [
  { label: 'Call us', icon: 'fa-solid fa-phone', href: `tel:${config.public.phone_1}` },
  { label: 'WhatsApp', icon: ['fab', 'whatsapp'], href: whatsappUrl.value, external: true },
  { label: 'Email', icon: 'fa-solid fa-envelope', href: `mailto:${config.public.mail}` },
])

let ctx
onMounted(() => {
  if (!venue.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
</style>
