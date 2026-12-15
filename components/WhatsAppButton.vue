<template>
  <a
      :href="`https://wa.me/${config.public.whatsApp_1}?text=Send%20Message%20to%20Start%20the%20Chat`"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      class="whatsapp-badge fixed bottom-5 left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_0_10px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#1ebe5a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
  >
    <font-awesome-icon :icon="['fab', 'whatsapp']" class="text-[1.4rem]" />
  </a>
</template>

<script setup>
const config = useRuntimeConfig()
</script>
