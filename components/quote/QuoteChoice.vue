<!-- components/quote/QuoteChoice.vue — a big selectable card (checkbox-like) used by the quote steps. -->
<template>
  <button
      type="button"
      class="quote-choice group flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      :class="selected ? 'border-primary bg-primary/15' : 'border-white/10 bg-white/5 hover:border-white/30'"
      :aria-pressed="selected"
      @click="$emit('toggle')"
  >
    <span
        class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg transition-colors duration-300"
        :class="selected ? 'bg-primary text-white' : 'bg-white/10 text-primary group-hover:bg-white/15'"
    >
      <font-awesome-icon :icon="option.icon" />
    </span>
    <span class="min-w-0 flex-1">
      <span class="block font-display text-2xl leading-tight text-white">{{ option.label }}</span>
      <span class="mt-1 block font-montserrat text-sm leading-relaxed text-gray-400">{{ option.hint }}</span>
    </span>
    <span
        class="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300"
        :class="selected ? 'border-primary bg-primary text-white' : 'border-white/25 text-transparent'"
        aria-hidden="true"
    >
      <font-awesome-icon icon="fa-solid fa-check" class="text-[10px]" />
    </span>
  </button>
</template>

<script setup lang="ts">
import type { QuoteOption } from '~/composables/useQuoteForm'

defineProps<{ option: QuoteOption; selected: boolean }>()
defineEmits<{ (e: 'toggle'): void }>()
</script>
