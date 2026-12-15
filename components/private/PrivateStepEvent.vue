<!-- components/private/PrivateStepEvent.vue — step 1: couple + event. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">Let's start with <em class="text-primary">you two.</em></h2>
    <p class="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      A few details so we can match your songs to your night.
    </p>

    <div class="mt-8 grid gap-6 sm:grid-cols-2">
      <QuoteField id="p-bride" label="Name of the bride" :error="errors.bride">
        <input id="p-bride" v-model="form.bride" type="text" autocomplete="off" class="quote-input" :class="{ 'is-error': errors.bride }">
      </QuoteField>
      <QuoteField id="p-groom" label="Name of the groom" :error="errors.groom">
        <input id="p-groom" v-model="form.groom" type="text" autocomplete="off" class="quote-input" :class="{ 'is-error': errors.groom }">
      </QuoteField>
      <QuoteField id="p-email" label="Email" :error="errors.email">
        <input id="p-email" v-model="form.email" type="email" autocomplete="email" class="quote-input" :class="{ 'is-error': errors.email }">
      </QuoteField>
      <QuoteField id="p-country" label="Country" :error="errors.country">
        <select id="p-country" v-model="form.country" class="quote-input" :class="{ 'is-error': errors.country }">
          <option value="">Select a country</option>
          <option v-for="c in countries" :key="c.code" :value="c.name">{{ c.name }}</option>
        </select>
      </QuoteField>
      <QuoteField id="p-date" label="Event date" :error="errors.date">
        <Datepicker
            v-model="form.date"
            uid="p-date"
            model-type="yyyy-MM-dd"
            format="dd MMMM yyyy"
            :min-date="today"
            :enable-time-picker="false"
            :auto-apply="true"
            :teleport="true"
            :clearable="false"
            dark
            text-input
            locale="en"
            placeholder="Select the date"
            class="quote-datepicker"
            :class="{ 'is-error': errors.date }"
        />
      </QuoteField>
      <QuoteField id="p-guests" label="Number of guests" :error="errors.guests">
        <input id="p-guests" v-model.number="form.guests" type="number" min="1" inputmode="numeric" class="quote-input" :class="{ 'is-error': errors.guests }">
      </QuoteField>
    </div>

    <div class="mt-6">
      <QuoteField id="p-location" label="Venue / location" :error="errors.location">
        <input id="p-location" v-model="form.location" type="text" autocomplete="off" placeholder="Villa, hotel or location" class="quote-input" :class="{ 'is-error': errors.location }">
      </QuoteField>
    </div>
  </div>
</template>

<script setup lang="ts">
import Datepicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'
import countries from '~/static/data/countries.json'
import type { PrivateFormState } from '~/composables/usePrivateForm'

defineProps<{ form: PrivateFormState; errors: Record<string, string> }>()

// The event can't be in the past: today is the first selectable day.
const today = new Date()
</script>
