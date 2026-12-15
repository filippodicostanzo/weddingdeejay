<!-- components/quote/QuoteStepSound.vue — step 3: what they'd love to hear. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">
      What do you want <em class="text-primary">to hear?</em>
    </h2>
    <p class="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      Pick the DJs, instruments and extras you have in mind. Not sure yet? Select what feels right — we'll refine it together.
    </p>

    <div class="mt-8 grid gap-4 sm:grid-cols-2">
      <QuoteChoice
          v-for="option in quoteSound"
          :key="option.key"
          :option="option"
          :selected="form.sound.includes(option.key)"
          @toggle="toggleIn(form.sound, option.key)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { quoteSound, toggleIn } from '~/composables/useQuoteForm'
import type { QuoteFormState } from '~/composables/useQuoteForm'

defineProps<{ form: QuoteFormState }>()
</script>
