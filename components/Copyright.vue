<template>
  <div class="bg-night">
    <div class="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-6 font-montserrat text-xs text-gray-400 lg:flex-row">
      <p>© {{ currentYear }} Wedding Deejay Amalfi Coast<span v-if="config.public.vatID"> · VAT ID {{ config.public.vatID }}</span></p>

      <ul class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <li>
          <button type="button" class="legal-link" @click="open('privacy')">Privacy Policy</button>
        </li>
        <li>
          <button type="button" class="legal-link" @click="open('cookie')">Cookie Policy</button>
        </li>
        <li>
          <button type="button" class="legal-link" @click="openSettings">Cookie settings</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const currentYear = new Date().getFullYear()

const { open } = usePolicyModal()
const { openSettings } = useOptionalCookie('recaptcha')
</script>

<style scoped>
.legal-link {
  color: rgb(156 163 175);
  transition: color 0.2s ease;
}

.legal-link:hover,
.legal-link:focus-visible {
  color: var(--color-primary);
}
</style>
