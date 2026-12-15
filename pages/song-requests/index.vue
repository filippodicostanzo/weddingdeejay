<!-- pages/song-requests/index.vue — the gate to the clients' music-requests area. -->
<template>
  <div ref="rootEl">
    <section class="relative flex min-h-[100svh] flex-col items-center justify-start overflow-hidden bg-night px-6 pb-10 pt-0">
      <!-- Atmosphere: moving light beams + a soft glow behind the ball -->
      <div class="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
        <ClientOnly>
          <LazyThreeSectionBackdrop variant="beams" />
        </ClientOnly>
      </div>
      <span class="pointer-events-none absolute left-1/2 top-[18%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" aria-hidden="true"></span>

      <!-- The mirror ball, hanging from the ceiling. The string is drawn to match the 3D cable
           (same width and steel look) and runs from the top of the page to the canvas edge. -->
      <div class="ball-rig relative z-10 flex flex-col items-center">
        <span class="ball-string" aria-hidden="true"></span>
        <div ref="ballEl" class="ball-canvas origin-center">
          <ClientOnly>
            <LazyThreeDiscoBall :parallax="false" />
          </ClientOnly>
        </div>
      </div>

      <!-- The lock -->
      <div ref="cardEl" class="relative z-10 -mt-9 w-full max-w-md rounded-[2rem] border border-white/15 bg-white/[0.06] p-8 text-center shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10">
        <p class="flex items-center justify-center gap-3 font-montserrat text-xs font-bold uppercase tracking-[0.3em] text-primary">
          <span class="h-px w-8 bg-primary"></span>
          Private area
          <span class="h-px w-8 bg-primary"></span>
        </p>
        <h1 class="mt-4 font-display text-4xl leading-[1.05] text-white sm:text-5xl">Welcome to <em class="text-primary">the booth.</em></h1>
        <p class="mt-4 font-montserrat text-sm leading-relaxed text-gray-300">
          Sign in with your couple account, or enter the password we sent you, to choose the songs of your night.
        </p>

        <p v-if="linking" class="mt-6 font-montserrat text-sm font-bold text-primary" role="status">Opening your booth…</p>
        <p v-if="linkExpired" class="mt-6 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 font-montserrat text-xs font-bold text-red-300" role="alert">
          This link has expired. Please sign in again from your portal.
        </p>

        <a
            href="https://app.weddingdeejay.it/song-requests"
            class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <font-awesome-icon icon="fa-solid fa-right-to-bracket" class="text-xs" />
          Sign in with your couple account
        </a>
        <p class="mt-6 font-montserrat text-[11px] font-bold uppercase tracking-[0.25em] text-gray-500">or use the password</p>

        <form class="mt-8" novalidate @submit.prevent="submit">
          <div class="relative">
            <font-awesome-icon icon="fa-solid fa-lock" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500" />
            <input
                v-model="pwd"
                :type="show ? 'text' : 'password'"
                autocomplete="current-password"
                placeholder="Password"
                aria-label="Password"
                :disabled="unlocking"
                class="quote-input !pl-11 !pr-12 text-center"
                :class="{ 'is-error': error }"
            >
            <button
                type="button"
                class="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                :aria-label="show ? 'Hide password' : 'Show password'"
                @click="show = !show"
            >
              <font-awesome-icon :icon="show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'" class="text-sm" />
            </button>
          </div>

          <p v-if="error" class="mt-3 font-montserrat text-xs font-bold text-red-400" role="alert">Wrong password, please try again.</p>

          <button
              type="submit"
              class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60"
              :disabled="unlocking"
          >
            {{ unlocking ? 'Unlocking…' : 'Unlock the booth' }}
            <font-awesome-icon icon="fa-solid fa-key" class="text-xs" />
          </button>
        </form>

        <NuxtLink v-if="hasAccess && !unlocking" to="/song-requests/songs" class="mt-5 inline-block font-montserrat text-xs font-bold text-gray-400 underline underline-offset-4 transition-colors hover:text-white">
          Already unlocked? Continue to your songs
        </NuxtLink>
      </div>

      <!-- Flash used by the unlock animation -->
      <div ref="flashEl" class="pointer-events-none fixed inset-0 z-[400] bg-white opacity-0" aria-hidden="true"></div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

usePrivateSeo()

const router = useRouter()
const route = useRoute()
const config = useRuntimeConfig()
const { checkAccess, setAccess } = useAuth()
const handoff = useCoupleHandoff()
const linking = ref(false)
const linkExpired = ref(false)

const pwd = ref('')
const show = ref(false)
const error = ref(false)
const unlocking = ref(false)
const hasAccess = ref(false)

const rootEl = ref(null)
const ballEl = ref<HTMLElement | null>(null)
const cardEl = ref<HTMLElement | null>(null)
const flashEl = ref<HTMLElement | null>(null)

let ctx: any
let errorTimer: ReturnType<typeof setTimeout> | undefined

const enter = () => {
  setAccess(true)
  try { sessionStorage.setItem('private_flash', '1') } catch {}
  router.push('/song-requests/songs')
}

const submit = () => {
  if (unlocking.value) return
  const currentYear = new Date().getFullYear()

  if (pwd.value !== config.public.privatePassword + currentYear) {
    error.value = true
    clearTimeout(errorTimer)
    errorTimer = setTimeout(() => (error.value = false), 3000)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { $gsap } = useNuxtApp() as any
      $gsap.fromTo(cardEl.value, { x: 0 }, { keyframes: { x: [-14, 14, -9, 9, -4, 0] }, duration: 0.55, ease: 'power2.out' })
    }
    return
  }

  unlocking.value = true
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return enter()

  // The booth opens: the card fades, the mirror ball rushes at the screen and everything flashes.
  const { $gsap } = useNuxtApp() as any
  const tl = $gsap.timeline({ onComplete: enter })
  tl.to(cardEl.value, { y: 40, opacity: 0, scale: 0.94, duration: 0.55, ease: 'power3.in' }, 0)
    .to(ballEl.value, { scale: 4.2, y: 120, duration: 1.4, ease: 'power3.in' }, 0.15)
    .to(flashEl.value, { opacity: 1, duration: 0.45, ease: 'power2.in' }, 1.0)
}

// Coming from the couples' portal: the token in the link (#t=...) replaces the password.
let handingOff = false
const handoffFromLink = async (routeHash = ''): Promise<boolean> => {
  if (handingOff) return false
  const token = handoff.consumeUrlToken(routeHash)
  if (!token) return false

  handingOff = true
  linking.value = true
  linkExpired.value = false
  try {
    await handoff.fetchEvent(token)
    setAccess(true)
    await router.push('/song-requests/songs') // the token is gone with the page: it is in the session
    return true
  } catch {
    linking.value = false
    linkExpired.value = true
    handingOff = false
    // Out of the address bar either way
    await router.replace({ path: route.path, hash: '' }).catch(() => {})
    return false
  }
}

// The fragment can show up in the router a moment after the page is mounted.
watch(() => route.hash, (hash) => { if (hash) handoffFromLink(hash) })

onMounted(async () => {
  hasAccess.value = checkAccess()

  await router.isReady()
  if (await handoffFromLink(route.hash)) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { $gsap } = useNuxtApp() as any
  ctx = $gsap.context(() => {
    $gsap.from(ballEl.value, { y: -160, opacity: 0, duration: 1.6, ease: 'elastic.out(1, 0.6)' })
    $gsap.from(cardEl.value, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.45 })
  }, rootEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
  clearTimeout(errorTimer)
})
</script>

<style scoped>
.ball-rig {
  /* Side of the (square) 3D canvas. */
  --ball: max(11rem, 26vh);
}

.ball-canvas {
  height: var(--ball);
  width: var(--ball);
}

/* The scene's cable is 0.04 units wide on a 6.18-unit-tall view: same ratio here. */
.ball-string {
  display: block;
  height: clamp(5rem, 11vh, 9rem);
  width: max(2px, calc(var(--ball) * 0.0065));
  background: linear-gradient(90deg, #7c808a 0%, #dfe1e6 45%, #8d919b 100%);
}
</style>
