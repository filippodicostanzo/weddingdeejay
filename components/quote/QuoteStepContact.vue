<!-- components/quote/QuoteStepContact.vue — step 6: who they are + consent. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">
      Nice to meet you — <em class="text-primary">who are you?</em>
    </h2>
    <p class="mt-3 max-w-xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      We'll reply with a personalised quote and, if you'd like, set up a video call to get to know each other.
    </p>

    <div class="mt-8 grid gap-6 sm:grid-cols-2">
      <QuoteField id="q-first" label="First name" :error="errors.firstName">
        <input id="q-first" v-model="form.firstName" type="text" autocomplete="given-name" class="quote-input" :class="{ 'is-error': errors.firstName }">
      </QuoteField>
      <QuoteField id="q-last" label="Last name" :error="errors.lastName">
        <input id="q-last" v-model="form.lastName" type="text" autocomplete="family-name" class="quote-input" :class="{ 'is-error': errors.lastName }">
      </QuoteField>
      <QuoteField id="q-email" label="Email" :error="errors.email">
        <input id="q-email" v-model="form.email" type="email" autocomplete="email" class="quote-input" :class="{ 'is-error': errors.email }">
      </QuoteField>
      <QuoteField id="q-country" label="Country" :error="errors.country">
        <select id="q-country" v-model="form.country" autocomplete="country" class="quote-input" :class="{ 'is-error': errors.country }">
          <option value="">Select a country</option>
          <option v-for="c in countries" :key="c.code" :value="c.code">{{ c.name }}</option>
        </select>
      </QuoteField>
    </div>

    <div class="mt-6">
      <QuoteField id="q-message" label="Anything else? (optional)">
        <textarea id="q-message" v-model="form.message" rows="4" placeholder="Special requests, songs you love, ideas for the day…" class="quote-input"></textarea>
      </QuoteField>
    </div>

    <label class="mt-6 flex cursor-pointer items-start gap-3 font-montserrat text-xs leading-relaxed text-gray-400">
      <input v-model="form.consent" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-[#dc2751]">
      <span>
        I have read the
        <button type="button" class="font-bold text-primary underline underline-offset-2" @click.prevent="openPolicy('privacy')">Privacy Policy</button>
        and I accept the processing of my data.
      </span>
    </label>
    <p v-if="errors.consent" class="mt-1.5 font-montserrat text-xs font-bold text-red-400" role="alert">{{ errors.consent }}</p>
  </div>
</template>

<script setup lang="ts">
import countries from '~/static/data/countries.json'
import type { QuoteFormState } from '~/composables/useQuoteForm'

defineProps<{ form: QuoteFormState; errors: Record<string, string> }>()

const { open: openPolicy } = usePolicyModal()
</script>
