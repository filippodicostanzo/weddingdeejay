<!-- pages/song-requests/songs.vue — the private "music requests" experience for clients. -->
<template>
  <div ref="pageEl">
    <!-- White flash left over from the unlock animation on /private -->
    <div v-if="flash" ref="flashEl" class="pointer-events-none fixed inset-0 z-[400] bg-white" aria-hidden="true"></div>

    <PageHero
        kicker="Client area"
        image="/images/header-songs.webp"
        crumb="Your songs"
        intro="Choose the songs for the key moments of your night, share your playlists and tell us what never to play."
    >
      <template #title>Build your <em class="text-primary">dance floor.</em></template>
    </PageHero>

    <section ref="wizardEl" class="relative overflow-clip bg-night py-16 lg:py-24">
      <span class="wizard-glow pointer-events-none absolute -right-40 top-10 h-[40rem] w-[40rem] rounded-full" aria-hidden="true"></span>

      <div class="container relative z-10 mx-auto px-6">
        <!-- Not unlocked -->
        <div v-if="checked && !authenticated" class="py-20 text-center">
          <h2 class="font-display text-5xl text-white">This area is <em class="text-primary">private.</em></h2>
          <NuxtLink to="/song-requests" class="mt-8 inline-flex rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark">Enter the password</NuxtLink>
        </div>

        <!-- Success -->
        <div v-else-if="submitted" class="relative mx-auto max-w-3xl py-8 text-center">
          <div ref="burstEl" class="relative mx-auto h-24 w-24">
            <span class="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-4xl text-white shadow-2xl shadow-primary/40">
              <font-awesome-icon icon="fa-solid fa-compact-disc" class="animate-[spin_4s_linear_infinite]" />
            </span>
          </div>
          <p class="mt-8 font-montserrat text-xs font-bold uppercase tracking-[0.3em] text-primary">Request received</p>
          <h2 class="mt-3 font-display text-5xl leading-tight text-white lg:text-6xl">The dance floor <em class="text-primary">is ready.</em></h2>
          <p class="mx-auto mt-5 max-w-xl font-montserrat text-base leading-relaxed text-gray-300">
            Thank you{{ form.bride || form.groom ? ', ' + [form.bride, form.groom].filter(Boolean).join(' & ') : '' }}!
            Our management will go through your songs and playlists, and if anything needs clarifying we'll get in touch
            so that everything is exactly as you asked.
          </p>

          <!-- What happens next -->
          <ol class="mt-12 grid gap-4 text-left sm:grid-cols-3">
            <li v-for="(n, i) in next_steps" :key="n.title" class="rounded-3xl border border-white/10 bg-white/5 p-6">
              <span class="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary"><font-awesome-icon :icon="n.icon" /></span>
              <p class="mt-4 font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">Step {{ i + 1 }}</p>
              <h3 class="mt-1 font-display text-2xl leading-tight text-white">{{ n.title }}</h3>
              <p class="mt-2 font-montserrat text-sm leading-relaxed text-gray-400">{{ n.text }}</p>
            </li>
          </ol>

          <p v-if="copySent" class="mx-auto mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-montserrat text-sm text-gray-300">
            <font-awesome-icon icon="fa-solid fa-envelope-circle-check" class="text-primary" />
            A copy was sent to <strong class="text-white">{{ form.email }}</strong>
          </p>
          <p v-else class="mx-auto mt-8 max-w-md font-montserrat text-xs leading-relaxed text-gray-500">
            We couldn't send a copy to your email right now, but your requests reached us safely.
          </p>

          <div class="mt-9 flex flex-wrap justify-center gap-4">
            <button type="button" class="rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark" @click="backToStart">Send another list</button>
            <NuxtLink to="/" class="rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10">Back to home</NuxtLink>
          </div>
        </div>

        <div v-else-if="authenticated" class="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-14">
          <form id="songs" novalidate @submit.prevent="onSubmit">
            <!-- Stepper -->
            <ol class="mb-10 flex items-center" aria-label="Progress">
              <li v-for="(s, i) in steps" :key="s.key" class="flex items-center" :class="i < steps.length - 1 ? 'flex-1' : ''">
                <button
                    type="button"
                    class="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    :disabled="i > furthest"
                    :aria-current="i === step ? 'step' : undefined"
                    @click="goTo(i)"
                >
                  <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-montserrat text-sm font-bold transition-colors duration-300"
                      :class="i === step ? 'border-primary bg-primary text-white' : i < step ? 'border-primary text-primary' : 'border-white/20 text-white/40'"
                  >
                    <font-awesome-icon v-if="i < step" icon="fa-solid fa-check" class="text-xs" />
                    <template v-else>{{ i + 1 }}</template>
                  </span>
                  <span class="hidden font-montserrat text-xs font-bold uppercase tracking-widest xl:block" :class="i === step ? 'text-white' : 'text-white/40'">{{ s.label }}</span>
                </button>
                <span v-if="i < steps.length - 1" class="mx-3 h-px flex-1 bg-white/15">
                  <span class="block h-full origin-left bg-primary transition-transform duration-500" :style="{ transform: `scaleX(${i < step ? 1 : 0})` }"></span>
                </span>
              </li>
            </ol>

            <div class="min-h-[26rem]">
              <Transition :name="direction" mode="out-in">
                <div :key="step">
                  <PrivateStepEvent v-if="step === 0" :form="form" :errors="errors" />
                  <PrivateStepSongs v-else-if="step === 1" :form="form" />
                  <PrivateStepPlaylists v-else-if="step === 2" :form="form" />
                  <PrivateStepNotes v-else-if="step === 3" :form="form" />
                  <PrivateStepReview v-else :form="form" @edit="goTo" />
                </div>
              </Transition>
            </div>

            <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
              <button
                  v-if="step > 0"
                  type="button"
                  class="inline-flex items-center gap-2 font-montserrat text-sm font-bold text-gray-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  @click="back"
              >
                <font-awesome-icon icon="fa-solid fa-arrow-left" class="text-xs" />
                Back
              </button>
              <span v-else></span>

              <div class="flex items-center gap-4">
                <button
                    v-if="step >= 1 && !isLast"
                    type="button"
                    class="font-montserrat text-sm font-bold text-gray-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    @click="next"
                >
                  Skip
                </button>
                <button
                    v-if="!isLast"
                    type="button"
                    class="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    @click="next"
                >
                  Continue
                  <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
                </button>
                <button
                    v-else
                    type="submit"
                    class="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:opacity-60"
                    :disabled="sending"
                >
                  {{ sending ? 'Sending…' : 'Send my requests' }}
                  <font-awesome-icon icon="fa-solid fa-paper-plane" class="text-xs" />
                </button>
              </div>
            </div>

            <p v-if="formError" class="mt-6 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-center font-montserrat text-sm text-red-300" role="alert">{{ formError }}</p>
            <RecaptchaNotice v-if="isLast" class="mt-6 text-center" />
          </form>

          <div class="lg:sticky lg:top-28">
            <PrivateSetlist :form="form" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, nextTick, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'
import { createPrivateForm } from '~/composables/usePrivateForm'
import { toHtmlEntities } from '~/composables/useQuoteForm'
import { buildSongsEmail } from '~/utils/songsEmail'

useSongsSeo()

const config = useRuntimeConfig()
const { checkAccess } = useAuth()
const { getToken, openSettings: openCookieSettings } = useRecaptcha()
const handoff = useCoupleHandoff()

const steps = [
  { key: 'event', label: 'The event' },
  { key: 'songs', label: 'Songs' },
  { key: 'playlists', label: 'Playlists' },
  { key: 'notes', label: 'Notes' },
  { key: 'review', label: 'Review' },
]

const form = createPrivateForm()
const errors = reactive<Record<string, string>>({})

const authenticated = ref(false)
const checked = ref(false)
const flash = ref(false)

const step = ref(0)
const furthest = ref(0)
const direction = ref<'step-fwd' | 'step-back'>('step-fwd')
const sending = ref(false)
const submitted = ref(false)
const copySent = ref(false)
const formError = ref('')

const isLast = computed(() => step.value === steps.length - 1)

// Local yyyy-MM-dd of today (not UTC), to compare with the date picker value.
const todayIso = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const next_steps = [
  { icon: 'fa-solid fa-inbox', title: 'We received it', text: 'Your songs, playlists and notes are with our team.' },
  { icon: 'fa-solid fa-headphones', title: 'Management reviews it', text: 'We listen through your list and check it fits your timeline.' },
  { icon: 'fa-solid fa-comments', title: 'We reach out if needed', text: 'Any doubt and we\'ll contact you, so it all goes as requested.' },
]

const clearErrors = () => Object.keys(errors).forEach((k) => delete errors[k])

const validateEvent = () => {
  clearErrors()
  if (form.bride.trim().length < 2) errors.bride = 'Please enter the bride\'s name.'
  if (form.groom.trim().length < 2) errors.groom = 'Please enter the groom\'s name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Please enter a valid email.'
  if (!form.country) errors.country = 'Please select your country.'
  if (!form.date) errors.date = 'Please choose the event date.'
  else if (form.date < todayIso()) errors.date = 'The event date can\'t be in the past.'
  if (form.location.trim().length < 3) errors.location = 'Please tell us the venue or location.'
  if (!form.guests || form.guests < 1) errors.guests = 'An approximate number is fine.'
  return Object.keys(errors).length === 0
}

const wizardEl = ref<HTMLElement | null>(null)
const scrollToWizard = async () => {
  await nextTick()
  const { $lenis } = useNuxtApp() as any
  if (!wizardEl.value) return
  if ($lenis) $lenis.scrollTo(wizardEl.value, { offset: -10, duration: 0.9 })
  else wizardEl.value.scrollIntoView({ behavior: 'smooth' })
}

const goTo = (i: number) => {
  if (i === step.value || i > furthest.value) return
  direction.value = i > step.value ? 'step-fwd' : 'step-back'
  clearErrors()
  step.value = i
  scrollToWizard()
}

const next = () => {
  if (step.value === 0 && !validateEvent()) return
  direction.value = 'step-fwd'
  step.value++
  furthest.value = Math.max(furthest.value, step.value)
  formError.value = ''
  scrollToWizard()
}

const back = () => goTo(step.value - 1)

const backToStart = () => {
  Object.assign(form, createPrivateForm())
  submitted.value = false
  step.value = 0
  furthest.value = 0
  scrollToWizard()
}

// ----- Submission -----
const onSubmit = async () => {
  formError.value = ''
  if (!validateEvent()) {
    direction.value = 'step-back'
    step.value = 0
    scrollToWizard()
    return
  }

  try {
    sending.value = true
    const sender = config.public.contactMailSender as string
    const management = config.public.contactMailReceiver as string

    const post = async (data: Record<string, string>) => {
      const body = new URLSearchParams()
      Object.entries(data).forEach(([k, v]) => body.append(k, v))
      await axios.post(config.public.formEndpoint as string, body, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      })
    }

    // 1. The requests, to our management (this one must succeed).
    const token = await getToken('songs')
    const mail = buildSongsEmail(form)
    await post({
      sender,
      receiver: management,
      namesender: 'Contact Form Wedding Deejay',
      name: toHtmlEntities(`${form.bride} & ${form.groom}`),
      email: form.email,
      subject: mail.subject,
      ...(token ? { recaptcha: token } : {}),
      message: mail.html,
    })

    // The same requests, saved in the app as "to approve" (only for couples coming from the portal).
    // Best effort: the email to management already went out.
    try {
      await handoff.save(form)
    } catch (saveError) {
      console.warn('Requests not saved in the app', saveError)
    }

    // 2. A copy for the couple. Best effort: a failure here never turns a sent request into an error.
    copySent.value = false
    try {
      const copyToken = await getToken('songs')
      const copy = buildSongsEmail(form, { copy: true })
      await post({
        sender,
        receiver: form.email,
        namesender: 'Wedding Deejay',
        name: 'Wedding Deejay',
        email: management,
        subject: copy.subject,
        ...(copyToken ? { recaptcha: copyToken } : {}),
        message: copy.html,
      })
      copySent.value = true
    } catch (copyError) {
      console.warn('Copy email not sent', copyError)
    }

    submitted.value = true
    await nextTick()
    celebrate()
    scrollToWizard()
  } catch (error) {
    if (error instanceof RecaptchaConsentError) {
      formError.value = 'To send the form you need to accept Google reCAPTCHA cookies (spam protection).'
      openCookieSettings()
      return
    }
    console.error('Submit error:', error)
    formError.value = 'Something went wrong while sending your requests. Please try again.'
  } finally {
    sending.value = false
  }
}

// ----- Motion -----
const pageEl = ref(null)
const flashEl = ref<HTMLElement | null>(null)
const burstEl = ref<HTMLElement | null>(null)
let ctx: any

// Confetti burst from the spinning disc.
const celebrate = () => {
  if (!burstEl.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { $gsap } = useNuxtApp() as any
  const colors = ['#dc2751', '#f0d77a', '#ffffff', '#ff7a9c', '#7aa7ff']
  for (let i = 0; i < 80; i++) {
    const bit = document.createElement('span')
    const size = 6 + Math.random() * 8
    bit.style.cssText = `position:absolute;left:50%;top:50%;width:${size}px;height:${size * 0.5}px;background:${colors[i % colors.length]};border-radius:2px;pointer-events:none;z-index:50;`
    burstEl.value.appendChild(bit)
    const angle = Math.random() * Math.PI * 2
    const dist = 140 + Math.random() * 260
    $gsap.fromTo(
      bit,
      { x: 0, y: 0, rotation: 0, opacity: 1 },
      {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 80,
        rotation: Math.random() * 720 - 360,
        opacity: 0,
        duration: 1.6 + Math.random() * 0.8,
        ease: 'power3.out',
        onComplete: () => bit.remove(),
      }
    )
  }
}

onMounted(() => {
  authenticated.value = checkAccess()
  handoff.prefill(form) // couple coming from the portal: date, location, email already filled
  checked.value = true

  // Coming from the unlock animation: fade out the white flash.
  try {
    if (sessionStorage.getItem('private_flash')) {
      sessionStorage.removeItem('private_flash')
      flash.value = true
    }
  } catch {}

  const { $gsap } = useNuxtApp() as any
  nextTick(() => {
    if (flash.value && flashEl.value) {
      $gsap.to(flashEl.value, { opacity: 0, duration: 1.2, ease: 'power2.out', delay: 0.15, onComplete: () => (flash.value = false) })
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ctx = $gsap.context(() => {
      $gsap.from('#songs', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: wizardEl.value, start: 'top 85%', once: true },
      })
    }, pageEl.value)
  })
})

onBeforeUnmount(() => ctx?.revert())
</script>

<style scoped>
.wizard-glow {
  background: radial-gradient(circle, rgb(220 39 81 / 0.14), transparent 65%);
}

.step-fwd-enter-active,
.step-fwd-leave-active,
.step-back-enter-active,
.step-back-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.step-fwd-enter-from,
.step-back-leave-to {
  opacity: 0;
  transform: translateX(28px);
}

.step-fwd-leave-to,
.step-back-enter-from {
  opacity: 0;
  transform: translateX(-28px);
}

@media (prefers-reduced-motion: reduce) {
  .step-fwd-enter-active,
  .step-fwd-leave-active,
  .step-back-enter-active,
  .step-back-leave-active {
    transition: none;
  }
}
</style>
