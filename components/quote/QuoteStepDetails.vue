<!-- components/quote/QuoteStepDetails.vue — step 5: date, venue, guests, budget. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">
      Tell us about <em class="text-primary">your day.</em>
    </h2>
    <p class="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      The date and the place help us check availability and plan sound and lighting for your venue.
    </p>

    <div class="mt-8 grid gap-6 sm:grid-cols-2">
      <QuoteField id="q-date" label="Wedding date" :error="errors.date">
        <Datepicker
            v-model="form.date"
            uid="q-date"
            model-type="yyyy-MM-dd"
            format="dd MMMM yyyy"
            :min-date="minDate"
            :enable-time-picker="false"
            :auto-apply="true"
            :teleport="true"
            :clearable="false"
            dark
            text-input
            locale="en"
            placeholder="Select your wedding date"
            class="quote-datepicker"
            :class="{ 'is-error': errors.date }"
        />
      </QuoteField>
      <QuoteField id="q-venue" label="Venue" :error="errors.venue">
        <input id="q-venue" v-model="form.venue" type="text" autocomplete="off" placeholder="Villa, hotel or location" class="quote-input" :class="{ 'is-error': errors.venue }">
      </QuoteField>
      <QuoteField id="q-city" label="City" :error="errors.city">
        <input id="q-city" v-model="form.city" type="text" autocomplete="off" placeholder="e.g. Ravello" class="quote-input" :class="{ 'is-error': errors.city }">
      </QuoteField>
      <QuoteField id="q-guests" label="Guests (approximately)" :error="errors.guests">
        <input id="q-guests" v-model.number="form.guests" type="number" min="1" inputmode="numeric" placeholder="e.g. 80" class="quote-input" :class="{ 'is-error': errors.guests }">
      </QuoteField>
    </div>

    <fieldset class="mt-8">
      <legend class="mb-3 font-montserrat text-xs font-bold uppercase tracking-widest text-gray-400">Budget (optional)</legend>
      <div class="flex flex-wrap gap-2">
        <button
            v-for="b in quoteBudgets"
            :key="b.key"
            type="button"
            class="rounded-full border px-4 py-2 font-montserrat text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            :class="form.budget === b.key ? 'border-primary bg-primary text-white' : 'border-white/20 bg-white/5 text-white/80 hover:border-primary'"
            :aria-pressed="form.budget === b.key"
            @click="form.budget = b.key"
        >
          {{ b.label }}
        </button>
      </div>
    </fieldset>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Datepicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import { quoteBudgets } from '~/composables/useQuoteForm'
import type { QuoteFormState } from '~/composables/useQuoteForm'

defineProps<{ form: QuoteFormState; errors: Record<string, string> }>()

const minDate = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d
})
</script>
