<!-- components/PageCta.vue
     Closing call-to-action shared by every inner page.
     Slots: `title` (heading, may contain <em>). Optional `text`. -->
<template>
  <section class="relative overflow-hidden bg-wine py-24 lg:py-32">
    <span class="cta-glow pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></span>
    <div class="container relative z-10 mx-auto px-6 text-center">
      <p class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary lg:text-xl">
        <span class="h-px w-10 bg-primary"></span>
        {{ kicker }}
        <span class="h-px w-10 bg-primary"></span>
      </p>
      <h2 class="mx-auto max-w-3xl font-display text-4xl font-normal leading-[1.05] text-white lg:text-6xl">
        <slot name="title" />
      </h2>
      <p v-if="text" class="mx-auto mt-5 max-w-xl font-montserrat text-base leading-relaxed text-gray-300">{{ text }}</p>
      <div class="mt-9 flex flex-wrap justify-center gap-4">
        <NuxtLink
            to="/quote"
            class="rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Get your quote
        </NuxtLink>
        <NuxtLink
            :to="secondaryTo"
            class="rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {{ secondaryLabel }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  kicker: { type: String, required: true },
  text: { type: String, default: '' },
  secondaryTo: { type: String, required: true },
  secondaryLabel: { type: String, required: true },
})
</script>

<style scoped>
.cta-glow {
  background: radial-gradient(circle, rgb(220 39 81 / 0.28), transparent 65%);
}
</style>
