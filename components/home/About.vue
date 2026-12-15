<!-- components/home/About.vue -->
<template>
  <section ref="sectionEl" class="relative overflow-hidden bg-night py-24 lg:py-36">
    <!-- Faint 3D backdrop -->
    <div class="absolute inset-0 z-0 opacity-50">
      <ClientOnly>
        <LazyThreeFloatingGeometry :scroll-progress="visualProgress" />
      </ClientOnly>
    </div>
    <div class="pointer-events-none absolute inset-0 z-[1] bg-linear-to-t from-night via-night/45 to-night/65"></div>
    <div class="pointer-events-none absolute inset-0 z-[1] bg-linear-to-r from-night/85 via-night/20 to-night/40"></div>

    <div class="container relative z-10 mx-auto px-6">
      <div class="grid items-start gap-16 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-20 xl:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]">
        <!-- Heading + the number that matters -->
        <div class="lg:sticky lg:top-28">
          <p ref="kickerEl" class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            The wedding deejay difference
          </p>
          <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-6xl">
            Why couples trust us with their biggest night.
          </h2>

          <div ref="statEl" class="mt-10 space-y-6">
            <div class="flex items-end gap-5">
              <span class="font-display text-[5.5rem] leading-[0.8] text-primary lg:text-[6.25rem]">
                <span ref="yearsEl">20</span>+
              </span>
              <p class="max-w-[9rem] pb-2 font-montserrat text-sm leading-snug text-gray-400">
                years of experience in weddings and events
              </p>
            </div>

            <div class="border-t border-white/10 pt-6">
              <div class="flex items-end gap-5">
                <span class="font-display text-[5.5rem] leading-[0.8] text-white lg:text-[6.25rem]">
                  <span ref="eventsEl">100</span>+
                </span>
                <p class="max-w-[9rem] pb-2 font-montserrat text-sm leading-snug text-gray-400">
                  events every year, across Italy
                </p>
              </div>
              <a
                  :href="config.public.linkInstagram"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-5 inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 font-montserrat text-sm font-bold text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <font-awesome-icon :icon="['fab', 'instagram']" />
                See them on Instagram
              </a>
            </div>
          </div>
        </div>

        <!-- What sets us apart -->
        <div>
          <ul class="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            <li v-for="item in items" :key="item.title" class="about-item group border-t border-white/10 pt-8">
              <span class="badge flex h-[4.25rem] w-14 items-center justify-center rounded-t-full rounded-b-xl border border-white/15 bg-white/5 transition-colors duration-300 group-hover:border-primary group-hover:bg-primary/15">
                <img :src="`/icons/${item.icon}`" :alt="item.title" class="h-7 w-7 brightness-0 invert opacity-80 transition-opacity duration-300 group-hover:opacity-100">
              </span>
              <h3 class="mt-6 font-display text-3xl leading-tight text-white">{{ item.title }}</h3>
              <p class="mt-3 max-w-sm font-montserrat text-sm leading-relaxed text-gray-300">
                {{ item.description }}
              </p>
            </li>
          </ul>

          <div ref="pressEl" class="mt-20 border-t border-white/10 pt-10">
            <p class="font-montserrat text-sm text-gray-500">As featured in</p>
            <ul class="mt-5 flex flex-wrap items-center gap-y-3">
              <li v-for="mention in pressMentions" :key="mention.name" class="pr-10">
                <a :href="mention.url" target="_blank" rel="noopener noreferrer" :aria-label="mention.name" class="block opacity-60 transition-opacity hover:opacity-100">
                  <img :src="mention.logo" :alt="mention.name" :class="mention.cls" class="w-auto max-w-[16rem] object-contain brightness-0 invert" loading="lazy">
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const items = [
  { icon: 'dj.png', title: 'Professional DJs', description: 'Over 20 years of experience DJ\'ing in the wedding and events industry.' },
  { icon: 'sax.png', title: 'Live Musicians', description: 'Enrich your DJ experience by adding live musicians such as sax, percussion, electric violin and vocals.' },
  { icon: 'speaker.png', title: 'Premium Equipment', description: 'We use only top-of-the-line professional equipment: turntables, CDJs and controllers.' },
  { icon: 'music.png', title: 'International Repertoire', description: 'We are experts in all types of musical repertoires and possess a vast musical knowledge.' },
  { icon: 'disco-ball.png', title: 'Prime Locations', description: 'We work in all the top hotels and venues on the Amalfi Coast and throughout Italy.' },
  { icon: 'headphone.png', title: 'Real Support', description: 'We offer assistance in putting together the perfect custom playlist for your event.' },
]

const pressMentions = [
  { name: 'Brides', url: 'https://www.brides.com', logo: '/images/logo-brides.svg', cls: 'h-7 lg:h-8' },
  { name: 'Vogue', url: 'https://www.vogue.com', logo: '/images/logo-vogue.svg', cls: 'h-6 lg:h-8' },
  { name: 'Style Me Pretty', url: 'https://www.stylemepretty.com', logo: '/images/logo-stylemepretty.svg', cls: 'h-10 lg:h-12' },
  { name: 'Carats & Cake', url: 'https://www.caratsandcake.com', logo: '/images/logo-caratscake.svg', cls: 'h-8 lg:h-10' },
]

const config = useRuntimeConfig()

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const statEl = ref(null)
const yearsEl = ref(null)
const eventsEl = ref(null)
const pressEl = ref(null)
const visualProgress = ref(0)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    const { play: playHeading } = useSplitReveal(headingEl.value)
    $gsap.set(kickerEl.value, { opacity: 0, y: 16 })

    $ScrollTrigger.create({
      trigger: sectionEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        $gsap.to(kickerEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        playHeading({ delay: 0.15 })
      },
    })

    // The two numbers count up once when they come into view.
    const counter = { years: 0, events: 0 }
    $ScrollTrigger.create({
      trigger: statEl.value,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        $gsap.to(counter, {
          years: 20,
          events: 100,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            yearsEl.value.textContent = Math.round(counter.years)
            eventsEl.value.textContent = Math.round(counter.events)
          },
        })
      },
    })

    // Each item rises in as it reaches the viewport (one-off, never hides content afterwards).
    $gsap.utils.toArray('.about-item').forEach((el, i) => {
      $gsap.from(el, {
        y: 36,
        opacity: 0,
        duration: 0.7,
        delay: (i % 2) * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    $gsap.from(pressEl.value, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: pressEl.value, start: 'top 92%', once: true },
    })

    $ScrollTrigger.create({
      trigger: sectionEl.value,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        visualProgress.value = self.progress * 100
      },
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
