<!-- components/private/PrivateStepReview.vue — step 5: check everything, then send. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">Ready to <em class="text-primary">drop the needle?</em></h2>
    <p class="mt-3 max-w-2xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      Have a last look. You can edit anything before sending.
    </p>

    <div class="mt-8 space-y-4">
      <section class="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-500">The event</h3>
          <button type="button" class="font-montserrat text-xs font-bold text-primary underline underline-offset-2 hover:text-white" @click="$emit('edit', 0)">Edit</button>
        </div>
        <dl class="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          <div v-for="row in eventRows" :key="row.label">
            <dt class="font-montserrat text-xs text-gray-500">{{ row.label }}</dt>
            <dd class="font-montserrat text-sm font-semibold text-white">{{ row.value }}</dd>
          </div>
        </dl>
      </section>

      <section class="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-500">Songs · {{ picked.length }}</h3>
          <button type="button" class="font-montserrat text-xs font-bold text-primary underline underline-offset-2 hover:text-white" @click="$emit('edit', 1)">Edit</button>
        </div>
        <p v-if="!picked.length" class="font-montserrat text-sm text-gray-500">No specific songs — we'll build the soundtrack for you.</p>
        <ul v-else class="grid gap-3 sm:grid-cols-2">
          <li v-for="m in picked" :key="m.id" class="flex items-center gap-3">
            <img v-if="m.artwork" :src="m.artwork" alt="" class="h-11 w-11 shrink-0 rounded-lg object-cover">
            <span v-else class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs text-primary"><font-awesome-icon icon="fa-solid fa-music" /></span>
            <span class="min-w-0">
              <span class="block truncate font-montserrat text-[10px] font-bold uppercase tracking-widest text-primary">{{ momentTitle(m) }}</span>
              <span class="block truncate font-montserrat text-sm font-bold text-white">{{ m.song }}</span>
              <span v-if="playRange(m)" class="inline-flex items-center gap-1 font-montserrat text-[10px] font-bold text-gray-400"><font-awesome-icon icon="fa-solid fa-clock" class="text-primary" />{{ playRange(m) }}</span>
            </span>
          </li>
        </ul>
      </section>

      <section class="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-500">Playlists & notes</h3>
          <button type="button" class="font-montserrat text-xs font-bold text-primary underline underline-offset-2 hover:text-white" @click="$emit('edit', 2)">Edit</button>
        </div>
        <dl class="space-y-3">
          <div>
            <dt class="font-montserrat text-xs text-gray-500">Playlists</dt>
            <dd class="mt-2">
              <ul v-if="playlists.length" class="space-y-2">
                <li v-for="p in playlists" :key="p.id" class="flex items-center gap-3 rounded-2xl bg-night/40 p-3">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-primary">
                    <font-awesome-icon :icon="playlistProvider(p.url).icon" />
                  </span>
                  <span class="min-w-0">
                    <span class="block font-montserrat text-sm font-bold text-white">
                      {{ p.description.trim() || 'Playlist' }}
                      <span class="ml-1 font-montserrat text-[10px] font-bold uppercase tracking-widest text-primary">{{ playlistProvider(p.url).name }}</span>
                    </span>
                    <span class="block truncate font-montserrat text-xs text-gray-400">{{ p.url }}</span>
                  </span>
                </li>
              </ul>
              <span v-else class="font-montserrat text-sm font-semibold text-white">—</span>
            </dd>
          </div>
          <div>
            <dt class="font-montserrat text-xs text-gray-500">Do-not-play list</dt>
            <dd class="whitespace-pre-wrap font-montserrat text-sm font-semibold text-white">{{ form.dontPlay.trim() || '—' }}</dd>
          </div>
          <div>
            <dt class="font-montserrat text-xs text-gray-500">Requests or questions</dt>
            <dd class="whitespace-pre-wrap font-montserrat text-sm font-semibold text-white">{{ form.message.trim() || '—' }}</dd>
          </div>
        </dl>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { momentTitle, playRange, playlistProvider } from '~/composables/usePrivateForm'
import type { PrivateFormState } from '~/composables/usePrivateForm'

const props = defineProps<{ form: PrivateFormState }>()
defineEmits<{ (e: 'edit', step: number): void }>()

const picked = computed(() => props.form.moments.filter((m) => m.song))
const playlists = computed(() => props.form.playlists.filter((p) => p.url.trim()))

const eventRows = computed(() => {
  const f = props.form
  return [
    { label: 'Couple', value: `${f.bride} & ${f.groom}` },
    { label: 'Email', value: f.email },
    { label: 'Country', value: f.country },
    { label: 'Event date', value: f.date ? new Date(f.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '' },
    { label: 'Location', value: f.location },
    { label: 'Guests', value: String(f.guests ?? '') },
  ]
})
</script>
