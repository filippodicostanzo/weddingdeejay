<!-- components/private/PrivateSetlist.vue — the "ticket" that fills up as songs are picked. -->
<template>
  <aside class="setlist overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm" aria-live="polite">
    <div class="relative bg-linear-to-br from-primary/30 via-wine to-night px-7 pb-6 pt-7">
      <p class="font-montserrat text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Your setlist</p>
      <p class="mt-2 font-display text-2xl leading-tight text-white">
        {{ names || 'Your night' }}
      </p>
      <p v-if="form.date || form.location" class="mt-1 font-montserrat text-xs text-gray-300">
        {{ [prettyDate, form.location].filter(Boolean).join(' · ') }}
      </p>
      <span class="absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-night"></span>
      <span class="absolute -bottom-3 -right-3 h-6 w-6 rounded-full bg-night"></span>
    </div>

    <div class="border-t border-dashed border-white/15 px-7 py-6">
      <div v-if="!picked.length" class="py-6 text-center">
        <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-primary">
          <font-awesome-icon icon="fa-solid fa-music" />
        </span>
        <p class="mt-3 font-display text-xl text-white/70">Your songs will appear here.</p>
      </div>

      <ol v-else class="max-h-[calc(100vh-24rem)] min-h-[8rem] space-y-3 overflow-y-auto overscroll-contain pr-1" data-lenis-prevent>
        <li v-for="(m, i) in picked" :key="m.id" class="flex items-center gap-3">
          <span class="w-5 shrink-0 font-display text-lg text-primary/70">{{ i + 1 }}</span>
          <img v-if="m.artwork" :src="m.artwork" alt="" class="h-10 w-10 shrink-0 rounded-md object-cover">
          <span v-else class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs text-primary"><font-awesome-icon icon="fa-solid fa-music" /></span>
          <span class="min-w-0">
            <span class="block truncate font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">{{ momentTitle(m) }}</span>
            <span class="block truncate font-montserrat text-sm font-bold text-white">{{ m.title || m.song }}</span>
            <span v-if="m.artist" class="block truncate font-montserrat text-xs text-gray-400">{{ m.artist }}</span>
            <span v-if="playRange(m)" class="mt-0.5 inline-flex items-center gap-1 font-montserrat text-[10px] font-bold text-primary"><font-awesome-icon icon="fa-solid fa-clock" />{{ playRange(m) }}</span>
          </span>
        </li>
      </ol>

      <div v-if="playlists.length" class="mt-5 border-t border-white/10 pt-4">
        <p class="mb-3 font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">Playlists</p>
        <ul class="space-y-2.5">
          <li v-for="p in playlists" :key="p.id" class="flex items-center gap-3">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs text-primary">
              <font-awesome-icon :icon="playlistProvider(p.url).icon" />
            </span>
            <span class="min-w-0">
              <span class="block truncate font-montserrat text-sm font-bold text-white">{{ p.description.trim() || 'Playlist' }}</span>
              <span class="block font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">{{ playlistProvider(p.url).name }}</span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { momentTitle, playRange, playlistProvider } from '~/composables/usePrivateForm'
import type { PrivateFormState } from '~/composables/usePrivateForm'

const props = defineProps<{ form: PrivateFormState }>()

const names = computed(() => [props.form.bride, props.form.groom].filter(Boolean).join(' & '))
const picked = computed(() => props.form.moments.filter((m) => m.song))
const playlists = computed(() => props.form.playlists.filter((p) => p.url.trim()))
const prettyDate = computed(() =>
  props.form.date ? new Date(props.form.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
)
</script>
