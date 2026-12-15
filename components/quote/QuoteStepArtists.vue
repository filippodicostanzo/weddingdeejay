<!-- components/quote/QuoteStepArtists.vue — one step per artist type: DJs, then saxophonists, and so on. -->
<template>
  <div>
    <p class="mb-3 flex items-center gap-3 font-montserrat text-xs font-bold uppercase tracking-widest text-primary">
      <span class="h-px w-8 bg-primary"></span>
      {{ option.label }} · {{ position }} of {{ total }}
    </p>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">
      Any preference for <em class="text-primary">your {{ noun }}?</em>
    </h2>

    <p class="mt-4 flex max-w-2xl gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 font-montserrat text-sm leading-relaxed text-gray-300">
      <font-awesome-icon icon="fa-solid fa-circle-info" class="mt-0.5 shrink-0 text-primary" />
      <span>
        Optional. If you have a favourite, select them and we'll do our best to book them — but availability depends on your
        date, so we'll confirm it in your quote. No preference? We'll match the best fit to your day.
      </span>
    </p>

    <ul class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
      <!-- No preference always comes first -->
      <li>
        <button
            type="button"
            class="group relative flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 rounded-2xl border p-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            :class="noPreference ? 'border-primary bg-primary/15' : 'border-white/10 bg-white/5 hover:border-white/30'"
            :aria-pressed="noPreference"
            @click="clearPicks"
        >
          <span
              class="flex h-14 w-14 items-center justify-center rounded-full text-xl transition-colors"
              :class="noPreference ? 'bg-primary text-white' : 'bg-white/10 text-primary'"
          >
            <font-awesome-icon icon="fa-solid fa-wand-magic-sparkles" />
          </span>
          <span class="font-display text-2xl leading-tight text-white">No preference</span>
          <span class="font-montserrat text-xs leading-relaxed text-gray-400">We'll choose the best {{ noun }} for your day</span>
          <span
              class="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border text-[11px] transition-colors"
              :class="noPreference ? 'border-primary bg-primary text-white' : 'border-white/40 text-transparent'"
              aria-hidden="true"
          >
            <font-awesome-icon icon="fa-solid fa-check" />
          </span>
        </button>
      </li>

      <li v-for="artist in artists" :key="artist.id">
        <button
            type="button"
            class="group relative block w-full overflow-hidden rounded-2xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            :class="isPicked(artist) ? 'border-primary' : 'border-white/10 hover:border-white/30'"
            :aria-pressed="isPicked(artist)"
            @click="togglePick(artist)"
        >
          <img :src="artist.cover ?? ''" :alt="artist.stage_name" loading="lazy" class="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105">
          <span class="absolute inset-0 bg-linear-to-t from-night via-night/30 to-transparent"></span>
          <span
              class="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border text-[11px] transition-colors"
              :class="isPicked(artist) ? 'border-primary bg-primary text-white' : 'border-white/40 bg-night/40 text-transparent'"
              aria-hidden="true"
          >
            <font-awesome-icon icon="fa-solid fa-check" />
          </span>
          <span class="absolute inset-x-0 bottom-0 p-4">
            <span class="block font-display text-xl leading-tight text-white">{{ artist.stage_name }}</span>
          </span>
        </button>
      </li>
    </ul>

    <NuxtLink to="/artists" target="_blank" class="mt-6 inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-white">
      Read the artists' stories
      <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" class="text-[10px]" />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Artist } from '~/api/types'
import type { QuoteFormState, QuoteOption } from '~/composables/useQuoteForm'

const props = defineProps<{
  form: QuoteFormState
  option: QuoteOption
  artists: Artist[]
  position: number
  total: number
}>()

// "DJ" keeps its capitals; everything else reads naturally in lowercase (saxophone, vocals…).
const noun = computed(() => (props.option.label === 'DJ' ? 'DJ' : props.option.label.toLowerCase()))

const isPicked = (artist: Artist) => props.form.artists.some((a) => a.id === artist.id)

const noPreference = computed(() => !props.artists.some(isPicked))

const togglePick = (artist: Artist) => {
  const i = props.form.artists.findIndex((a) => a.id === artist.id)
  if (i === -1) props.form.artists.push(artist)
  else props.form.artists.splice(i, 1)
}

// Selecting "No preference" clears this type's picks only.
const clearPicks = () => {
  props.form.artists = props.form.artists.filter((a) => artistKey(a) !== props.option.category)
}
</script>
