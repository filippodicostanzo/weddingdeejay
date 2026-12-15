<!-- components/quote/QuoteStepMoments.vue — step 1: the wedding day, step 2: optional extras. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">
      <template v-if="variant === 'day'">Which moments of the <em class="text-primary">big day?</em></template>
      <template v-else>Want to add <em class="text-primary">a little more?</em></template>
    </h2>
    <p class="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      <template v-if="variant === 'day'">Select everything you'd like us to soundtrack on the day of your wedding. You can pick more than one.</template>
      <template v-else>These are optional extras — a welcome party the night before, a brunch the morning after. Skip them if you only need the wedding day.</template>
    </p>

    <div class="mt-8 grid gap-4 sm:grid-cols-2">
      <QuoteChoice
          v-for="option in options"
          :key="option.key"
          :option="option"
          :selected="list.includes(option.key)"
          @toggle="toggleIn(list, option.key)"
      />
    </div>

    <p v-if="error" class="mt-4 font-montserrat text-sm font-bold text-red-400" role="alert">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { quoteMoments, quoteAddons, toggleIn } from '~/composables/useQuoteForm'
import type { QuoteFormState } from '~/composables/useQuoteForm'

const props = defineProps<{ form: QuoteFormState; variant: 'day' | 'extras'; error?: string }>()

const options = computed(() => (props.variant === 'day' ? quoteMoments : quoteAddons))
const list = computed(() => (props.variant === 'day' ? props.form.moments : props.form.addons))
</script>
