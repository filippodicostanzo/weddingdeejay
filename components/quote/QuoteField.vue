<!-- components/quote/QuoteField.vue — label + control + error for the dark quote form. -->
<template>
  <div>
    <label :for="id" class="mb-2 block font-montserrat text-xs font-bold uppercase tracking-widest text-gray-400">{{ label }}</label>
    <slot />
    <p v-if="error" class="mt-1.5 font-montserrat text-xs font-bold text-red-400" role="alert">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ id: string; label: string; error?: string }>()
</script>
