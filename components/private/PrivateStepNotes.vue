<!-- components/private/PrivateStepNotes.vue — step 4: do-not-play list and anything else. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">What should we <em class="text-primary">never play?</em></h2>
    <p class="mt-3 max-w-2xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      Songs, artists or genres you'd rather not hear — and anything else we should know about the music.
    </p>

    <div class="mt-8 space-y-6">
      <QuoteField id="p-dont" label="Do-not-play list (optional)">
        <textarea id="p-dont" v-model="form.dontPlay" rows="4" placeholder="e.g. no line dance, no specific artist…" class="quote-input"></textarea>
      </QuoteField>
      <QuoteField id="p-message" label="Specific requests or questions (optional)">
        <textarea id="p-message" v-model="form.message" rows="5" placeholder="Anything else about the music, timings or special moments…" class="quote-input"></textarea>
      </QuoteField>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PrivateFormState } from '~/composables/usePrivateForm'

defineProps<{ form: PrivateFormState }>()
</script>
