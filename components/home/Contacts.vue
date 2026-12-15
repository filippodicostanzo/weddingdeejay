<!-- components/home/Contacts.vue -->
<template>
  <section id="contacts" ref="sectionEl" class="relative overflow-hidden bg-marble py-24 lg:py-32">
    <div class="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"></div>
    <div class="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-primary/5 blur-[120px]"></div>

    <div class="container relative z-10 mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          Let's talk
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-night lg:text-7xl">
          Let's create your night.
        </h2>
        <p class="mt-5 font-montserrat text-base leading-relaxed text-gray-600 lg:text-lg">
          Tell us the date and the venue — we'll take care of the rest.
        </p>
      </div>

      <div class="mt-16 grid gap-8 lg:grid-cols-5 lg:gap-12">
        <div ref="infoEl" class="lg:col-span-2">
          <DirectContacts fill />
        </div>

        <div ref="formEl" class="rounded-t-[48px] rounded-b-3xl bg-white p-6 pt-8 shadow-xl shadow-night/10 lg:col-span-3 lg:p-10">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)
const infoEl = ref(null)
const formEl = ref(null)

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

    $gsap.from(infoEl.value, {
      x: -30,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: infoEl.value, start: 'top 85%' },
    })

    $gsap.from(formEl.value, {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: formEl.value, start: 'top 85%' },
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
