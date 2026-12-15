<template>
  <header
      id="top"
      class="site-header fixed inset-x-0 top-0 z-40"
      :class="{ 'is-solid': solid, 'is-hidden': hidden }"
  >
    <div class="container mx-auto flex items-center justify-between gap-6 px-6 py-4 lg:py-5">
      <Logo type="header" />

      <div class="hidden items-center gap-4 lg:flex">
        <nav aria-label="Main">
          <MainMenu />
        </nav>
        <a
            href="https://app.weddingdeejay.it/book-a-call"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden whitespace-nowrap rounded-full border border-white/30 px-5 py-2.5 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:inline-block"
        >
          Book a call
        </a>
        <a
            href="https://app.weddingdeejay.it/book-a-call"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white xl:hidden"
            aria-label="Book a call"
            title="Book a call"
        >
          <font-awesome-icon :icon="['fas', 'calendar-check']" />
        </a>
        <NuxtLink
            to="/quote"
            class="whitespace-nowrap rounded-full bg-primary px-6 py-2.5 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Get your quote
        </NuxtLink>
        <a
            href="https://app.weddingdeejay.it"
            target="_blank"
            rel="noopener noreferrer"
            class="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Login"
            title="Login"
        >
          <font-awesome-icon :icon="['fas', 'user']" />
        </a>
      </div>

      <div class="flex items-center gap-3 lg:hidden">
      <a
          href="https://app.weddingdeejay.it"
          target="_blank"
          rel="noopener noreferrer"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="Login"
          title="Login"
      >
        <font-awesome-icon :icon="['fas', 'user']" />
      </a>
      <button
          type="button"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white backdrop-blur-md transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="Open menu"
          @click="openSideNav"
      >
        <font-awesome-icon :icon="['fas', 'bars']" />
      </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from '#app'
import Logo from '~/components/Logo.vue'
import MainMenu from '~/components/MainMenu.vue'
import { emitter as eventBus } from '../utils/eventBus'

const scrolled = ref(false)
const hidden = ref(false)
const solid = computed(() => scrolled.value)

let lastY = 0
let idleTimer

const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 40
  // Slide away when reading down, return as soon as the visitor scrolls back up.
  if (y <= 300) {
    clearTimeout(idleTimer)
    hidden.value = false
  } else if (y > lastY + 4) {
    // Scrolling down: slide away straight away.
    clearTimeout(idleTimer)
    hidden.value = true
  } else if (hidden.value && y < lastY) {
    // Scrolling up (or Lenis easing out): wait for the scroll to settle before returning,
    // so small backward ticks during the smooth-scroll glide don't make the bar flicker.
    clearTimeout(idleTimer)
    idleTimer = setTimeout(() => { hidden.value = false }, 200)
  }
  lastY = y
}

const openSideNav = () => {
  eventBus.emit('openSideNav')
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  clearTimeout(idleTimer)
})
</script>

<style scoped>
.site-header {
  background: linear-gradient(to bottom, rgb(15 13 20 / 0.55), transparent);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s, backdrop-filter 0.3s;
}

.site-header.is-solid {
  background: rgb(15 13 20 / 0.72);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  box-shadow: 0 1px 0 rgb(255 255 255 / 0.08);
}

.site-header.is-hidden {
  transform: translateY(-100%);
}

@media (prefers-reduced-motion: reduce) {
  .site-header { transition: none; }
}
</style>
