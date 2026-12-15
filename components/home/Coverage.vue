<!-- components/home/Coverage.vue -->
<template>
  <section ref="sectionEl" class="relative bg-marble py-24 lg:py-32">
    <div class="container mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary lg:text-xl">
          <span class="h-px w-10 bg-primary"></span>
          Not packages — one team
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-night lg:text-7xl">
          Before, during, and after the big day.
        </h2>
        <p ref="introEl" class="mt-5 font-montserrat text-base leading-relaxed text-gray-500 lg:text-lg">
          We don't sell fixed tiers, and you don't have to book it all. One team — DJs, live
          musicians, sound engineers and lighting designers — covers as much or as little as you
          need, from the welcome party the night before to brunch the morning after. Just the
          party? Just the ceremony? Tell us the vibe you want and we'll build the soundtrack, and
          the crew, around it.
        </p>
      </div>

      <!-- Timeline -->
      <div class="relative mx-auto mt-20 max-w-2xl">
        <div class="absolute left-6 top-2 bottom-2 w-px bg-gray-200">
          <div ref="lineFillEl" class="h-full w-full origin-top scale-y-0 bg-primary"></div>
        </div>

        <div
            v-for="(stage, i) in stages"
            :key="stage.title"
            class="timeline-row relative flex gap-6 pl-16 last:mb-0"
            :class="stage.aside ? 'mb-10' : 'mb-14'"
        >
          <div
              class="absolute flex items-center justify-center rounded-full bg-marble font-montserrat font-bold"
              :class="stage.aside
                ? 'left-3.5 top-1.5 h-6 w-6 border border-gray-300 text-[11px] text-gray-500'
                : 'left-2.5 top-1 h-8 w-8 border-2 border-primary text-sm text-primary'"
          >
            {{ i + 1 }}
          </div>

          <div>
            <span
                v-if="stage.tag"
                class="mb-1 inline-block font-montserrat text-xs font-bold uppercase tracking-widest"
                :class="stage.aside ? 'text-gray-500' : 'text-primary'"
            >
              {{ stage.tag }}
            </span>
            <h3
                class="font-display font-normal"
                :class="stage.aside
                  ? 'text-2xl italic text-gray-500 lg:text-3xl'
                  : 'text-4xl text-night lg:text-5xl'"
            >
              {{ stage.title }}
            </h3>
            <p
                class="mt-2 max-w-lg font-montserrat leading-relaxed"
                :class="stage.aside
                  ? 'text-sm text-gray-500'
                  : 'text-sm text-gray-500 lg:text-base'"
            >
              {{ stage.description }}
            </p>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                  v-for="el in stage.elements"
                  :key="el"
                  class="rounded-full font-montserrat text-xs font-semibold"
                  :class="stage.aside
                    ? 'border border-gray-200 px-3 py-1 text-gray-500'
                    : 'border border-gray-200 px-4 py-1.5 text-gray-600'"
              >
                {{ el }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Audio & lighting — always-on layer, not tied to one moment -->
      <div ref="equipmentEl" class="mx-auto mt-4 flex max-w-3xl flex-col items-center gap-6 rounded-3xl bg-white p-8 text-center lg:mt-8 lg:flex-row lg:gap-8 lg:p-10 lg:text-left">
        <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-night text-primary">
          <font-awesome-icon icon="fa-solid fa-volume-high" class="text-2xl" />
        </div>
        <div>
          <h3 class="font-montserrat text-xl font-black text-secondary">Plus: professional audio &amp; lighting</h3>
          <p class="mt-1 font-montserrat text-sm leading-relaxed text-gray-500">
            Sound and lighting systems sized to your venue, running from the first note to the
            last dance — not an extra for just the party.
          </p>
        </div>
      </div>

      <div class="mt-14 text-center">
        <NuxtLink to="/quote" class="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 font-montserrat text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-105 hover:bg-primary-dark">
          Get your custom quote
          <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const stages = [
  {
    title: 'Welcome Party',
    tag: 'The night before',
    aside: true,
    description: 'A relaxed DJ set or live acoustic duo for a welcome dinner, beach bonfire, or drinks with out-of-town guests — the perfect warm-up before the big day, bookable entirely on its own.',
    elements: ['DJ set', 'Live acoustic duo', 'Welcome dinner', 'Beach party'],
  },
  {
    title: 'Ceremony',
    description: 'Live strings or sax accompany your entrance and vows, a wireless microphone keeps the officiant and readings clear for every guest, and we cue the processional and recessional music down to the second — live or curated playback, whichever suits the venue.',
    elements: ['Violin', 'Cello', 'Saxophone', 'String duo', 'Ceremony microphone', 'DJ playback'],
  },
  {
    title: 'Aperitivo',
    description: 'DJ layered with live violin or sax over a relaxed lounge set while guests mingle — sound covers every corner of the venue, terrace, garden or pool included, not just wherever the DJ happens to be standing.',
    elements: ['DJ + Violin', 'DJ + Sax', 'Roaming musician', 'Multi-area sound'],
  },
  {
    title: 'Dinner',
    description: 'A curated background soundtrack that never fights conversation, an audio technician on-site for the whole evening, and a wireless microphone ready the moment speeches and toasts begin — with live sax or violin touches woven in on request.',
    elements: ['Background DJ set', 'Audio technician', 'Wireless mic for speeches', 'Live sax or violin'],
  },
  {
    title: 'Party',
    description: 'Full DJ set built around your crowd, with electric violin or sax joining live over the biggest tracks for moments that hit even harder, professional lighting that transforms the room, and an MC keeping the night\'s key moments — first dance, cake cutting, last song — timed perfectly.',
    elements: ['Full DJ set', 'DJ + Sax', 'DJ + Electric violin', 'Lighting design', 'MC & announcements', 'Dance floor'],
  },
  {
    title: 'Day After',
    tag: 'The morning after',
    aside: true,
    description: 'A poolside brunch, a relaxed lounge set, or one last gathering before everyone heads home — we keep the celebration going for as long as you want it to.',
    elements: ['Poolside DJ set', 'Brunch playlist', 'Farewell gathering'],
  },
]

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const introEl = ref(null)
const lineFillEl = ref(null)
const equipmentEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    $gsap.from([kickerEl.value, headingEl.value, introEl.value], {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: sectionEl.value, start: 'top 75%' },
    })

    $gsap.utils.toArray('.timeline-row').forEach((row) => {
      $gsap.from(row, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 82%' },
      })
    })

    $gsap.to(lineFillEl.value, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: lineFillEl.value.parentElement,
        start: 'top 60%',
        end: 'bottom 60%',
        scrub: 0.5,
      },
    })

    $gsap.from(equipmentEl.value, {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: equipmentEl.value, start: 'top 85%' },
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
