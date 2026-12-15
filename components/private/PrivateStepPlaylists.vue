<!-- components/private/PrivateStepPlaylists.vue — step 3: playlists you already love. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">Got playlists <em class="text-primary">we should hear?</em></h2>
    <p class="mt-3 max-w-2xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      Optional. Paste a link from Spotify, Apple Music, YouTube… and tell us when it should play (dinner, party…).
    </p>

    <ul class="mt-8 grid gap-4">
      <li v-for="(pl, i) in form.playlists" :key="pl.id" class="rounded-3xl border border-white/10 bg-white/5 p-5">
        <div class="flex items-start gap-4">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl text-primary">
            <font-awesome-icon :icon="playlistProvider(pl.url).icon" />
          </span>
          <div class="grid min-w-0 flex-1 gap-3 sm:grid-cols-[1fr_1.6fr]">
            <input v-model="pl.description" type="text" placeholder="When? (Dinner, Party…)" class="quote-input" :aria-label="`Playlist ${i + 1} description`">
            <input v-model="pl.url" type="url" placeholder="Playlist link" class="quote-input" :aria-label="`Playlist ${i + 1} link`">
          </div>
          <button
              v-if="form.playlists.length > 1"
              type="button"
              class="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs text-gray-400 transition-colors hover:border-red-400 hover:text-red-400"
              :aria-label="`Remove playlist ${i + 1}`"
              @click="form.playlists.splice(i, 1)"
          >
            <font-awesome-icon icon="fa-solid fa-xmark" />
          </button>
        </div>
        <p v-if="pl.url" class="mt-3 pl-16 font-montserrat text-xs font-bold uppercase tracking-widest text-primary">{{ playlistProvider(pl.url).name }}</p>
      </li>
    </ul>

    <button
        type="button"
        class="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-montserrat text-sm font-bold text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        @click="form.playlists.push(newPlaylist())"
    >
      <font-awesome-icon icon="fa-solid fa-plus" class="text-xs" />
      Add another playlist
    </button>
  </div>
</template>

<script setup lang="ts">
import { newPlaylist, playlistProvider } from '~/composables/usePrivateForm'
import type { PrivateFormState } from '~/composables/usePrivateForm'

defineProps<{ form: PrivateFormState }>()
</script>
