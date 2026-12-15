<!-- components/home/BookCall.vue — invites visitors to book a call, handled by the CRM booking page. -->
<template>
  <section id="book-a-call" class="relative overflow-hidden bg-wine py-24 lg:py-32">
    <div class="container mx-auto grid items-center gap-12 px-6 lg:grid-cols-12 lg:gap-20">
      <div class="lg:col-span-7">
        <p class="mb-4 flex items-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          Book a call
        </p>
        <h2 class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
          Prefer to talk it through?
        </h2>
        <p class="mt-6 max-w-xl font-montserrat text-base leading-relaxed text-gray-300 lg:text-lg">
          Pick a time that suits you and we'll call you to answer your questions, suggest the right artists
          and help you shape the music for your day.
        </p>

        <div class="mt-10 flex flex-wrap items-center gap-4">
          <a
              :href="bookingUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <font-awesome-icon icon="fa-solid fa-calendar-check" />
            Book a call with us
          </a>
          <NuxtLink
              to="/quote"
              class="rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Or get a quote
          </NuxtLink>
        </div>
      </div>

      <ul class="space-y-4 lg:col-span-5">
        <li v-for="item in points" :key="item.title" class="flex gap-5 rounded-3xl border border-white/10 bg-night p-6 text-white">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-primary">
            <font-awesome-icon :icon="item.icon" />
          </span>
          <div>
            <h3 class="font-display text-2xl font-normal leading-tight">{{ item.title }}</h3>
            <p class="mt-1 font-montserrat text-sm leading-relaxed text-gray-300">{{ item.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
const bookingUrl = 'https://app.weddingdeejay.it/book-a-call'

const points = [
  { icon: 'fa-solid fa-calendar-check', title: 'You choose the time', text: 'Select a day and a slot that works for you.' },
  { icon: 'fa-solid fa-phone', title: 'We call you', text: 'No commitment: just a conversation about your event.' },
  { icon: 'fa-solid fa-music', title: 'Tailored advice', text: 'Artists, timing and music suggested for your wedding.' },
]
</script>
