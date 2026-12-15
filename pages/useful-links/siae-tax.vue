<!-- pages/useful-links/siae-tax.vue -->
<template>
  <div ref="pageEl">
    <PageHero
        kicker="Useful links"
        image="/images/header-quote.webp"
        crumb="SIAE Tax"
        intro="Essential information about Italian music copyright fees for weddings — what they are, when they apply and how to handle them."
    >
      <template #title>Understanding the <em class="text-primary">SIAE tax</em> for your wedding in Italy.</template>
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
                class="siae-card rounded-3xl border border-white/10 bg-white/5 p-8 lg:p-10"
            >
              <span class="font-display text-5xl leading-none text-primary/60">{{ pad(i + 1) }}</span>
              <h2 class="mt-3 font-display text-3xl leading-tight text-white lg:text-4xl">{{ s.title }}</h2>

              <p v-if="s.text" class="mt-5 font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">{{ s.text }}</p>

              <template v-if="s.list">
                <p v-if="s.intro" class="mt-5 font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">{{ s.intro }}</p>
                <component :is="s.ordered ? 'ol' : 'ul'" class="mt-4 space-y-3">
                  <li v-for="(item, n) in s.list" :key="item" class="flex gap-4 font-montserrat text-sm leading-relaxed text-gray-300 lg:text-base">
                    <span
                        class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/50 text-[11px] font-bold text-primary"
                    >
                      <template v-if="s.ordered">{{ n + 1 }}</template>
                      <span v-else class="h-1.5 w-1.5 rounded-full bg-primary"></span>
                    </span>
                    {{ item }}
                  </li>
                </component>
                <p v-if="s.outro" class="mt-5 font-montserrat text-sm leading-relaxed text-gray-400">{{ s.outro }}</p>
              </template>
            </article>

            <aside class="siae-card flex gap-4 rounded-3xl border border-dashed border-white/15 p-6 lg:p-8">
              <font-awesome-icon icon="fa-solid fa-circle-info" class="mt-1 shrink-0 text-primary" />
              <p class="font-montserrat text-sm italic leading-relaxed text-gray-400">
                Note: This information is provided as a general guide. Rates and requirements may change. We
                recommend verifying current requirements with SIAE or your wedding planner.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>

    <PageCta
        kicker="Need a hand?"
        text="For more information about SIAE tax or planning your wedding in Italy, get in touch — we're happy to help."
        secondary-to="/contacts"
        secondary-label="Contact us"
    >
      <template #title>Planning music for <em class="text-primary">your wedding in Italy?</em></template>
    </PageCta>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useSiaeTaxSeo } from '~/composables/useSiaeTaxSeo'

useSiaeTaxSeo()

interface Section {
  id: string
  title: string
  text?: string
  intro?: string
  list?: string[]
  ordered?: boolean
  outro?: string
}

const sections: Section[] = [
  {
    id: 'what-is-siae',
    title: 'What is SIAE?',
    text: 'SIAE (Società Italiana degli Autori ed Editori) is the Italian Society of Authors and Publishers. It is the main copyright collecting agency in Italy, responsible for protecting intellectual property rights and collecting royalties for the use of copyrighted material, including music, during public events such as weddings.',
  },
  {
    id: 'what-is-siae-tax',
    title: 'What is SIAE Tax?',
    text: 'SIAE Tax is a mandatory fee that must be paid when copyrighted music is played at public or private events in Italy, including weddings. This tax ensures that artists, composers, and copyright holders receive fair compensation for the use of their work during your special day.',
  },
  {
    id: 'why-mandatory',
    title: 'Why is SIAE Tax Mandatory in Italy?',
    text: 'In Italy, the SIAE Tax is mandatory by law (Law on Copyright n. 633/1941) to protect intellectual property rights. Unlike some other countries, Italy has centralized this process through SIAE, making it the official body responsible for collecting and distributing royalties to artists and copyright holders.',
  },
  {
    id: 'when-to-pay',
    title: 'When Do I Need to Pay SIAE Tax?',
    intro: 'You must pay SIAE Tax if your wedding reception includes:',
    list: ['Live music performances', 'DJ services', 'Background music during dinner or cocktail hour', 'Any form of recorded music played in a venue'],
  },
  {
    id: 'how-much',
    title: 'How Much is the SIAE Tax?',
    intro: 'The SIAE Tax amount varies based on several factors:',
    list: ['The size of your venue', 'The type of music (live band, DJ, background music)', 'The duration of the music entertainment', 'The number of guests', 'Whether the venue is public or private'],
    outro: 'For specific rates, we recommend contacting SIAE directly or working with your wedding planner, as rates are updated annually.',
  },
  {
    id: 'how-to-pay',
    title: 'How Do I Pay the SIAE Tax?',
    intro: 'The SIAE Tax can be paid:',
    list: ['Online through the official SIAE website', 'At local SIAE offices', 'Through authorized intermediaries (wedding planners, entertainment providers)'],
    ordered: true,
    outro: 'Payment should be made before the event, and documentation should be kept available during the wedding.',
  },
  {
    id: 'tips',
    title: 'Tips for Handling SIAE Tax',
    list: [
      'Discuss SIAE Tax responsibility early in your planning process',
      'Include the tax in your wedding budget',
      'Ensure all contracts clearly state who is responsible for the payment',
      'Keep all SIAE documentation available during your wedding',
      'Work with experienced vendors who understand SIAE requirements',
    ],
    ordered: true,
  },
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
    $gsap.utils.toArray('.siae-card').forEach((card: any) => {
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
