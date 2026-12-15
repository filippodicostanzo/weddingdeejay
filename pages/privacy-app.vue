<!-- pages/privacy-app.vue -->
<template>
  <div ref="pageEl">
    <PageHero
        kicker="Legal"
        image="/images/header-quote.webp"
        crumb="App Privacy Policy"
        intro="How the Wedding Deejay App collects, uses and protects your personal data — and the rights you have over it."
    >
      <template #title>Privacy Policy for the <em class="text-primary">Wedding Deejay App</em></template>
    </PageHero>

    <section class="relative bg-night py-20 lg:py-28">
      <div class="container mx-auto px-6">
        <div class="grid gap-12 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-20">
          <!-- Table of contents -->
          <nav class="lg:sticky lg:top-28 lg:self-start" aria-label="On this page">
            <p class="mb-4 flex items-center gap-3 font-montserrat text-xs font-bold uppercase tracking-widest text-primary">
              <span class="h-px w-8 bg-primary"></span>
              On this page
            </p>
            <ol class="space-y-1 border-l border-white/10">
              <li v-for="(s, i) in sections" :key="s.id">
                <a
                    :href="`#${s.id}`"
                    class="-ml-px block border-l-2 py-2 pl-4 font-montserrat text-sm leading-snug transition-colors"
                    :class="active === s.id ? 'border-primary text-white' : 'border-transparent text-gray-500 hover:text-white'"
                    @click.prevent="scrollTo(s.id)"
                >
                  <span class="mr-2 text-primary/70">{{ pad(i + 1) }}</span>{{ s.title }}
                </a>
              </li>
            </ol>
          </nav>

          <!-- Articles -->
          <div class="space-y-6">
            <article
                v-for="(s, i) in sections"
                :id="s.id"
                :key="s.id"
                class="policy-card rounded-3xl border border-white/10 bg-white/5 p-8 lg:p-10"
            >
              <span class="font-display text-5xl leading-none text-primary/60">{{ pad(i + 1) }}</span>
              <h2 class="mt-3 font-display text-3xl leading-tight text-white lg:text-4xl">{{ s.title }}</h2>

              <p v-if="s.text" class="mt-5 font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">{{ s.text }}</p>
              <p v-if="s.intro" class="mt-5 font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">{{ s.intro }}</p>

              <!-- Sub-blocks (heading + text and/or list) -->
              <div
                  v-if="s.blocks"
                  class="mt-6 grid gap-4"
                  :class="s.grid ? 'sm:grid-cols-2' : ''"
              >
                <div v-for="b in s.blocks" :key="b.heading" class="rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:p-6">
                  <h3 class="font-montserrat text-sm font-bold text-white lg:text-base">{{ b.heading }}</h3>
                  <p v-if="b.text" class="mt-2 font-montserrat text-sm leading-relaxed text-gray-300">{{ b.text }}</p>
                  <ul v-if="b.list" class="mt-4 space-y-3">
                    <li v-for="item in b.list" :key="item" class="flex gap-4 font-montserrat text-sm leading-relaxed text-gray-300">
                      <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/50">
                        <span class="h-1.5 w-1.5 rounded-full bg-primary"></span>
                      </span>
                      {{ item }}
                    </li>
                  </ul>
                </div>
              </div>

              <!-- Plain list -->
              <ul v-if="s.list" class="mt-4 space-y-3">
                <li v-for="item in s.list" :key="item" class="flex gap-4 font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">
                  <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/50">
                    <span class="h-1.5 w-1.5 rounded-full bg-primary"></span>
                  </span>
                  {{ item }}
                </li>
              </ul>

              <p v-if="s.outro" class="mt-5 font-montserrat text-sm leading-relaxed text-gray-400">{{ s.outro }}</p>

              <!-- Contact details -->
              <ul v-if="s.id === 'contact'" class="mt-4 space-y-3">
                <li v-for="c in contacts" :key="c.label" class="font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">
                  <span class="mr-2 text-gray-500">{{ c.label }}:</span>
                  <a :href="c.href" class="text-white underline decoration-primary/50 underline-offset-4 transition-colors hover:text-primary">{{ c.value }}</a>
                </li>
              </ul>
            </article>

            <aside class="policy-card flex gap-4 rounded-3xl border border-dashed border-white/15 p-6 lg:p-8">
              <font-awesome-icon icon="fa-solid fa-circle-info" class="mt-1 shrink-0 text-primary" />
              <p class="font-montserrat text-sm italic leading-relaxed text-gray-400">
                Last updated: January 25, 2024 · Version 2.0
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>

    <PageCta
        kicker="Questions?"
        text="If anything in this policy is unclear, or you'd like to exercise your rights, get in touch — we're happy to help."
        secondary-to="/contacts"
        secondary-label="Contact us"
    >
      <template #title>Your data, <em class="text-primary">your call.</em></template>
    </PageCta>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

usePrivacySeo('app')
const config = useRuntimeConfig()

interface Block {
  heading: string
  text?: string
  list?: string[]
}

interface Section {
  id: string
  title: string
  text?: string
  intro?: string
  blocks?: Block[]
  grid?: boolean
  list?: string[]
  outro?: string
}

const sections: Section[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    text: 'Wedding Deejay ("we," "our," or "the App") is committed to protecting your privacy and personal data. This Privacy Policy explains what information we collect, how we use it, and what rights you have regarding your personal data. By using our App, you agree to the practices described in this policy. We encourage you to read this document carefully to understand our approach to handling your personal information.',
  },
  {
    id: 'data-collection',
    title: 'Information We Collect',
    blocks: [
      {
        heading: '2.1 Information You Provide',
        list: [
          'Name and surname for service personalization and account management',
          'Email address for authentication and essential communications',
          'Physical address for location-based services',
          'Music preferences and event details',
          'Payment information (processed securely through our payment providers)',
        ],
      },
      {
        heading: '2.2 Automatically Collected Information',
        list: [
          'Device information (operating system, device type, unique device identifiers)',
          'App usage data and analytics',
          'Location data (when authorized)',
          'Log data (IP address, access times, app features used)',
        ],
      },
    ],
  },
  {
    id: 'data-usage',
    title: 'How We Use Your Data',
    intro: 'We use your personal data for the following purposes:',
    grid: true,
    blocks: [
      { heading: 'Essential Operations', text: 'To provide our core services, authenticate users, and process payments' },
      { heading: 'Service Enhancement', text: 'To improve our app functionality, user experience, and develop new features' },
      { heading: 'Communication', text: 'To send service updates, security alerts, and support messages' },
      { heading: 'Security', text: 'To protect our services and users from fraud and unauthorized access' },
    ],
  },
  {
    id: 'legal-basis',
    title: 'Legal Basis for Processing',
    intro: 'We process your personal data under the following legal bases:',
    list: [
      'Contract fulfillment - to provide our services',
      'Legal obligation - to comply with applicable laws',
      'Legitimate interests - to improve our services and protect security',
      'Consent - for specific features requiring explicit approval',
    ],
  },
  {
    id: 'data-protection',
    title: 'Data Protection',
    intro: 'Security measures we put in place:',
    list: [
      'End-to-end encryption for sensitive data',
      'Two-factor authentication options',
      'Regular security audits and updates',
      'Secure data backups',
      'Strict access controls and staff training',
      'Industry-standard SSL/TLS encryption',
    ],
  },
  {
    id: 'user-rights',
    title: 'Your Rights',
    grid: true,
    blocks: [
      { heading: 'Right to Access', text: 'Request a copy of your personal data' },
      { heading: 'Right to Rectification', text: 'Correct inaccurate or incomplete data' },
      { heading: 'Right to Erasure', text: 'Request deletion of your data' },
      { heading: 'Right to Object', text: 'Object to certain data processing' },
    ],
  },
  {
    id: 'retention',
    title: 'Data Retention Period',
    intro: 'We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, including legal, accounting, or reporting requirements. When your data is no longer needed, it will be securely deleted or anonymized. Typically, we retain:',
    list: [
      'Account information: While your account is active plus 30 days after deletion',
      'Payment information: As required by tax laws (usually 7 years)',
      'Usage data: 12 months for analysis and service improvement',
    ],
  },
  {
    id: 'international',
    title: 'International Data Transfers',
    text: 'We may transfer your personal data to countries outside your residence jurisdiction. When we do, we ensure appropriate safeguards are in place through standard contractual clauses and adequate security measures. By using our App, you consent to these international transfers where necessary for providing our services.',
  },
  {
    id: 'contact',
    title: 'Contact Information',
    text: 'For any questions about your data privacy, please contact us:',
  },
]

const contacts = [
  { label: 'Email', value: config.public.mail, href: `mailto:${config.public.mail}` },
  { label: 'Phone', value: config.public.phone_1, href: `tel:${String(config.public.phone_1).replace(/\s+/g, '')}` },
  { label: 'Data Protection Officer', value: config.public.mail, href: `mailto:${config.public.mail}` },
]

const pad = (n: number) => String(n).padStart(2, '0')

const active = ref(sections[0].id)

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const { $lenis } = useNuxtApp() as any
  if ($lenis) $lenis.scrollTo(el, { offset: -110, duration: 1.2 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

const pageEl = ref(null)
let ctx: any

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp() as any
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {
    $gsap.utils.toArray('.policy-card').forEach((card: any) => {
      $gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 90%', once: true },
      })
    })

    // Highlight the section being read in the table of contents.
    sections.forEach((s) => {
      $ScrollTrigger.create({
        trigger: `#${s.id}`,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self: any) => {
          if (self.isActive) active.value = s.id
        },
      })
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
