<!-- components/quote/QuoteSummary.vue — live "your plan" card next to the steps. -->
<template>
  <aside class="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm" aria-live="polite">
    <p class="font-montserrat text-xs font-bold uppercase tracking-widest text-primary">Your plan</p>

    <div v-if="empty" class="py-8 text-center">
      <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-primary">
        <font-awesome-icon icon="fa-solid fa-music" />
      </span>
      <p class="mt-3 font-display text-xl text-white/70">Start picking to see your plan.</p>
    </div>

    <div v-else class="mt-5 space-y-5">
      <div v-if="addonLabels.includes('The day before')">
        <p class="font-montserrat text-xs text-gray-500">The night before</p>
        <ul class="mt-2 flex flex-wrap gap-2"><li class="chip">Welcome party</li></ul>
      </div>
      <div v-if="momentLabels.length">
        <p class="font-montserrat text-xs text-gray-500">Wedding day</p>
        <ul class="mt-2 flex flex-wrap gap-2"><li v-for="m in momentLabels" :key="m" class="chip">{{ m }}</li></ul>
      </div>
      <div v-if="addonLabels.includes('The day after')">
        <p class="font-montserrat text-xs text-gray-500">The morning after</p>
        <ul class="mt-2 flex flex-wrap gap-2"><li class="chip">Brunch &amp; farewell</li></ul>
      </div>
      <div v-if="soundLabels.length">
        <p class="font-montserrat text-xs text-gray-500">Sound</p>
        <ul class="mt-2 flex flex-wrap gap-2"><li v-for="s in soundLabels" :key="s" class="chip chip-accent">{{ s }}</li></ul>
      </div>
      <div v-if="form.artists.length">
        <p class="font-montserrat text-xs text-gray-500">Artists you like</p>
        <ul class="mt-2 flex flex-wrap gap-2"><li v-for="a in form.artists" :key="a.id" class="chip">{{ a.stage_name }}</li></ul>
      </div>
      <dl v-if="form.date || form.venue || form.city || form.guests || form.budget" class="space-y-1 border-t border-white/10 pt-5 font-montserrat text-sm text-gray-300">
        <div v-if="form.date" class="flex justify-between gap-4"><dt class="text-gray-500">Date</dt><dd>{{ prettyDate }}</dd></div>
        <div v-if="form.venue" class="flex justify-between gap-4"><dt class="text-gray-500">Venue</dt><dd class="text-right">{{ form.venue }}</dd></div>
        <div v-if="form.city" class="flex justify-between gap-4"><dt class="text-gray-500">City</dt><dd>{{ form.city }}</dd></div>
        <div v-if="form.guests" class="flex justify-between gap-4"><dt class="text-gray-500">Guests</dt><dd>{{ form.guests }}</dd></div>
        <div v-if="form.budget" class="flex justify-between gap-4"><dt class="text-gray-500">Budget</dt><dd class="text-right">{{ budgetLabel }}</dd></div>
      </dl>

      <div v-if="tips.length" class="border-t border-white/10 pt-5">
        <p class="font-montserrat text-xs text-gray-500">Our take</p>
        <ul class="mt-3 space-y-3">
          <li v-for="tip in tips" :key="tip" class="flex gap-3 font-montserrat text-sm leading-relaxed text-gray-300">
            <font-awesome-icon icon="fa-solid fa-wand-magic-sparkles" class="mt-1 shrink-0 text-xs text-primary" />
            {{ tip }}
          </li>
        </ul>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { quoteMoments, quoteAddons, quoteSound, quoteBudgets } from '~/composables/useQuoteForm'
import type { QuoteFormState } from '~/composables/useQuoteForm'

const props = defineProps<{ form: QuoteFormState }>()

const label = (list: { key: string; label: string }[], keys: string[]) =>
  list.filter((o) => keys.includes(o.key)).map((o) => o.label)

const momentLabels = computed(() => label(quoteMoments, props.form.moments))
const addonLabels = computed(() => label(quoteAddons, props.form.addons))
const soundLabels = computed(() => label(quoteSound, props.form.sound))

const empty = computed(
  () => !momentLabels.value.length && !addonLabels.value.length && !soundLabels.value.length && !props.form.artists.length && !props.form.date && !props.form.budget
)

const budgetLabel = computed(() => quoteBudgets.find((b) => b.key === props.form.budget)?.label || '')

const prettyDate = computed(() => {
  if (!props.form.date) return ''
  return new Date(props.form.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
})

const tips = computed(() => {
  const out: string[] = []
  const m = props.form.moments
  const s = props.form.sound
  const strings = s.includes('violin') || s.includes('cello')
  if (m.includes('ceremony') && (strings || s.includes('sax'))) out.push('Live strings or sax for the processional, with a wireless mic keeping every vow clear.')
  if (m.includes('aperitivo') && (s.includes('sax') || s.includes('violin'))) out.push('A lounge DJ set layered with live sax or violin while guests mingle.')
  if (m.includes('dinner') && s.includes('dj')) out.push('A background set that never fights conversation, with an audio tech for the speeches.')
  if (m.includes('party') && (s.includes('sax') || s.includes('violin') || s.includes('percussion'))) out.push('Live instruments over the biggest tracks — the moments that hit twice as hard.')
  if (m.includes('party') && s.includes('lighting')) out.push('Lighting designed with the DJ set, so the room changes as the music builds.')
  if (props.form.addons.length) out.push('Booking more than the wedding day? One team follows you all weekend.')
  return out.slice(0, 3)
})
</script>

<style scoped>
.chip {
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.1);
  padding: 0.25rem 0.75rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;
}

.chip-accent {
  background: rgb(220 39 81 / 0.2);
}
</style>
