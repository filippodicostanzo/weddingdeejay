<!-- pages/about.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="About us" image="/images/slider-01.webp" crumb="About" intro="Why couples trust us with their biggest night — two decades of weddings, a team of professional artists and a simple promise: your party, perfectly soundtracked.">
      <template #title>The wedding deejay <em class="text-primary">difference.</em></template>
    </PageHero>

    <!-- Numbers -->
    <section ref="statsSectionEl" class="relative bg-night py-20 lg:py-28">
      <div class="container mx-auto px-6">
        <div class="grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/10">
          <div class="flex items-end justify-center gap-6 md:px-8">
            <span class="font-display text-[6.5rem] leading-[0.8] text-primary lg:text-[9rem]">
              <span ref="yearsEl">20</span>+
            </span>
            <p class="max-w-[11rem] pb-3 font-montserrat text-sm leading-snug text-gray-400 lg:text-base">
              years of experience in weddings and events
            </p>
          </div>
          <div class="flex items-end justify-center gap-6 md:px-8">
            <span class="font-display text-[6.5rem] leading-[0.8] text-white lg:text-[9rem]">
              <span ref="eventsEl">100</span>+
            </span>
            <p class="max-w-[11rem] pb-3 font-montserrat text-sm leading-snug text-gray-400 lg:text-base">
              events every year, across Italy
            </p>
          </div>
        </div>
        <div class="mt-12 text-center">
          <a
              :href="config.public.linkInstagram"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 font-montserrat text-sm font-bold text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <font-awesome-icon :icon="['fab', 'instagram']" />
            See them on Instagram
          </a>
        </div>
      </div>
    </section>

    <!-- What sets us apart -->
    <section class="relative overflow-hidden bg-marble py-24 lg:py-36">
      <div class="container mx-auto px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary lg:text-xl">
            <span class="h-px w-10 bg-primary"></span>
            What sets us apart
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h2 ref="differenceHeadingEl" class="font-display text-5xl font-normal leading-[1.02] text-night lg:text-6xl">
            Why couples trust us with their <em class="text-primary">biggest night.</em>
          </h2>
        </div>

        <ul class="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li
              v-for="(item, i) in items"
              :key="item.title"
              class="about-item group rounded-3xl border border-night/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
          >
            <div class="flex items-start justify-between">
              <span class="flex h-[4.25rem] w-14 items-center justify-center rounded-t-full rounded-b-xl bg-night transition-colors duration-300 group-hover:bg-primary">
                <img :src="`/icons/${item.icon}`" :alt="item.title" class="h-7 w-7 brightness-0 invert opacity-90">
              </span>
              <span class="font-display text-3xl text-night/15">{{ pad(i + 1) }}</span>
            </div>
            <h3 class="mt-6 font-display text-3xl leading-tight text-night">{{ item.title }}</h3>
            <p class="mt-3 font-montserrat text-sm leading-relaxed text-gray-500">{{ item.description }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Press -->
    <section ref="pressEl" class="relative overflow-hidden bg-night py-24 lg:py-32">
      <span class="press-glow pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></span>
      <div class="container relative z-10 mx-auto px-6 text-center">
        <p class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          As featured in
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <ul class="mx-auto mt-10 grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          <li
              v-for="mention in pressMentions"
              :key="mention.name"
              class="press-item bg-night transition-colors duration-300 hover:bg-wine"
          >
            <a :href="mention.url" target="_blank" rel="noopener noreferrer" :aria-label="mention.name" class="flex min-h-[9rem] items-center justify-center px-6 py-10 opacity-60 transition-opacity duration-300 hover:opacity-100">
              <img :src="mention.logo" :alt="mention.name" :class="mention.cls" class="w-auto max-w-full object-contain brightness-0 invert" loading="lazy">
            </a>
          </li>
        </ul>
      </div>
    </section>

    <PageCta kicker="Let's talk" secondary-to="/services" secondary-label="Discover our services">
      <template #title>Ready to hear what <em class="text-primary">your night</em> could sound like?</template>
    </PageCta>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

useAboutSeo()

const config = useRuntimeConfig()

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
  { name: 'Vogue', url: 'https://www.vogue.com', logo: '/images/logo-vogue.svg', cls: 'h-8 lg:h-10' },
  { name: 'Style Me Pretty', url: 'https://www.stylemepretty.com', logo: '/images/logo-stylemepretty.svg', cls: 'h-10 lg:h-12' },
  { name: 'Carats & Cake', url: 'https://www.caratsandcake.com', logo: '/images/logo-caratscake.svg', cls: 'h-10 lg:h-12' },
]

const pad = (n) => String(n).padStart(2, '0')

const pageEl = ref(null)
const statsSectionEl = ref(null)
const yearsEl = ref(null)
const eventsEl = ref(null)
const differenceHeadingEl = ref(null)
const pressEl = ref(null)

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {

    // The two numbers count up once when they come into view.
    const counter = { years: 0, events: 0 }
    $ScrollTrigger.create({
      trigger: statsSectionEl.value,
      start: 'top 75%',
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

    const { play: playDifference } = useSplitReveal(differenceHeadingEl.value)
    $ScrollTrigger.create({
      trigger: differenceHeadingEl.value,
      start: 'top 85%',
      once: true,
      onEnter: () => playDifference(),
    })

    $gsap.utils.toArray('.about-item').forEach((el, i) => {
      $gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: (i % 3) * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    $gsap.from('.press-item', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: pressEl.value, start: 'top 75%', once: true },
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
.press-glow {
  background: radial-gradient(circle, rgb(220 39 81 / 0.14), transparent 65%);
}

</style>
