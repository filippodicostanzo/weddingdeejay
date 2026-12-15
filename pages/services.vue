<!-- pages/services.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Services" image="/images/header-services.webp" crumb="Services" intro="DJs, live musicians and professional sound and lighting — one team, from the day before to the day after.">
      <template #title>Every part of <em class="text-primary">your soundtrack.</em></template>
      <ul class="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
        <li v-for="(chip, i) in chips" :key="chip.id">
          <a
              :href="`#${chip.id}`"
              class="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              @click.prevent="scrollTo(chip.id)"
          >
            <span class="text-primary transition-colors group-hover:text-white">{{ pad(i + 1) }}</span>
            {{ chip.label }}
          </a>
        </li>
      </ul>
    </PageHero>

    <!-- Core services -->
    <section class="relative bg-night">
      <article
          v-for="(service, i) in services"
          :id="service.key"
          :key="service.key"
          class="moment relative overflow-hidden py-20 lg:py-32"
          :class="i > 0 ? 'border-t border-white/10' : ''"
      >
        <span
            class="moment-number pointer-events-none absolute top-6 font-display text-[11rem] leading-none text-white/[0.04] lg:text-[22rem]"
            :class="i % 2 === 0 ? 'right-4 lg:right-12' : 'left-4 lg:left-12'"
            aria-hidden="true"
        >{{ pad(i + 1) }}</span>

        <div class="container relative z-10 mx-auto px-6">
          <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div class="lg:col-span-5" :class="i % 2 === 0 ? 'lg:order-1' : 'lg:order-2'">
              <div class="relative mx-auto max-w-md">
                <div class="moment-frame overflow-hidden rounded-t-[999px] rounded-b-3xl border border-white/15 bg-white/5 p-2">
                  <div class="overflow-hidden rounded-t-[999px] rounded-b-2xl">
                    <img :src="service.image" :alt="service.name" class="moment-img aspect-[3/4] w-full object-cover" loading="lazy" />
                  </div>
                </div>
                <span class="absolute -bottom-5 -right-3 flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-2xl shadow-primary/30 lg:-right-6 lg:h-28 lg:w-28">
                  <img :src="`/icons/${service.icon}`" :alt="service.name" class="h-10 w-10 brightness-0 invert lg:h-12 lg:w-12">
                </span>
              </div>
            </div>

            <div class="moment-copy lg:col-span-7" :class="i % 2 === 0 ? 'lg:order-2' : 'lg:order-1'">
              <p class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
                <span class="h-px w-10 bg-primary"></span>
                {{ service.kicker }}
              </p>
              <h2 class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">{{ service.name }}</h2>
              <p class="mt-6 max-w-xl font-montserrat text-base leading-relaxed text-gray-300">{{ service.description }}</p>
              <ul class="mt-6 flex max-w-xl flex-wrap gap-2">
                <li v-for="el in service.elements" :key="el" class="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-montserrat text-xs font-semibold text-gray-200">
                  {{ el }}
                </li>
              </ul>
              <div class="mt-8">
                <NuxtLink
                    to="/quote"
                    class="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Get your quote
                  <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>

    <!-- Trusted where it matters -->
    <section class="relative bg-night pb-20 lg:pb-32">
      <div class="container mx-auto px-6">
        <ul class="grid gap-6 lg:grid-cols-2">
          <li v-for="item in trust" :key="item.title" class="trust-card group relative isolate overflow-hidden rounded-3xl border border-white/10 p-8 lg:p-12">
            <div class="absolute inset-0 -z-10 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" :style="{ backgroundImage: `url(${item.image})` }"></div>
            <div class="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/80 to-night/50"></div>
            <p class="font-montserrat text-sm font-bold tracking-wide text-primary">{{ item.kicker }}</p>
            <h3 class="mt-3 font-display text-4xl leading-tight text-white lg:text-5xl">{{ item.title }}</h3>
            <p class="mt-4 max-w-md font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">{{ item.description }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Coverage: day before → day after -->
    <section id="coverage" class="relative overflow-hidden bg-marble py-24 lg:py-36">
      <div class="container mx-auto px-6">
        <div class="grid gap-16 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-24">
          <div class="lg:sticky lg:top-28 lg:self-start">
            <p class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
              <span class="h-px w-10 bg-primary"></span>
              Full coverage
            </p>
            <h2 class="font-display text-5xl font-normal leading-[1.02] text-night lg:text-6xl">
              The day before, the big day, <em class="text-primary">the day after.</em>
            </h2>
            <p class="mt-6 font-montserrat text-base leading-relaxed text-gray-500">
              We don't sell fixed tiers, and you don't have to book it all. Pick one moment or the
              whole weekend — the same team follows you from the welcome party to the farewell brunch.
            </p>
            <div class="mt-8 flex items-center gap-4 rounded-2xl bg-white p-5">
              <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-night text-primary">
                <font-awesome-icon icon="fa-solid fa-volume-high" class="text-xl" />
              </span>
              <p class="font-montserrat text-sm leading-relaxed text-gray-500">
                <strong class="text-secondary">Audio &amp; lighting included throughout</strong> — sized to your venue, from the first note to the last dance.
              </p>
            </div>
          </div>

          <div ref="timelineEl" class="relative">
            <div class="absolute bottom-2 left-6 top-2 w-px bg-night/15">
              <div ref="lineFillEl" class="h-full w-full origin-top scale-y-0 bg-primary"></div>
            </div>

            <div
                v-for="(stage, i) in stages"
                :key="stage.title"
                class="timeline-row relative pl-16 last:mb-0"
                :class="stage.aside ? 'mb-10' : 'mb-14'"
            >
              <div
                  class="absolute flex items-center justify-center rounded-full bg-marble font-montserrat font-bold"
                  :class="stage.aside
                    ? 'left-3.5 top-1.5 h-6 w-6 border border-gray-300 text-[11px] text-gray-500'
                    : 'left-2.5 top-1 h-8 w-8 border-2 border-primary text-sm text-primary'"
              >{{ i + 1 }}</div>

              <span class="mb-1 inline-block font-montserrat text-xs font-bold uppercase tracking-widest" :class="stage.aside ? 'text-gray-500' : 'text-primary'">
                {{ stage.tag }}
              </span>
              <h3 class="font-display font-normal" :class="stage.aside ? 'text-2xl italic text-gray-500 lg:text-3xl' : 'text-4xl text-night lg:text-5xl'">
                {{ stage.title }}
              </h3>
              <p class="mt-2 max-w-lg font-montserrat text-sm leading-relaxed text-gray-500 lg:text-base">{{ stage.description }}</p>
              <ul class="mt-4 flex flex-wrap gap-2">
                <li v-for="el in stage.elements" :key="el" class="rounded-full border border-gray-300 px-4 py-1.5 font-montserrat text-xs font-semibold text-gray-600">
                  {{ el }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Moments of the day (from the API) -->
    <section v-if="moments.length" class="relative bg-night py-24 lg:py-32">
      <div class="container mx-auto px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary lg:text-xl">
            <span class="h-px w-10 bg-primary"></span>
            On the wedding day
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 class="font-display text-4xl font-normal leading-[1.05] text-white lg:text-6xl">
            DJ sets for <em class="text-primary">every moment.</em>
          </h2>
        </div>

        <div v-if="loading" class="mt-16 flex min-h-[200px] items-center justify-center"><LoadSpinner /></div>
        <div v-else-if="error" class="mt-16 rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading services: {{ error.message }}
        </div>

        <ul v-else class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(moment, i) in moments" :id="slug(moment.name)" :key="moment.id" class="moment-card group">
            <NuxtLink to="/quote" class="block overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 hover:border-primary/60">
              <div class="relative aspect-[4/5] overflow-hidden">
                <img :src="moment.cover.url" :alt="displayName(moment.name)" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div class="absolute inset-0 bg-linear-to-t from-night via-night/40 to-transparent"></div>
                <span class="absolute left-5 top-4 font-display text-4xl text-primary">{{ pad(i + 1) }}</span>
              </div>
              <div class="p-6">
                <h3 class="font-display text-2xl leading-tight text-white">{{ displayName(moment.name) }}</h3>
                <p class="mt-3 line-clamp-4 font-montserrat text-sm leading-relaxed text-gray-400">{{ excerpt(moment.description) }}</p>
                <span class="mt-5 inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-white transition-colors group-hover:text-primary">
                  Request a quote
                  <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
                </span>
              </div>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <PageCta kicker="Let's build yours" text="Just the party? Just the ceremony? The whole weekend? We'll shape the DJs, live musicians and equipment around it." secondary-to="/livesets" secondary-label="Listen to our livesets">
      <template #title>Tell us the vibe. <em class="text-primary">We'll bring the rest.</em></template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useServiceService } from '~/api/services/services'

const { getSortedServices } = useServiceService()

const { data: servicesData, pending: loading, error } = await useAsyncData('services', () => getSortedServices())

useServicesSeo(servicesData.value ?? [])

// The API order doesn't follow the wedding timeline, so present moments chronologically.
const timeline = ['aperitif', 'dinner', 'afterdinner', 'party']

// The last slot isn't just "the" wedding party: the DJ can also play at the
// day-before / day-after events, pool parties, boat parties and so on.
const partyOverride = {
  name: 'DJ Set for Parties & Events',
  description: 'Not just the wedding night. Welcome party the day before, pool party, boat party, beach bonfire, farewell brunch or after-day celebration — wherever your weekend moves, our DJs set the mood.',
}
const moments = computed(() => {
  const rank = (s) => {
    const i = timeline.indexOf(s.identifier)
    return i === -1 ? timeline.length + s.order : i
  }
  return [...(servicesData.value ?? [])]
    .map((s) => (s.identifier === 'party' ? { ...s, ...partyOverride } : s))
    .sort((a, b) => rank(a) - rank(b))
})

const services = [
  {
    key: 'dj',
    kicker: 'Service 01',
    name: 'DJ',
    icon: 'dj.png',
    image: '/images/slide-01.webp',
    description: 'Twenty years of reading a crowd. From the first drink to the last song, our DJs mix every genre and era — modern hits, oldschool classics, international repertoire — and no request is too complicated.',
    elements: ['Welcome party', 'Aperitivo', 'Dinner background', 'After dinner', 'Full party set', 'MC & announcements', 'Custom playlist support'],
  },
  {
    key: 'live-musician',
    kicker: 'Service 02',
    name: 'Live Musician',
    icon: 'sax.png',
    image: '/images/slider-02.webp',
    description: 'Sax, electric violin, cello, percussion and vocals — live over the DJ set or solo for your ceremony and cocktail hour. Real instruments, perfectly timed, for the moments that should hit harder.',
    elements: ['Saxophone', 'Violin', 'Electric violin', 'Cello', 'Percussion', 'Vocals', 'String duo'],
  },
  {
    key: 'professional-equipment',
    kicker: 'Service 03',
    name: 'Professional Equipment',
    icon: 'speaker.png',
    image: '/images/slide-03.webp',
    description: 'Top-of-the-line sound and lighting sized to your venue — from an intimate terrace to a grand ballroom — with an audio technician on site and wireless mics ready the moment speeches begin.',
    elements: ['Turntables & CDJs', 'Premium sound system', 'Lighting design', 'Wireless microphones', 'Audio technician', 'Multi-area sound'],
  },
]

const trust = [
  {
    kicker: 'Exclusive venues',
    title: 'Trusted where it matters most.',
    image: '/images/header-venues.webp',
    description: 'We\'ve played — and keep playing — in the most exclusive venues on the Amalfi Coast and across Italy: cliffside villas, five-star resorts and private estates.',
  },
  {
    kicker: 'Celebrity guests',
    title: 'Sharing the stage with the best.',
    image: '/images/slide-05.webp',
    description: 'Exclusive events alongside John Legend, Justin Timberlake, Martin Taylor, Anderson .Paak, Ludacris, Kevin Hart and more — that same energy at your wedding.',
  },
]

const stages = [
  { title: 'Welcome Party', tag: 'The night before', aside: true, description: 'A relaxed DJ set or live acoustic duo for a welcome dinner, beach bonfire, or drinks with out-of-town guests — bookable entirely on its own.', elements: ['DJ set', 'Live acoustic duo', 'Welcome dinner', 'Beach party'] },
  { title: 'Ceremony', tag: 'The big day', description: 'Live strings or sax accompany your entrance and vows, a wireless microphone keeps readings clear for every guest, and we cue the processional and recessional down to the second.', elements: ['Violin', 'Cello', 'Saxophone', 'Ceremony microphone', 'DJ playback'] },
  { title: 'Aperitivo', tag: 'The big day', description: 'DJ layered with live violin or sax over a relaxed lounge set while guests mingle — sound covers every corner of the venue, terrace, garden or pool included.', elements: ['DJ + Violin', 'DJ + Sax', 'Roaming musician', 'Multi-area sound'] },
  { title: 'Dinner', tag: 'The big day', description: 'A curated background soundtrack that never fights conversation, an audio technician on site all evening, and a wireless mic ready for speeches and toasts.', elements: ['Background DJ set', 'Audio technician', 'Wireless mic', 'Live sax or violin'] },
  { title: 'Party', tag: 'The big day', description: 'A full DJ set built around your crowd, with live sax or electric violin on the biggest tracks, lighting that transforms the room, and an MC timing first dance, cake and last song.', elements: ['Full DJ set', 'DJ + Sax', 'Electric violin', 'Lighting design', 'MC'] },
  { title: 'Day After', tag: 'The morning after', aside: true, description: 'A poolside brunch, a relaxed lounge set, or one last gathering before everyone heads home — we keep the celebration going for as long as you want.', elements: ['Poolside DJ set', 'Brunch playlist', 'Farewell gathering'] },
]

const chips = [
  { id: 'dj', label: 'DJ' },
  { id: 'live-musician', label: 'Live Musician' },
  { id: 'professional-equipment', label: 'Equipment' },
  { id: 'coverage', label: 'Full Coverage' },
]

const slug = (name) => name.toLowerCase().replace(/\s+/g, '-')
const displayName = (name) => name.replace(/^dj\b/i, 'DJ')
const excerpt = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
const pad = (n) => String(n).padStart(2, '0')

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const { $lenis } = useNuxtApp()
  if ($lenis) $lenis.scrollTo(el, { offset: -20, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

const pageEl = ref(null)
const timelineEl = ref(null)
const lineFillEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {

    // Core services: arch frame reveals upward, image drifts, copy slides in.
    $gsap.utils.toArray('.moment').forEach((el) => {
      const frame = el.querySelector('.moment-frame')
      const img = el.querySelector('.moment-img')
      const copy = el.querySelector('.moment-copy')
      const num = el.querySelector('.moment-number')

      $gsap.from(frame, {
        clipPath: 'inset(100% 0% 0% 0% round 999px 999px 24px 24px)',
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 70%', once: true },
      })
      $gsap.from(copy.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: copy, start: 'top 78%', once: true },
      })
      $gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      $gsap.to(num, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })

    $gsap.from('.trust-card', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.trust-card', start: 'top 88%', once: true },
    })

    // Coverage timeline: the line fills as you scroll, rows slide in.
    $gsap.to(lineFillEl.value, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: timelineEl.value, start: 'top 70%', end: 'bottom 70%', scrub: true },
    })
    $gsap.utils.toArray('.timeline-row').forEach((row) => {
      $gsap.from(row, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 85%', once: true },
      })
    })

    $gsap.from('.moment-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.moment-card', start: 'top 88%', once: true },
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

