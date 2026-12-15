<!-- components/home/Services.vue -->
<template>
  <section id="services" ref="sectionEl" class="relative bg-night">
    <!-- ============ Desktop: pinned horizontal track ============ -->
    <div ref="pinEl" class="relative hidden overflow-hidden lg:block">
      <div class="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-end justify-between px-6">
        <div class="container mx-auto flex items-start justify-between">
          <div class="pointer-events-auto max-w-xl pt-28">
            <p ref="kickerDesktopEl" class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
              <span class="h-px w-10 bg-primary"></span>
              What we bring
            </p>
            <h2 ref="headingDesktopEl" class="font-display text-5xl font-normal leading-[1.02] text-white xl:text-6xl">
              Every part of<br /><em class="text-primary">your soundtrack.</em>
            </h2>
          </div>
          <div class="pointer-events-auto flex flex-col items-end">
            <div class="disco-wrap h-72 w-64 xl:h-80 xl:w-72">
              <ClientOnly>
                <LazyThreeDiscoBall :scroll-progress="progressPercent" />
              </ClientOnly>
            </div>
            <div class="mt-6 text-right">
              <div class="font-display text-7xl leading-none text-primary">
                {{ pad(activeIndex + 1) }}
                <span class="text-2xl font-medium text-white/30"> / {{ pad(services.length) }}</span>
              </div>
              <div class="ml-auto mt-4 h-px w-32 overflow-hidden bg-white/15">
                <div class="h-full bg-primary transition-[width] duration-150" :style="{ width: progressPercent + '%' }"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref="trackEl" class="flex h-screen w-max">
        <article
            v-for="(service, i) in services"
            :key="service.key"
            class="panel relative h-full w-screen shrink-0 overflow-hidden bg-night"
        >
          <div
              class="absolute inset-0 transition-transform duration-700 ease-out"
              :class="[service.imageFit === 'contain' ? 'bg-contain bg-no-repeat' : 'bg-cover', i === activeIndex ? 'scale-105' : 'scale-100']"
              :style="{ backgroundImage: `url(${service.image})`, backgroundPosition: 'center' }"
          ></div>
          <div class="absolute inset-0 bg-linear-to-t from-secondary via-secondary/60 to-secondary/20"></div>
          <div class="absolute inset-y-0 left-0 w-px bg-primary/40"></div>

          <div class="panel-content relative z-10 flex h-full flex-col justify-end px-16 pb-20 xl:px-24">
            <span class="font-montserrat text-2xl font-bold text-primary">{{ pad(i + 1) }}</span>
            <h3 class="panel-title mt-2 max-w-xl font-display text-6xl font-normal leading-none text-white xl:text-7xl">
              {{ service.name }}
            </h3>
            <p class="mt-5 max-w-md font-montserrat text-sm leading-relaxed text-gray-300 xl:text-base">
              {{ service.description }}
            </p>
            <NuxtLink
                to="/quote"
                class="mt-6 inline-flex w-fit items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-white transition-colors hover:text-primary"
            >
              Get your quote
              <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>

    <!-- ============ Mobile / tablet: vertical stack ============ -->
    <div class="px-6 py-20 lg:hidden">
      <div class="mx-auto mb-6 h-48 w-48">
        <ClientOnly>
          <LazyThreeDiscoBall :scroll-progress="progressPercent" />
        </ClientOnly>
      </div>
      <p ref="kickerMobileEl" class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
        <span class="h-px w-8 bg-primary"></span>
        What we bring
      </p>
      <h2 ref="headingMobileEl" class="mb-10 font-display text-5xl font-normal leading-[1.02] text-white sm:text-4xl">
        Every part of<br /><em class="text-primary">your soundtrack.</em>
      </h2>

      <div class="space-y-6">
        <article
            v-for="(service, i) in services"
            :key="service.key"
            class="reveal-card relative h-[65vh] min-h-[420px] overflow-hidden rounded-2xl bg-night"
        >
          <div
              class="absolute inset-0"
              :class="service.imageFit === 'contain' ? 'bg-contain bg-no-repeat' : 'bg-cover'"
              :style="{ backgroundImage: `url(${service.image})`, backgroundPosition: 'center' }"
          ></div>
          <div class="absolute inset-0 bg-linear-to-t from-secondary via-secondary/50 to-secondary/10"></div>
          <div class="relative z-10 flex h-full flex-col justify-end p-8">
            <span class="font-montserrat text-xl font-bold text-primary">{{ pad(i + 1) }}</span>
            <h3 class="mt-2 font-display text-5xl font-normal leading-none text-white">{{ service.name }}</h3>
            <p class="mt-4 font-montserrat text-sm leading-relaxed text-gray-300">
              {{ service.description }}
            </p>
            <NuxtLink
                to="/quote"
                class="mt-5 inline-flex w-fit items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-white"
            >
              Get your quote
              <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
            </NuxtLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const services = [
  {
    key: 'dj',
    name: 'DJ',
    image: '/images/slide-01.webp',
    description: 'Twenty years of reading a crowd. From the first drink to the last song, we mix every genre and era to keep the floor full and the night moving.',
  },
  {
    key: 'live-musician',
    name: 'Live Musician',
    image: '/images/slider-02.webp',
    description: 'Sax, violin, cello, percussion and vocals — live over the DJ set or solo for your ceremony and cocktail hour. Real instruments, perfectly timed.',
  },
  {
    key: 'premium-equipment',
    name: 'Premium Equipment',
    image: '/images/slide-03.webp',
    description: 'Professional sound and lighting sized to your venue — from an intimate terrace to a grand ballroom, with wireless mics ready the moment speeches begin.',
  },
  {
    key: 'exclusive-venues',
    name: 'Exclusive Venues',
    image: '/images/header-venues.webp',
    description: 'We\'ve played — and keep playing — in the most exclusive venues on the Amalfi Coast and across Italy: cliffside villas, five-star resorts, private estates. A trusted name where it matters most.',
  },
  {
    key: 'celebrity-guests',
    name: 'Celebrity Guests',
    image: '/images/slide-05.webp',
    description: 'We\'ve taken part in exclusive events alongside John Legend, Justin Timberlake, Martin Taylor, Anderson .Paak, Ludacris, Kevin Hart and more — bringing that same energy and professionalism to your wedding.',
  },
]

const sectionEl = ref(null)
const pinEl = ref(null)
const trackEl = ref(null)
const activeIndex = ref(0)
const progressPercent = ref(0)

const kickerDesktopEl = ref(null)
const headingDesktopEl = ref(null)
const kickerMobileEl = ref(null)
const headingMobileEl = ref(null)

const pad = (n) => String(n).padStart(2, '0')

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  ctx = $gsap.context(() => {
    ;[
      { kicker: kickerDesktopEl.value, heading: headingDesktopEl.value },
      { kicker: kickerMobileEl.value, heading: headingMobileEl.value },
    ].forEach(({ kicker, heading }) => {
      if (!heading || prefersReducedMotion) return

      const { play } = useSplitReveal(heading)
      $gsap.set(kicker, { opacity: 0, y: 16 })

      $ScrollTrigger.create({
        trigger: sectionEl.value,
        start: 'top 70%',
        once: true,
        onEnter: () => {
          $gsap.to(kicker, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
          play({ delay: 0.15 })
        },
      })
    })

    $gsap.utils.toArray('.reveal-card').forEach((card) => {
      if (prefersReducedMotion) return
      $gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%' },
      })
    })

    if (prefersReducedMotion || !pinEl.value || !trackEl.value) return

    $ScrollTrigger.matchMedia({
      '(min-width: 1024px)': () => {
        const panels = trackEl.value.querySelectorAll('.panel')
        const contents = trackEl.value.querySelectorAll('.panel-content')
        contents.forEach((el, idx) => { el.style.opacity = idx === 0 ? 1 : 0 })
        const scrollLength = () => trackEl.value.scrollWidth - window.innerWidth

        const tween = $gsap.to(trackEl.value, {
          x: () => -scrollLength(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl.value,
            start: 'top top',
            end: () => '+=' + scrollLength(),
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progressPercent.value = self.progress * 100
              const pos = self.progress * (panels.length - 1)
              activeIndex.value = Math.min(panels.length - 1, Math.round(pos))
              // Text only exists near its own panel's centre, so it never slides
              // through the fixed heading while the track is in motion.
              contents.forEach((el, idx) => {
                const d = idx - pos
                el.style.opacity = Math.max(0, 1 - Math.abs(d) * 2.2)
                el.style.transform = `translateX(${d * 60}px)`
              })
            },
          },
        })

        return () => tween.scrollTrigger?.kill()
      },
    })
  }, sectionEl.value)
})

// Give the newly-active panel's title a little pop as it takes over — cheap
// per-index tween (not SplitText) since this can fire many times per scroll.
watch(activeIndex, (i) => {
  const { $gsap } = useNuxtApp()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const titles = document.querySelectorAll('.panel-title')
  const title = titles[i]
  if (!title) return
  $gsap.fromTo(title, { opacity: 0.4, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
/* Soft fade at the canvas bottom so sparkles never end on a hard edge. */
.disco-wrap {
  -webkit-mask-image: linear-gradient(to bottom, #000 86%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 86%, transparent 100%);
}

@media (prefers-reduced-motion: reduce) {
  .reveal-card {
    opacity: 1;
    transform: none;
  }
}
</style>
