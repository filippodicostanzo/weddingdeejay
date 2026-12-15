<!-- pages/useful-links/index.vue -->
<template>
  <div>
    <PageHero
        kicker="Good to know"
        image="/images/header-quote.webp"
        crumb="Useful Links"
        intro="Practical guides to help you plan the music for your wedding in Italy."
    >
      <template #title>Useful <em class="text-primary">links.</em></template>
    </PageHero>

    <section class="relative bg-night py-20 lg:py-28">
      <div class="container mx-auto px-6">
        <ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(link, i) in links" :key="link.to">
            <NuxtLink
                :to="link.to"
                class="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 transition-colors duration-300 hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span class="font-display text-5xl leading-none text-primary/60 transition-colors group-hover:text-primary">{{ String(i + 1).padStart(2, '0') }}</span>
              <h2 class="mt-4 font-display text-3xl leading-tight text-white">{{ link.title }}</h2>
              <p class="mt-3 flex-1 font-montserrat text-sm leading-relaxed text-gray-400">{{ link.description }}</p>
              <span class="mt-6 inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-white transition-colors group-hover:text-primary">
                Read the guide
                <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-[10px]" />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <PageCta
        kicker="Questions?"
        secondary-to="/contacts"
        secondary-label="Contact us"
    >
      <template #title>Can't find what <em class="text-primary">you need?</em></template>
    </PageCta>
  </div>
</template>

<script setup lang="ts">
useUsefulLinksSeo()

const links = [
  { to: '/useful-links/siae-tax', title: 'SIAE Tax', description: 'Essential information about Italian music copyright fees for weddings.' },
]
</script>
