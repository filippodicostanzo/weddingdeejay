<template>
  <p v-if="configured" class="text-xs leading-relaxed text-gray-400">
    This site is protected by reCAPTCHA and the Google
    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" class="underline hover:text-primary">Privacy Policy</a>
    and
    <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" class="underline hover:text-primary">Terms of Service</a>
    apply.
  </p>
</template>

<script setup lang="ts">
const { configured } = useRecaptcha()
</script>
