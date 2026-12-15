<!-- components/PolicyModal.vue -->
<!-- Privacy / Cookie policy in a single modal, driven by usePolicyModal(). Text lives in
     static/data/legal.json; the data controller comes from runtimeConfig.public.legal. -->
<template>
  <Teleport to="body">
    <Transition name="policy-modal">
      <div
          v-if="isOpen"
          class="fixed inset-0 z-[350] flex items-end justify-center bg-night/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          @click="close"
      >
        <div
            ref="dialogEl"
            role="dialog"
            aria-modal="true"
            :aria-label="doc.title"
            tabindex="-1"
            class="policy-dialog relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:max-h-[86vh] sm:rounded-3xl"
            @click.stop
        >
          <!-- Header -->
          <div class="relative bg-night px-6 pb-7 pt-9 text-center sm:px-10">
            <div class="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-primary/30 blur-[80px]"></div>
            <button
                type="button"
                class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                aria-label="Close"
                @click="close"
            >
              <font-awesome-icon :icon="['fas', 'times']" />
            </button>

            <p class="relative font-montserrat text-sm font-bold tracking-wide text-primary">{{ doc.kicker }}</p>
            <h2 class="relative mt-2 font-display text-4xl font-normal leading-tight text-white sm:text-5xl">{{ doc.title }}</h2>
            <p class="relative mt-3 font-montserrat text-xs text-white/50">{{ legal.updated }}</p>
          </div>

          <!-- Body -->
          <div class="overflow-y-auto overscroll-contain px-6 py-8 sm:px-10" data-lenis-prevent>
            <section v-for="section in sections" :key="section.title" class="policy-section">
              <h3 class="font-display text-2xl text-night">{{ section.title }}</h3>
              <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mt-3 font-montserrat text-[0.95rem] leading-relaxed text-gray-600">
                {{ paragraph }}
              </p>
            </section>

            <!-- Cookie table -->
            <div v-if="source === 'cookie'" class="mt-8">
              <h3 class="font-display text-2xl text-night">Cookies we use</h3>
              <div class="mt-4 overflow-x-auto rounded-2xl border border-gray-200">
                <table class="w-full min-w-[34rem] text-left font-montserrat text-sm">
                  <thead class="bg-gray-50 text-xs text-gray-500">
                    <tr>
                      <th class="px-4 py-3 font-semibold">Cookie</th>
                      <th class="px-4 py-3 font-semibold">Provider</th>
                      <th class="px-4 py-3 font-semibold">Purpose</th>
                      <th class="px-4 py-3 font-semibold">Duration</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-100 text-gray-600">
                    <tr v-for="row in legal.cookie.table" :key="row.name">
                      <td class="px-4 py-3 font-semibold text-night">{{ row.name }}</td>
                      <td class="px-4 py-3">{{ row.provider }}</td>
                      <td class="px-4 py-3">{{ row.purpose }}</td>
                      <td class="px-4 py-3">{{ row.duration }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button
                  type="button"
                  class="mt-6 inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  @click="openCookieSettings"
              >
                <font-awesome-icon :icon="['fas', 'cookie-bite']" class="text-xs" />
                Cookie settings
              </button>
            </div>

            <p v-else class="mt-8 font-montserrat text-sm text-gray-500">
              More about cookies in our
              <button type="button" class="font-semibold text-primary underline underline-offset-2" @click="open('cookie')">Cookie Policy</button>.
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import legal from '~/static/data/legal.json'

const config = useRuntimeConfig()
const { isOpen, source, close, open } = usePolicyModal()
const { openSettings } = useOptionalCookie('recaptcha')

const dialogEl = ref<HTMLElement | null>(null)

const doc = computed(() => legal[source.value])

// Fills {company}, {domain}, {vat}, {email}; the address is only mentioned when one is set.
const sections = computed(() => {
  const l = config.public.legal as Record<string, string>
  const values: Record<string, string> = {
    company: l.company,
    domain: l.domain,
    vat: l.vat,
    email: l.email || (config.public.mail as string) || '',
    addressPart: l.address ? `, based in ${l.address}` : '',
  }
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')

  return doc.value.sections.map((section) => ({
    title: fill(section.title),
    paragraphs: section.paragraphs.map(fill),
  }))
})

const openCookieSettings = () => {
  close()
  openSettings()
}

const lenis = () => (useNuxtApp().$lenis as { stop: () => void; start: () => void } | null) ?? null

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') close()
}

watch(isOpen, async (value) => {
  if (import.meta.server) return
  if (value) {
    lenis()?.stop()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    dialogEl.value?.focus()
  } else {
    lenis()?.start()
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
  }
})

onBeforeUnmount(() => {
  if (import.meta.server) return
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
  lenis()?.start()
})
</script>

<style scoped>
.policy-section + .policy-section {
  margin-top: 1.75rem;
}

.policy-modal-enter-active,
.policy-modal-leave-active {
  transition: opacity 0.25s ease;
}

.policy-modal-enter-active .policy-dialog,
.policy-modal-leave-active .policy-dialog {
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.policy-modal-enter-from,
.policy-modal-leave-to {
  opacity: 0;
}

.policy-modal-enter-from .policy-dialog,
.policy-modal-leave-to .policy-dialog {
  transform: translateY(24px);
}

@media (prefers-reduced-motion: reduce) {
  .policy-modal-enter-active,
  .policy-modal-leave-active,
  .policy-modal-enter-active .policy-dialog,
  .policy-modal-leave-active .policy-dialog {
    transition: none;
  }
}
</style>
