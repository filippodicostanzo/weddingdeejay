<!-- components/ShareButtons.vue : share an article (native share sheet when available, else the main networks). -->
<template>
  <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Share this article">
    <span class="mr-1 font-montserrat text-xs font-bold uppercase tracking-wider text-white/60">Share</span>

    <button v-if="canNativeShare" type="button" class="share-btn" aria-label="Share" @click="nativeShare">
      <font-awesome-icon icon="fa-solid fa-share-nodes" />
    </button>

    <a v-for="n in networks" :key="n.name" :href="n.href" target="_blank" rel="noopener noreferrer" class="share-btn" :aria-label="`Share on ${n.name}`">
      <font-awesome-icon :icon="n.icon" />
    </a>

    <button type="button" class="share-btn" :aria-label="copied ? 'Link copied' : 'Copy link'" @click="copy">
      <font-awesome-icon :icon="copied ? 'fa-solid fa-check' : 'fa-solid fa-link'" />
    </button>
    <span class="sr-only" aria-live="polite">{{ copied ? 'Link copied' : '' }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { toAbsoluteUrl } from '~/config/seo'

const props = defineProps<{ title: string; path: string; text?: string | null }>()

// The canonical address, not localhost or a preview domain.
const url = computed(() => toAbsoluteUrl(props.path))

const networks = computed(() => {
  const u = encodeURIComponent(url.value)
  const t = encodeURIComponent(props.title)
  return [
    { name: 'Facebook', icon: 'fa-brands fa-facebook-f', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: 'X', icon: 'fa-brands fa-x-twitter', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'WhatsApp', icon: 'fa-brands fa-whatsapp', href: `https://wa.me/?text=${encodeURIComponent(`${props.title} ${url.value}`)}` },
    { name: 'email', icon: 'fa-solid fa-envelope', href: `mailto:?subject=${t}&body=${encodeURIComponent(`${props.title}\n${url.value}`)}` },
  ]
})

const canNativeShare = ref(false)
onMounted(() => { canNativeShare.value = typeof navigator !== 'undefined' && !!navigator.share })

const nativeShare = async () => {
  try {
    await navigator.share({ title: props.title, text: props.text || props.title, url: url.value })
  } catch { /* the visitor closed the share sheet */ }
}

const copied = ref(false)
const copy = async () => {
  try {
    await navigator.clipboard.writeText(url.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch { /* clipboard blocked: the other buttons still work */ }
}
</script>

<style scoped>
.share-btn {
  display: inline-flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.2);
  color: #fff;
  font-size: 0.9rem;
  transition: background-color 0.2s, border-color 0.2s;
}
.share-btn:hover,
.share-btn:focus-visible { background: var(--color-primary); border-color: var(--color-primary); }
</style>
