<!-- components/quote/QuoteRecap.vue — "check your request" dialog shown before sending. -->
<template>
  <Teleport to="body">
    <Transition name="recap">
      <div v-if="open" class="fixed inset-0 z-[300] flex items-end justify-center bg-night/80 backdrop-blur-sm sm:items-center sm:p-6" @click="$emit('close')">
        <div
            ref="dialogEl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="recap-title"
            tabindex="-1"
            class="recap-dialog relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#15121c] shadow-2xl outline-none sm:max-h-[88vh] sm:rounded-3xl"
            @click.stop
        >
          <div class="relative px-7 pb-5 pt-8 sm:px-10">
            <span class="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-primary/25 blur-[80px]"></span>
            <button
                type="button"
                class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                aria-label="Close"
                @click="$emit('close')"
            >
              <font-awesome-icon :icon="['fas', 'times']" />
            </button>
            <p class="relative font-montserrat text-xs font-bold uppercase tracking-widest text-primary">Before you send</p>
            <h2 id="recap-title" class="relative mt-2 font-display text-4xl leading-tight text-white">Does everything <em class="text-primary">look right?</em></h2>
          </div>

          <!-- data-lenis-prevent: Lenis must not hijack the wheel/touch scroll inside the dialog. -->
          <div class="flex-1 overflow-y-auto overscroll-contain px-7 pb-4 sm:px-10" data-lenis-prevent>
            <section v-for="group in groups" :key="group.title" class="border-t border-white/10 py-5">
              <div class="mb-3 flex items-center justify-between">
                <h3 class="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-500">{{ group.title }}</h3>
                <button type="button" class="font-montserrat text-xs font-bold text-primary underline underline-offset-2 hover:text-white" @click="$emit('edit', group.step)">Edit</button>
              </div>
              <dl class="space-y-2">
                <div v-for="row in group.rows" :key="row.label" class="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt class="font-montserrat text-sm text-gray-500">{{ row.label }}</dt>
                  <dd class="font-montserrat text-sm leading-relaxed text-white">{{ row.value }}</dd>
                </div>
              </dl>
            </section>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-night/60 px-7 py-5 sm:px-10">
            <button type="button" class="font-montserrat text-sm font-bold text-gray-400 transition-colors hover:text-white" @click="$emit('close')">
              Go back and edit
            </button>
            <button
                type="button"
                class="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60"
                :disabled="sending"
                @click="$emit('confirm')"
            >
              {{ sending ? 'Sending…' : 'Confirm & send' }}
              <font-awesome-icon icon="fa-solid fa-paper-plane" class="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import countries from '~/static/data/countries.json'
import { quoteMoments, quoteAddons, quoteSound, quoteBudgets, quoteLabels, quoteArtistLines, prettyQuoteDate } from '~/composables/useQuoteForm'
import type { QuoteFormState } from '~/composables/useQuoteForm'

const props = defineProps<{ open: boolean; form: QuoteFormState; sending?: boolean }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'confirm'): void; (e: 'edit', step: number): void }>()

const list = (items: string[]) => items.join(', ') || '—'

const groups = computed(() => {
  const f = props.form
  const country = countries.find((c) => c.code === f.country)?.name || f.country
  const budget = quoteBudgets.find((b) => b.key === f.budget)?.label || 'Not sure yet'
  return [
    {
      title: 'Date & place',
      step: 0,
      rows: [
        { label: 'Wedding date', value: prettyQuoteDate(f.date) },
        { label: 'Venue', value: `${f.venue}, ${f.city}` },
        { label: 'Guests', value: String(f.guests ?? '—') },
        { label: 'Budget', value: budget },
      ],
    },
    {
      title: 'You',
      step: 1,
      rows: [
        { label: 'Name', value: `${f.firstName} ${f.lastName}` },
        { label: 'Email', value: f.email },
        { label: 'Country', value: country },
        { label: 'Message', value: f.message.trim() || '—' },
      ],
    },
    {
      title: 'Your soundtrack',
      step: 2,
      rows: [
        { label: 'Wedding day', value: list(quoteLabels(quoteMoments, f.moments)) },
        { label: 'Day before / after', value: list(quoteLabels(quoteAddons, f.addons)) },
        { label: 'Sound', value: list(quoteLabels(quoteSound, f.sound)) },
        ...quoteArtistLines(f).map((l) => ({ label: l.label, value: l.value })),
      ],
    },
  ]
})

// Accessibility: focus the dialog, close on Escape.
const dialogEl = ref<HTMLElement | null>(null)
const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (isOpen) => {
    const { $lenis } = useNuxtApp() as any
    if (isOpen) {
      $lenis?.stop()
      document.addEventListener('keydown', onKey)
      await nextTick()
      dialogEl.value?.focus()
    } else {
      $lenis?.start()
      document.removeEventListener('keydown', onKey)
    }
  }
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  const { $lenis } = useNuxtApp() as any
  $lenis?.start()
})
</script>

<style scoped>
.recap-enter-active,
.recap-leave-active {
  transition: opacity 0.25s ease;
}

.recap-enter-active .recap-dialog,
.recap-leave-active .recap-dialog {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.recap-enter-from,
.recap-leave-to {
  opacity: 0;
}

.recap-enter-from .recap-dialog,
.recap-leave-to .recap-dialog {
  transform: translateY(32px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .recap-enter-active,
  .recap-leave-active,
  .recap-enter-active .recap-dialog,
  .recap-leave-active .recap-dialog {
    transition: none;
  }
}
</style>
