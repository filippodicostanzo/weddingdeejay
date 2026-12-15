<!-- components/private/PrivateSongPicker.vue
     Search a song (cover art + 30s preview) or type "Artist - Title" by hand. Mutates `item` in place. -->
<template>
  <div class="relative">
    <!-- Chosen song -->
    <div v-if="item.song" class="flex items-center gap-4">
      <button
          type="button"
          class="vinyl group relative h-16 w-16 shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          :class="{ 'is-spinning': isPlaying }"
          :disabled="!item.preview"
          :aria-label="isPlaying ? 'Pause preview' : 'Play 30 second preview'"
          @click="item.preview && toggle(item.preview)"
      >
        <img v-if="item.artwork" :src="item.artwork" alt="" class="h-full w-full rounded-full object-cover">
        <span v-else class="flex h-full w-full items-center justify-center rounded-full bg-white/10 text-primary">
          <font-awesome-icon icon="fa-solid fa-music" />
        </span>
        <span class="absolute inset-[38%] rounded-full bg-night ring-2 ring-white/20"></span>
        <span
            v-if="item.preview"
            class="absolute inset-0 flex items-center justify-center rounded-full bg-night/55 text-white opacity-0 transition-opacity group-hover:opacity-100"
            :class="{ 'opacity-100': isPlaying }"
        >
          <font-awesome-icon :icon="isPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play'" class="text-sm" />
        </span>
      </button>

      <div class="min-w-0 flex-1">
        <p class="truncate font-display text-xl leading-tight text-white">{{ item.title || item.song }}</p>
        <p v-if="item.artist" class="truncate font-montserrat text-sm text-primary">{{ item.artist }}</p>
        <p v-else class="font-montserrat text-xs text-gray-500">Added as written</p>
      </div>

      <button type="button" class="shrink-0 font-montserrat text-xs font-bold text-gray-400 underline underline-offset-2 transition-colors hover:text-white" @click="clearSong">
        Change
      </button>
    </div>

    <!-- Search -->
    <div v-else>
      <div class="relative">
        <font-awesome-icon icon="fa-solid fa-magnifying-glass" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500" />
        <input
            v-model="term"
            type="text"
            autocomplete="off"
            :placeholder="placeholder"
            class="quote-input !pl-11"
            :aria-label="`Song for ${momentTitle(item)}`"
            @input="onInput"
            @focus="open = true"
            @blur="onBlur"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="chooseActive"
            @keydown.esc="open = false"
        >
        <span v-if="loading" class="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin rounded-full border-2 border-white/20 border-t-primary"></span>
      </div>

      <ul
          v-if="open && (results.length || term.trim().length >= 2)"
          class="absolute inset-x-0 z-30 mt-2 max-h-80 overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#15121c] p-2 shadow-2xl shadow-black/50"
          data-lenis-prevent
          role="listbox"
      >
        <li v-for="(r, i) in results" :key="r.id" role="option" :aria-selected="i === active">
          <button
              type="button"
              class="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors"
              :class="i === active ? 'bg-white/10' : 'hover:bg-white/5'"
              @mousedown.prevent="choose(r)"
          >
            <img :src="r.artwork" alt="" class="h-11 w-11 shrink-0 rounded-lg object-cover">
            <span class="min-w-0 flex-1">
              <span class="block truncate font-montserrat text-sm font-bold text-white">{{ r.title }}</span>
              <span class="block truncate font-montserrat text-xs text-gray-400">{{ r.artist }}</span>
            </span>
            <span
                v-if="r.preview"
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-[10px] text-white transition-colors hover:border-primary hover:bg-primary"
                role="button"
                :aria-label="`Preview ${r.title}`"
                @mousedown.prevent.stop="toggle(r.preview)"
            >
              <font-awesome-icon :icon="playingUrl === r.preview ? 'fa-solid fa-pause' : 'fa-solid fa-play'" />
            </span>
          </button>
        </li>
        <li v-if="failed" class="flex items-start gap-3 rounded-xl bg-white/5 p-3 font-montserrat text-xs leading-relaxed text-gray-400" role="status">
          <font-awesome-icon icon="fa-solid fa-circle-info" class="mt-0.5 shrink-0 text-primary" />
          Song suggestions aren't available right now (an ad blocker or the connection may be blocking them). You can still type the song as "Artist - Title" and add it below.
        </li>
        <li v-if="term.trim().length >= 2">
          <button type="button" class="flex w-full items-center gap-3 rounded-xl p-3 text-left font-montserrat text-sm text-gray-300 transition-colors hover:bg-white/5" @mousedown.prevent="useAsWritten">
            <font-awesome-icon icon="fa-solid fa-pen" class="text-xs text-primary" />
            Use “{{ term.trim() }}” as written
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import type { SongResult } from '~/composables/useSongSearch'
import { momentTitle } from '~/composables/usePrivateForm'

export interface SongItem {
  id: string
  label: string
  song: string
  artist: string
  title: string
  artwork: string
  preview: string
  /** Parent dances only. */
  /** Optional part of the song to play (mm:ss). */
  start?: string
  end?: string
  parent?: boolean
  dancer?: string
  withWho?: string
  /** Entrances: where it happens (Aperitif, Dinner, Dancefloor or free text). */
  entrance?: boolean
  where?: string
}

const props = defineProps<{ item: SongItem; placeholder?: string }>()

const { results, loading, failed, search, clear } = useSongSearch()
const { playingUrl, toggle, stop } = usePreviewPlayer()

const term = ref('')
const open = ref(false)
const active = ref(-1)

const isPlaying = computed(() => !!props.item.preview && playingUrl.value === props.item.preview)

const onInput = () => {
  open.value = true
  active.value = -1
  search(term.value)
}

const choose = (r: SongResult) => {
  Object.assign(props.item, { song: `${r.artist} - ${r.title}`, artist: r.artist, title: r.title, artwork: r.artwork, preview: r.preview })
  stop()
  term.value = ''
  open.value = false
  clear()
}

const useAsWritten = () => {
  Object.assign(props.item, { song: term.value.trim(), artist: '', title: term.value.trim(), artwork: '', preview: '' })
  term.value = ''
  open.value = false
  clear()
}

const clearSong = () => {
  stop()
  Object.assign(props.item, { song: '', artist: '', title: '', artwork: '', preview: '', start: '', end: '' })
}

const move = (dir: number) => {
  if (!results.value.length) return
  active.value = (active.value + dir + results.value.length) % results.value.length
}

const chooseActive = () => {
  if (active.value >= 0 && results.value[active.value]) choose(results.value[active.value])
  else if (term.value.trim().length >= 2) useAsWritten()
}

// Delay closing so a click on a suggestion still registers.
const onBlur = () => setTimeout(() => (open.value = false), 120)

onBeforeUnmount(() => {
  if (isPlaying.value) stop()
})
</script>

<style scoped>
.vinyl.is-spinning img,
.vinyl.is-spinning > span:first-child {
  animation: vinyl-spin 2.4s linear infinite;
}

@keyframes vinyl-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .vinyl.is-spinning img,
  .vinyl.is-spinning > span:first-child { animation: none; }
}
</style>
