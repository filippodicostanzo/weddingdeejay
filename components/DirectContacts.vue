<!-- components/DirectContacts.vue -->
<template>
  <div class="flex flex-col" :class="{ 'h-full': fill }">
    <ul class="flex flex-col gap-2.5" :class="{ 'flex-1': fill }">
      <li v-for="row in rows" :key="row.key" :class="{ 'flex-1': fill }">
        <a
            :href="row.href"
            :target="row.external ? '_blank' : undefined"
            :rel="row.external ? 'noopener noreferrer' : undefined"
            class="contact-row group flex items-center gap-4 rounded-2xl bg-white px-4 py-3 shadow-md transition-shadow hover:shadow-lg"
            :class="{ 'h-full': fill }"
        >
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
            <font-awesome-icon :icon="row.icon" class="text-base" />
          </span>
          <span class="min-w-0">
            <span class="block font-montserrat text-[11px] uppercase tracking-wider text-gray-400">{{ row.label }}</span>
            <span class="block truncate font-montserrat text-base font-bold text-secondary">{{ row.value }}</span>
          </span>
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRuntimeConfig } from "#app";

// `fill`: stretch the rows to the height of the column next to it (home contact form).
defineProps<{ fill?: boolean }>()

const config = useRuntimeConfig();

// "@handle" from a profile URL; falls back to a generic call to action.
const handleOf = (url: string, fallback: string) => {
  try {
    const last = new URL(url).pathname.split('/').filter(Boolean).pop() || ''
    return /^@?[\w.\-]{2,30}$/.test(last) ? (last.startsWith('@') ? last : `@${last}`) : fallback
  } catch {
    return fallback
  }
}

const rows = computed(() => {
  const c = config.public as Record<string, string>
  const list = [
    { key: 'phone', icon: ['fas', 'phone'], label: 'Call us', value: c.phone_1, href: `tel:${c.phone_1}`, external: false },
    { key: 'whatsapp', icon: ['fab', 'whatsapp'], label: 'WhatsApp', value: c.phone_1, href: `https://wa.me/${c.whatsApp_1}?text=Send%20Message%20to%20Start%20the%20Chat`, external: true },
    { key: 'email', icon: ['fas', 'envelope'], label: 'Email', value: c.mail, href: `mailto:${c.mail}`, external: false },
    { key: 'instagram', icon: ['fab', 'instagram'], label: 'Instagram', value: handleOf(c.linkInstagram, 'Follow us'), href: c.linkInstagram, external: true },
    { key: 'youtube', icon: ['fab', 'youtube'], label: 'YouTube', value: handleOf(c.linkYoutube, 'Watch our videos'), href: c.linkYoutube, external: true },
    { key: 'tiktok', icon: ['fab', 'tiktok'], label: 'TikTok', value: handleOf(c.linkTikTok, 'Follow us'), href: c.linkTikTok, external: true },
    { key: 'facebook', icon: ['fab', 'facebook-f'], label: 'Facebook', value: handleOf(c.linkFacebook, 'Follow us'), href: c.linkFacebook, external: true },
  ]
  return list.filter((r) => r.href && r.value)
})
</script>
