<!-- pages/contacts.vue -->
<template>
  <div ref="pageEl">
    <PageHero
        kicker="Let's talk"
        image="/images/header-contacts.webp"
        crumb="Contacts"
        intro="Tell us the date and the venue — we'll take care of the rest. Write, call or book a video call to get to know each other."
    >
      <template #title>Let's create <em class="text-primary">your night.</em></template>
    </PageHero>

    <section class="relative overflow-hidden bg-marble py-24 lg:py-32">
      <div class="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]"></div>
      <div class="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-primary/5 blur-[120px]"></div>

      <div class="container relative z-10 mx-auto px-6">
        <div class="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <!-- Direct contacts -->
          <div ref="infoEl" class="lg:col-span-2">
            <p class="mb-3 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
              <span class="h-px w-10 bg-primary"></span>
              Direct contacts
            </p>
            <h2 class="mb-8 font-display text-4xl font-normal leading-[1.05] text-night lg:text-5xl">
              Prefer to talk? <em class="text-primary">We're here.</em>
            </h2>

            <DirectContacts />

            <ul class="mt-10 space-y-4 border-t border-night/10 pt-8">
              <li v-for="item in notes" :key="item.title" class="flex gap-4">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-night text-primary">
                  <font-awesome-icon :icon="item.icon" class="text-sm" />
                </span>
                <div>
                  <h3 class="font-display text-xl text-night">{{ item.title }}</h3>
                  <p class="mt-1 font-montserrat text-sm leading-relaxed text-gray-500">{{ item.description }}</p>
                </div>
              </li>
            </ul>
          </div>

          <!-- Form -->
          <div ref="formEl" class="rounded-t-[48px] rounded-b-3xl bg-white p-6 pt-8 shadow-xl shadow-night/10 lg:col-span-3 lg:p-10">
            <h2 class="mb-6 font-display text-3xl text-night">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>

    <PageCta
        kicker="Ready for a quote?"
        text="Share the details of your day and we'll shape the soundtrack around it."
        secondary-to="/your-event"
        secondary-label="See how we build your day"
    >
      <template #title>Your wedding, <em class="text-primary">perfectly soundtracked.</em></template>
    </PageCta>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

useContactsSeo()

const notes = [
  { icon: 'fa-solid fa-video', title: 'Video call', description: 'Prefer to see a friendly face? We\'ll set up a video call to get to know you and your plans.' },
  { icon: 'fa-solid fa-location-dot', title: 'Amalfi Coast & all of Italy', description: 'Based on the Amalfi Coast, we play at the top venues across Italy.' },
]

const pageEl = ref(null)
const infoEl = ref(null)
const formEl = ref(null)

let ctx: any

onMounted(() => {
  const { $gsap } = useNuxtApp() as any
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {
    $gsap.from(infoEl.value, {
      x: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: infoEl.value, start: 'top 85%', once: true },
    })
    $gsap.from(formEl.value, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: formEl.value, start: 'top 88%', once: true },
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
