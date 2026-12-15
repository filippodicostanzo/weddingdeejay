<!-- pages/your-event.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="Your event" image="/images/slider-02.webp" crumb="Your Event" intro="No fixed tiers: we build your soundtrack moment by moment, from the welcome party to the farewell brunch.">
      <template #title>Make your wedding <em class="text-primary">unmistakably yours.</em></template>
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

    <!-- Journey: day before → day after -->
    <section id="journey" ref="journeyEl" class="relative overflow-hidden bg-night py-24 lg:py-32">
      <div class="container mx-auto px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            The whole weekend
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 ref="journeyHeadingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-6xl">
            From the day before <em class="text-primary">to the day after.</em>
          </h2>
          <p class="mt-5 font-montserrat text-base leading-relaxed text-gray-400">
            Book a single moment or the full weekend. Tap a moment to see how we'd soundtrack it.
          </p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-12">
          <!-- Stage rail -->
          <ol class="stage-rail flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0" role="tablist" aria-label="Moments of your wedding weekend">
            <li v-for="(stage, i) in stages" :key="stage.key" class="shrink-0 lg:shrink">
              <button
                  type="button"
                  role="tab"
                  :aria-selected="activeStage === i"
                  class="stage-tab group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  :class="activeStage === i ? 'border-primary bg-primary/15' : 'border-white/10 bg-white/5 hover:border-white/30'"
                  @click="selectStage(i)"
              >
                <span class="font-display text-2xl" :class="activeStage === i ? 'text-primary' : 'text-white/40'">{{ pad(i + 1) }}</span>
                <span>
                  <span class="block font-montserrat text-[11px] font-bold uppercase tracking-widest" :class="activeStage === i ? 'text-primary' : 'text-gray-500'">{{ stage.tag }}</span>
                  <span class="block whitespace-nowrap font-display text-xl text-white lg:whitespace-normal lg:text-2xl">{{ stage.title }}</span>
                </span>
              </button>
            </li>
          </ol>

          <!-- Active stage -->
          <div class="stage-panel relative isolate min-h-[28rem] overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <div class="stage-bg absolute inset-0 -z-10 bg-cover bg-center" :style="{ backgroundImage: `url(${current.image})` }"></div>
            <div class="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/80 to-night/40"></div>
            <div class="absolute inset-0 -z-10 bg-linear-to-r from-night/80 via-night/30 to-transparent"></div>

            <div ref="stageCopyEl" class="flex h-full min-h-[28rem] flex-col justify-end p-8 lg:p-12">
              <span class="font-montserrat text-xs font-bold uppercase tracking-widest text-primary">{{ current.tag }}</span>
              <h3 class="mt-2 font-display text-5xl font-normal leading-none text-white lg:text-6xl">{{ current.title }}</h3>
              <p class="mt-5 max-w-xl font-montserrat text-sm leading-relaxed text-gray-200 lg:text-base">{{ current.description }}</p>
              <ul class="mt-6 flex max-w-xl flex-wrap gap-2">
                <li v-for="el in current.elements" :key="el" class="rounded-full border border-white/20 bg-night/50 px-4 py-1.5 font-montserrat text-xs font-semibold text-white backdrop-blur-sm">
                  {{ el }}
                </li>
              </ul>

            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Support & video call -->
    <section id="support" ref="supportEl" class="relative overflow-hidden bg-marble py-24 lg:py-36">
      <div class="container mx-auto px-6">
        <div class="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:gap-20">
          <div>
            <p class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
              <span class="h-px w-10 bg-primary"></span>
              We're with you
            </p>
            <h2 ref="supportHeadingEl" class="font-display text-5xl font-normal leading-[1.02] text-night lg:text-6xl">
              Let's get to know each other <em class="text-primary">over a video call.</em>
            </h2>
            <p class="mt-6 max-w-xl font-montserrat text-base leading-relaxed text-gray-500">
              Planning a wedding from afar is easier when you can see a friendly face. We'll set up
              a video call to hear your story, your taste and your ideas — and help you shape the
              music for every moment, from the welcome party to the farewell brunch.
            </p>

            <ol class="support-steps mt-10 space-y-6">
              <li v-for="(step, i) in steps" :key="step.title" class="support-step flex gap-5">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-primary font-montserrat text-sm font-bold text-primary">{{ i + 1 }}</span>
                <div>
                  <h3 class="font-display text-2xl text-night">{{ step.title }}</h3>
                  <p class="mt-1 font-montserrat text-sm leading-relaxed text-gray-500">{{ step.description }}</p>
                </div>
              </li>
            </ol>

            <div class="mt-10 flex flex-wrap items-center gap-4">
              <NuxtLink
                  to="/quote"
                  class="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Get your quote
                <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
              </NuxtLink>
              <NuxtLink to="/contacts" class="font-montserrat text-sm font-bold text-night transition-colors hover:text-primary">
                Or write to us directly
              </NuxtLink>
            </div>
          </div>

          <!-- Support card -->
          <div class="support-card relative">
            <div class="overflow-hidden rounded-3xl bg-night p-8 text-white shadow-2xl shadow-night/30 lg:p-10">
              <span class="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                <font-awesome-icon icon="fa-solid fa-video" class="text-2xl" />
              </span>
              <h3 class="mt-6 font-display text-3xl leading-tight">A real conversation, <em class="text-primary">not a form.</em></h3>
              <ul class="mt-6 space-y-4">
                <li v-for="point in supportPoints" :key="point" class="flex gap-3 font-montserrat text-sm leading-relaxed text-gray-300">
                  <font-awesome-icon icon="fa-solid fa-check" class="mt-1 shrink-0 text-xs text-primary" />
                  {{ point }}
                </li>
              </ul>
            </div>
            <span class="pointer-events-none absolute -bottom-6 -right-6 -z-10 h-40 w-40 rounded-full bg-primary/20 blur-2xl" aria-hidden="true"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- Unique details -->
    <section id="details" class="relative bg-night py-24 lg:py-32">
      <div class="container mx-auto px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            The little things
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 ref="detailsHeadingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-6xl">
            The details that <em class="text-primary">make it yours.</em>
          </h2>
        </div>

        <ul class="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(detail, i) in details" :key="detail.title" class="detail-item group bg-night p-8 transition-colors duration-300 hover:bg-wine lg:p-10">
            <span class="font-display text-4xl text-primary/60 transition-colors group-hover:text-primary">{{ pad(i + 1) }}</span>
            <h3 class="mt-4 font-display text-2xl leading-tight text-white lg:text-3xl">{{ detail.title }}</h3>
            <p class="mt-3 font-montserrat text-sm leading-relaxed text-gray-400">{{ detail.description }}</p>
          </li>
        </ul>
      </div>
    </section>

    <PageCta kicker="Tell us the vibe" text="We'll build the soundtrack, and the crew, around it." secondary-to="/artists" secondary-label="Meet the artists">
      <template #title>Just the party? Just the ceremony? <em class="text-primary">The whole weekend?</em></template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from 'vue'

useYourEventSeo()

const stages = [
  {
    key: 'welcome', tag: 'The night before', title: 'Welcome Party', image: '/images/header-showcase.webp',
    description: 'A relaxed DJ set or live acoustic duo for a welcome dinner, beach bonfire or drinks with out-of-town guests — the perfect warm-up, bookable entirely on its own.',
    elements: ['DJ set', 'Live acoustic duo', 'Welcome dinner', 'Beach party'],
  },
  {
    key: 'ceremony', tag: 'The big day', title: 'Ceremony', image: '/images/slider-01.webp',
    description: 'Live strings or sax accompany your entrance and vows, a wireless microphone keeps every reading clear, and we cue the processional and recessional down to the second.',
    elements: ['Violin', 'Cello', 'Saxophone', 'String duo', 'Ceremony microphone', 'DJ playback'],
  },
  {
    key: 'aperitivo', tag: 'The big day', title: 'Aperitivo', image: '/images/slide-03.webp',
    description: 'DJ layered with live violin or sax over a relaxed lounge set while guests mingle — sound covers every corner of the venue, terrace, garden or pool included.',
    elements: ['DJ + Violin', 'DJ + Sax', 'Roaming musician', 'Multi-area sound'],
  },
  {
    key: 'dinner', tag: 'The big day', title: 'Dinner', image: '/images/header-venues.webp',
    description: 'A curated background soundtrack that never fights conversation, an audio technician on site all evening and a wireless mic ready for speeches and toasts.',
    elements: ['Background DJ set', 'Audio technician', 'Wireless mic', 'Live sax or violin'],
  },
  {
    key: 'party', tag: 'The big day', title: 'Party', image: '/images/slide-01.webp',
    description: 'A full DJ set built around your crowd, with live sax, electric violin or percussion on the biggest tracks, lighting that transforms the room and an MC timing first dance, cake and last song.',
    elements: ['Full DJ set', 'DJ + Sax', 'Electric violin', 'Percussion', 'Lighting design', 'MC'],
  },
  {
    key: 'after', tag: 'The morning after', title: 'Day After', image: '/images/slide-05.webp',
    description: 'A poolside brunch, a relaxed lounge set or one last gathering before everyone heads home — we keep the celebration going for as long as you want.',
    elements: ['Poolside DJ set', 'Brunch playlist', 'Farewell gathering'],
  },
]

const steps = [
  { title: 'Tell us your story', description: 'Share the date, the venue and the vibe you have in mind — even if it\'s still a rough idea.' },
  { title: 'Meet on a video call', description: 'We get to know you, listen to your taste and walk through every moment of your weekend.' },
  { title: 'Get your custom plan', description: 'DJs, live musicians, sound and lighting, shaped around your day, with a clear quote.' },
  { title: 'We\'re beside you to the end', description: 'Playlist help, timings with your planner, and the same team from the first note to the last.' },
]

const supportPoints = [
  'Help building the perfect custom playlist',
  'Advice on which artists suit each moment',
  'Timings coordinated with your planner and venue',
  'Answers to every question, before and after you book',
]

const details = [
  { title: 'Your playlist, your rules', description: 'Send us your must-plays and do-not-plays — we help you shape a custom playlist for every moment.' },
  { title: 'Timing down to the second', description: 'Processional, first dance, cake cutting, last song: we cue every key moment with your planner.' },
  { title: 'Sound for every corner', description: 'Terrace, garden or pool — multi-area sound keeps the music with your guests, not just by the DJ.' },
  { title: 'Wireless mics, ready', description: 'For vows, readings, speeches and toasts, with an audio technician on site to keep it flawless.' },
  { title: 'Lighting that sets the scene', description: 'From warm ambience at dinner to full dance-floor drama, lighting designed around your venue.' },
  { title: 'One team, all weekend', description: 'The same crew follows you from the welcome party to the farewell brunch — no handovers, no surprises.' },
]

const chips = [
  { id: 'journey', label: 'The weekend' },
  { id: 'support', label: 'Video call' },
  { id: 'details', label: 'The details' },
]

const pad = (n) => String(n).padStart(2, '0')

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const { $lenis } = useNuxtApp()
  if ($lenis) $lenis.scrollTo(el, { offset: -20, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

// ----- Journey -----
const activeStage = ref(2)
const current = computed(() => stages[activeStage.value])
const stageCopyEl = ref(null)

const selectStage = async (i) => {
  if (i === activeStage.value) return
  activeStage.value = i
  await nextTick()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { $gsap } = useNuxtApp()
  $gsap.fromTo(stageCopyEl.value.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out', overwrite: true })
  $gsap.fromTo('.stage-bg', { scale: 1.12, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out', overwrite: true })
}

// ----- Motion -----
const pageEl = ref(null)
const journeyEl = ref(null)
const journeyHeadingEl = ref(null)
const supportEl = ref(null)
const supportHeadingEl = ref(null)
const detailsHeadingEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {

    // Section headings
    ;[journeyHeadingEl.value, supportHeadingEl.value, detailsHeadingEl.value].forEach((el) => {
      const { play } = useSplitReveal(el)
      $ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => play() })
    })

    $gsap.from('.stage-tab', {
      x: -30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.stage-rail', start: 'top 85%', once: true },
    })
    $gsap.from('.stage-panel', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.stage-panel', start: 'top 88%', once: true },
    })

    $gsap.from('.support-step', {
      x: -30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.support-steps', start: 'top 85%', once: true },
    })
    $gsap.from('.support-card', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.support-card', start: 'top 88%', once: true },
    })

    $gsap.from('.detail-item', {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.detail-item', start: 'top 90%', once: true },
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
.stage-rail {
  scrollbar-width: none;
}

.stage-rail::-webkit-scrollbar {
  display: none;
}
</style>
