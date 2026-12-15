<!-- components/home/Hero.vue -->
<template>
  <section ref="heroEl" class="hero relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-night">
    <!-- Warm light behind the arch -->
    <div class="pointer-events-none absolute inset-0 hero-glow"></div>

    <!-- The arch: video window that opens on load and floods the screen on scroll -->
    <div ref="archEl" class="hero-arch absolute z-0 overflow-hidden">
      <video
          ref="videoEl"
          class="h-full w-full object-cover"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          poster="/images/video-placeholder.webp"
      >
        <!-- The source is chosen in onMounted: a lighter file for phones / data saver, HD for desktop. -->
      </video>
      <div class="absolute inset-0 bg-linear-to-t from-night/70 via-transparent to-night/10"></div>
    </div>

    <!-- Headline sits across the arch edge -->
    <div class="relative z-10 flex h-full flex-col justify-end px-6 pb-24 pt-32 lg:pb-20">
      <div class="container mx-auto">
        <h1 ref="titleEl" class="font-display text-[19vw] leading-[0.84] tracking-tight text-white sm:text-[15vw] lg:text-[11.5vw] xl:text-[10.5vw]">
          <span class="hero-line block overflow-hidden">
            <span class="hero-line-inner block">We create</span>
          </span>
          <span class="hero-line hero-line--offset block overflow-hidden">
            <span class="hero-line-inner block italic text-primary">the night.</span>
          </span>
        </h1>

        <div class="mt-10 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <p ref="subEl" class="max-w-sm font-montserrat text-base leading-relaxed text-white/75">
            DJs, live musicians and full production for weddings on the Amalfi Coast and across Italy. Twenty years, one team.
          </p>

          <div ref="ctaEl" class="flex flex-wrap items-center gap-4">
            <NuxtLink
                to="/quote"
                class="inline-flex items-center rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get your quote
            </NuxtLink>
            <NuxtLink
                to="/showcase"
                class="group inline-flex items-center gap-3 rounded-full border border-white/40 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-night focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <font-awesome-icon icon="fa-solid fa-play" class="text-xs" />
              Watch showcase
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <button
        ref="scrollCueEl"
        type="button"
        aria-label="Scroll to content"
        class="absolute bottom-6 right-6 z-10 hidden h-12 w-px overflow-hidden bg-white/25 lg:block"
        @click="scrollToNext"
    >
      <span class="scroll-line-runner absolute inset-x-0 top-0 h-1/2 bg-primary"></span>
    </button>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const heroEl = ref(null)
// The placeholder (shown until the video plays) is requested first, ahead of the video itself,
// so phones see the arch immediately instead of an empty frame.
useHead({
  link: [{ rel: 'preload', as: 'image', href: '/images/video-placeholder.webp', type: 'image/webp', fetchpriority: 'high' }],
})

const videoEl = ref(null)
const archEl = ref(null)
const titleEl = ref(null)
const subEl = ref(null)
const ctaEl = ref(null)
const scrollCueEl = ref(null)

const loaderDone = useState('loaderDone', () => false)

let ctx

const scrollToNext = () => {
  heroEl.value?.nextElementSibling?.scrollIntoView({ behavior: 'smooth' })
}

// Hero video: 4 MB (640x360) on phones and with data saver, 12 MB (1280x720) elsewhere.
// Mobile browsers only autoplay a video that is muted AND inline, and Vue does not reliably reflect
// the `muted` attribute onto the element, so both are forced here before playing. If the browser still
// refuses (iOS low-power mode, data saver…) playback is retried on the first touch / scroll / click.
const pickVideo = () => {
  const video = videoEl.value
  if (!video) return

  video.muted = true
  video.defaultMuted = true
  video.loop = true
  video.setAttribute('muted', '')
  video.setAttribute('playsinline', '')
  video.setAttribute('webkit-playsinline', '')

  const saveData = navigator.connection?.saveData === true
  const small = window.matchMedia('(max-width: 767px)').matches || saveData
  video.src = small ? '/videos/video-sd.mp4' : '/videos/video-hd.mp4'
  video.load()

  const tryPlay = () => video.play().then(() => true).catch(() => false)

  tryPlay().then((started) => {
    if (started) return
    const retry = async () => {
      if (await tryPlay()) {
        ;['touchstart', 'pointerdown', 'click', 'scroll', 'keydown'].forEach((e) => window.removeEventListener(e, retry))
      }
    }
    ;['touchstart', 'pointerdown', 'click', 'scroll', 'keydown'].forEach((e) =>
      window.addEventListener(e, retry, { passive: true })
    )
    // Also when the tab becomes visible again (the browser may pause it in the background).
    document.addEventListener('visibilitychange', () => { if (!document.hidden && video.paused) tryPlay() })
  })
}

onMounted(() => {
  pickVideo()
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  ctx = $gsap.context(() => {
    if (reduce) return

    const lines = titleEl.value.querySelectorAll('.hero-line-inner')
    $gsap.set(lines, { yPercent: 140 })
    $gsap.set([subEl.value, ctaEl.value, scrollCueEl.value], { opacity: 0, y: 20 })
    $gsap.set(archEl.value, { clipPath: 'inset(100% 0% 0% 0%)' })

    // One orchestrated moment: the arch opens upward, then the headline rises.
    const intro = $gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    intro
        .to(archEl.value, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.out' }, 0.1)
        .to(lines, { yPercent: 0, duration: 1.1, stagger: 0.14 }, 0.7)
        .to([subEl.value, ctaEl.value, scrollCueEl.value], { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 1.4)

    // Hold the opening until the page loader has lifted.
    watch(loaderDone, (done) => { if (done) intro.play() }, { immediate: true })

    // Scroll: the arch expands until the window fills the screen.
    $ScrollTrigger.matchMedia({
      '(min-width: 1024px)': () => {
        $gsap.to(archEl.value, {
          '--arch-left': '0%',
          '--arch-width': '100%',
          '--arch-top': '0%',
          '--arch-radius': '0px',
          ease: 'none',
          scrollTrigger: { trigger: heroEl.value, start: 'top top', end: '+=70%', scrub: true },
        })
      },
    })

    $gsap.to(titleEl.value, {
      yPercent: -20,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: heroEl.value, start: '30% top', end: 'bottom top', scrub: true },
    })
  }, heroEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<style scoped>
/* Room around each masked headline line so descenders and italic overhang are never cut. */
.hero-line {
  padding: 0.12em 0.15em 0.26em;
  margin: -0.12em -0.15em -0.26em;
}

@media (min-width: 1024px) {
  .hero-line--offset {
    margin-left: calc(22vw - 0.15em);
  }
}

.hero-glow {
  background:
    radial-gradient(60% 50% at 70% 35%, rgb(220 39 81 / 0.22), transparent 70%),
    radial-gradient(50% 40% at 15% 90%, rgb(240 215 122 / 0.08), transparent 70%);
}

/* Arch geometry lives in custom properties so GSAP can animate the expansion. */
.hero-arch {
  --arch-left: 52%;
  --arch-width: 38%;
  --arch-top: 14%;
  --arch-radius: 999px;
  left: var(--arch-left);
  width: var(--arch-width);
  top: var(--arch-top);
  bottom: 0;
  border-radius: var(--arch-radius) var(--arch-radius) 0 0;
}

@media (max-width: 1023px) {
  .hero-arch {
    --arch-left: 14%;
    --arch-width: 72%;
    --arch-top: 11%;
    bottom: 34%;
  }
}

.scroll-line-runner {
  animation: scroll-runner 1.8s ease-in-out infinite;
}

@keyframes scroll-runner {
  0% { transform: translateY(-100%); }
  60%, 100% { transform: translateY(200%); }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-line-runner { animation: none; }
}
</style>
