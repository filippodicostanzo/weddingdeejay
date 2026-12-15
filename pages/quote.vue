<!-- pages/quote.vue — multi-step quote request: the wedding day first, then optional extras. -->
<template>
  <div ref="pageEl">
    <PageHero
        kicker="Request a quote"
        image="/images/header-quote.webp"
        crumb="Quote"
        intro="Tell us what you'd like us to soundtrack — the wedding day first, then the day before or after if you want them. It takes about two minutes."
    >
      <template #title>Let's build <em class="text-primary">your soundtrack.</em></template>
      <ul class="mx-auto flex flex-wrap justify-center gap-3">
        <li class="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          <span class="text-primary">6</span> quick steps
        </li>
        <li class="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-montserrat text-sm font-bold text-white backdrop-blur-md">
          No commitment
        </li>
      </ul>
    </PageHero>

    <section ref="wizardEl" class="relative overflow-clip bg-night py-16 lg:py-24">
      <span class="wizard-glow pointer-events-none absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full" aria-hidden="true"></span>

      <div class="container relative z-10 mx-auto px-6">
        <!-- Success -->
        <div v-if="submitted" class="mx-auto max-w-2xl py-12 text-center">
          <span class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl text-white shadow-2xl shadow-primary/30">
            <font-awesome-icon icon="fa-solid fa-check" />
          </span>
          <h2 class="mt-8 font-display text-5xl leading-tight text-white lg:text-6xl">Thank you, <em class="text-primary">{{ form.firstName || 'friend' }}.</em></h2>
          <p class="mt-5 font-montserrat text-base leading-relaxed text-gray-300">
            Your request is on its way. We'll get back to you soon with a personalised quote — and a
            video call if you'd like to get to know each other.
          </p>
          <div class="mt-9 flex flex-wrap justify-center gap-4">
            <NuxtLink to="/showcase" class="rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark">Watch our wedding films</NuxtLink>
            <NuxtLink to="/" class="rounded-full border border-white/25 px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10">Back to home</NuxtLink>
          </div>
        </div>

        <div v-else class="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:gap-14">
          <form id="quote" novalidate @submit.prevent="onSubmit">
            <!-- Stepper -->
            <ol class="mb-10 flex items-center" aria-label="Progress">
              <li v-for="(s, i) in markers" :key="s.key" class="flex items-center" :class="i < markers.length - 1 ? 'flex-1' : ''">
                <button
                    type="button"
                    class="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    :disabled="i > markerOf(furthest)"
                    :aria-current="i === markerOf(step) ? 'step' : undefined"
                    @click="goTo(i)"
                >
                  <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-montserrat text-sm font-bold transition-colors duration-300"
                      :class="i === markerOf(step) ? 'border-primary bg-primary text-white' : i < markerOf(step) ? 'border-primary text-primary' : 'border-white/20 text-white/40'"
                  >
                    <font-awesome-icon v-if="i < markerOf(step)" icon="fa-solid fa-check" class="text-xs" />
                    <template v-else>{{ i + 1 }}</template>
                  </span>
                  <span class="hidden font-montserrat text-xs font-bold uppercase tracking-widest xl:block" :class="i === markerOf(step) ? 'text-white' : 'text-white/40'">{{ s.label }}</span>
                </button>
                <span v-if="i < markers.length - 1" class="mx-3 h-px flex-1 bg-white/15">
                  <span class="block h-full origin-left bg-primary transition-transform duration-500" :style="{ transform: `scaleX(${i < markerOf(step) ? 1 : 0})` }"></span>
                </span>
              </li>
            </ol>

            <!-- Step content -->
            <div class="min-h-[26rem]">
              <Transition :name="direction" mode="out-in">
                <div :key="step">
                  <QuoteStepDetails v-if="step === 0" :form="form" :errors="errors" />
                  <QuoteStepContact v-else-if="step === 1" :form="form" :errors="errors" />
                  <QuoteStepMoments v-else-if="step === 2" :form="form" variant="day" :error="errors.moments" />
                  <QuoteStepMoments v-else-if="step === 3" :form="form" variant="extras" />
                  <QuoteStepSound v-else-if="step === 4" :form="form" />
                  <QuoteStepArtists
                      v-else
                      :key="currentArtistStep.option.key"
                      :form="form"
                      :option="currentArtistStep.option"
                      :artists="currentArtistStep.artists"
                      :position="step - BASE_STEPS + 1"
                      :total="artistSteps.length"
                  />
                </div>
              </Transition>
            </div>

            <!-- Navigation -->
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
                    v-if="isOptionalStep"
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
                >
                  Review & send
                  <font-awesome-icon icon="fa-solid fa-paper-plane" class="text-xs" />
                </button>
              </div>
            </div>

            <p v-if="formError" class="mt-6 rounded-2xl border border-red-400/30 bg-red-400/10 p-4 text-center font-montserrat text-sm text-red-300" role="alert">{{ formError }}</p>
            <RecaptchaNotice v-if="isLast" class="mt-6 text-center" />
          </form>

          <div class="lg:sticky lg:top-28">
            <QuoteSummary :form="form" />
          </div>
        </div>
      </div>
    </section>

    <QuoteRecap :open="showRecap" :form="form" :sending="sending" @close="showRecap = false" @confirm="sendRequest" @edit="editFromRecap" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import axios from 'axios'
import { useArtistService } from '~/api/services/artists'
import countries from '~/static/data/countries.json'
import { createQuoteForm, quoteBudgets, toHtmlEntities } from '~/composables/useQuoteForm'
import { buildQuoteEmail } from '~/utils/quoteEmail'

useQuoteSeo()

const config = useRuntimeConfig()
const { getToken: getRecaptchaToken, openSettings: openCookieSettings } = useRecaptcha()
const { getSortedArtists } = useArtistService()

const { data: artistsData, pending: artistsLoading } = await useAsyncData('quote-artists', () => getSortedArtists())
const artists = computed(() => artistsData.value ?? [])

// Order: when & where → who you are → what you want (big day, extras, sound) → one step per artist type.
const BASE_STEPS = 5
const baseSteps = [
  { key: 'details', label: 'Date & place' },
  { key: 'contact', label: 'You' },
  { key: 'day', label: 'The big day' },
  { key: 'extras', label: 'Extras' },
  { key: 'sound', label: 'Sound' },
]

const form = createQuoteForm()
const errors = reactive<Record<string, string>>({})

const step = ref(0)
const furthest = ref(0)
const direction = ref<'step-fwd' | 'step-back'>('step-fwd')
const sending = ref(false)
const submitted = ref(false)
const formError = ref('')

// One artists step for each artist type the visitor asked for (DJ, then sax, …) that has artists.
const artistSteps = computed(() =>
  quoteSound
    .filter((o) => o.category && form.sound.includes(o.key))
    .map((o) => ({ option: o, artists: artists.value.filter((a) => artistKey(a) === o.category) }))
    .filter((s) => s.artists.length)
)
const totalSteps = computed(() => BASE_STEPS + artistSteps.value.length)
const currentArtistStep = computed(() => artistSteps.value[Math.max(0, step.value - BASE_STEPS)] ?? artistSteps.value[0])

// The stepper shows the five base steps plus a single "Artists" marker covering all artist steps.
const markers = computed(() => (artistSteps.value.length ? [...baseSteps, { key: 'artists', label: 'Artists' }] : baseSteps))
const markerOf = (i: number) => Math.min(i, BASE_STEPS)

const isLast = computed(() => step.value === totalSteps.value - 1)
const isOptionalStep = computed(() => step.value >= 3)

const clearErrors = () => Object.keys(errors).forEach((k) => delete errors[k])

const validate = (index: number): boolean => {
  clearErrors()
  if (index === 2 && !form.moments.length) errors.moments = 'Pick at least one moment of the wedding day.'
  if (index === 0) {
    if (!form.date) errors.date = 'Please choose your wedding date.'
    if (form.venue.trim().length < 3) errors.venue = 'Tell us the venue (or where you plan to celebrate).'
    if (form.city.trim().length < 2) errors.city = 'Please enter the city.'
    if (!form.guests || form.guests < 1) errors.guests = 'An approximate number is fine.'
  }
  if (index === 1) {
    if (form.firstName.trim().length < 2) errors.firstName = 'Please enter your first name.'
    if (form.lastName.trim().length < 2) errors.lastName = 'Please enter your last name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Please enter a valid email.'
    if (!form.country) errors.country = 'Please select your country.'
    if (!form.consent) errors.consent = 'Please accept the privacy policy to continue.'
  }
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

const goTo = (marker: number) => {
  // The "Artists" marker leads to the first artist step.
  const target = marker >= BASE_STEPS ? BASE_STEPS : marker
  if (markerOf(step.value) === marker || target > furthest.value) return
  direction.value = target > step.value ? 'step-fwd' : 'step-back'
  clearErrors()
  step.value = target
  scrollToWizard()
}

const next = () => {
  if (!validate(step.value)) return
  direction.value = 'step-fwd'
  step.value = Math.min(step.value + 1, totalSteps.value - 1)
  furthest.value = Math.max(furthest.value, step.value)
  formError.value = ''
  scrollToWizard()
}

const back = () => {
  if (step.value === 0) return
  direction.value = 'step-back'
  clearErrors()
  step.value--
  scrollToWizard()
}

// ----- Submission: validate → recap dialog → confirm → send (same mail endpoint as before) -----
const showRecap = ref(false)

const onSubmit = () => {
  formError.value = ''
  // Re-check the required steps; jump back to the first one that needs attention.
  for (const i of [0, 1, 2]) {
    if (!validate(i)) {
      direction.value = 'step-back'
      step.value = i
      scrollToWizard()
      return
    }
  }
  showRecap.value = true
}

const editFromRecap = (target: number) => {
  showRecap.value = false
  direction.value = 'step-back'
  clearErrors()
  step.value = target
  scrollToWizard()
}


const sendRequest = async () => {
  formError.value = ''
  try {
    sending.value = true
    const token = await getRecaptchaToken('quote')
    const budget = quoteBudgets.find((b) => b.key === form.budget)?.label || 'Not specified'
    const country = countries.find((c) => c.code === form.country)?.name || form.country

    const { subject, html } = buildQuoteEmail({ form, country, budget })

    const data: Record<string, string> = {
      sender: config.public.contactMailSender as string,
      receiver: config.public.contactMailReceiver as string,
      namesender: 'Contact Form Wedding Deejay',
      name: toHtmlEntities(`${form.firstName} ${form.lastName}`),
      email: form.email,
      subject,
      ...(token ? { recaptcha: token } : {}),
      message: html,
    }

    const body = new URLSearchParams()
    Object.entries(data).forEach(([k, v]) => body.append(k, v))
    await axios.post(config.public.formEndpoint as string, body, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    })

    showRecap.value = false
    submitted.value = true
    scrollToWizard()
  } catch (error) {
    showRecap.value = false
    if (error instanceof RecaptchaConsentError) {
      formError.value = 'To send the form you need to accept Google reCAPTCHA cookies (spam protection).'
      openCookieSettings()
      return
    }
    console.error('Send error:', error)
    formError.value = 'An error occurred while sending your request. Please try again.'
  } finally {
    sending.value = false
  }
}

// Artists are tied to the sound picked: drop artists whose type was deselected.
watch(
  () => [...form.sound],
  () => {
    const allowed = quoteSound.filter((o) => o.category && form.sound.includes(o.key)).map((o) => o.category)
    form.artists = form.artists.filter((a) => allowed.includes(artistKey(a)))
    if (step.value > totalSteps.value - 1) step.value = totalSteps.value - 1
    furthest.value = Math.min(furthest.value, totalSteps.value - 1)
  }
)

// ----- Motion -----
const pageEl = ref(null)
let ctx: any

onMounted(() => {
  const { $gsap } = useNuxtApp() as any
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = $gsap.context(() => {
    $gsap.from('#quote, .wizard-glow', {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: wizardEl.value, start: 'top 85%', once: true },
    })
  }, pageEl.value)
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
