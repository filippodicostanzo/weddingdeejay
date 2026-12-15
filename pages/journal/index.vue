<!-- pages/journal/index.vue -->
<template>
  <div ref="pageEl">
    <PageHero kicker="The journal" image="/images/header-showcase.webp" crumb="Journal" intro="Music, sound and planning advice from the people who play at your wedding, before you book a single thing.">
      <template #title>Notes from <em class="text-primary">the dance floor.</em></template>
    </PageHero>

    <section class="relative bg-night py-16 lg:py-24">
      <div class="container mx-auto px-6">
        <LoadSpinner v-if="loading" />

        <div v-else-if="error" class="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center font-montserrat text-red-300">
          Error loading the journal: {{ error.message }}
        </div>

        <p v-else-if="!posts.length" class="py-20 text-center font-montserrat text-gray-400">
          No articles yet. Check back soon.
        </p>

        <div v-else class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <p v-if="hasFilters" class="mb-8 font-montserrat text-sm text-gray-300" aria-live="polite">
              {{ filtered.length }} {{ filtered.length === 1 ? 'article' : 'articles' }} found
            </p>

            <p v-if="!filtered.length" class="py-16 text-center font-montserrat text-gray-400">
              No articles match these filters.
              <NuxtLink to="/journal/" class="font-bold text-primary">Clear filters</NuxtLink>
            </p>

            <ul v-else ref="gridEl" class="grid gap-x-6 gap-y-14 sm:grid-cols-2">
              <li v-for="post in filtered" :key="post.id" class="journal-item">
                <JournalCard :post="post" />
              </li>
            </ul>
          </div>

          <div class="lg:sticky lg:top-28 lg:self-start">
            <JournalSidebar :posts="posts" :filters="filters" hide-recent />
          </div>
        </div>
      </div>
    </section>

    <PageCta kicker="Planning your day?" secondary-to="/your-event" secondary-label="See how it works">
      <template #title>Let's turn the advice into <em class="text-primary">your night.</em></template>
    </PageCta>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'
import { useJournalService } from '~/api/services/journal'
import type { JournalPost } from '~/api/types/journal'
import type { JournalFilters } from '~/utils/journal'

const { getPosts } = useJournalService()

const { data, pending: loading, error } = await useAsyncData('journal-posts', () => getPosts())

const posts = computed<JournalPost[]>(() => data.value ?? [])

useJournalSeo(posts.value, 'list')

// Filters live in the URL (?category=…&year=…&tag=…&q=…), so they can be linked from an article and shared.
// They are read only after mount: the page is generated without a query string.
const route = useRoute()
const ready = ref(false)
const pick = (v: unknown) => (typeof v === 'string' && v ? v : null)
const filters = computed<JournalFilters>(() => ready.value
  ? { category: pick(route.query.category), tag: pick(route.query.tag), year: pick(route.query.year), q: pick(route.query.q) }
  : {})
const hasFilters = computed(() => Object.values(filters.value).some(Boolean))
const filtered = computed(() => filterJournalPosts(posts.value, filters.value))

const pageEl = ref(null)
const gridEl = ref(null)
let ctx: any

onMounted(() => {
  ready.value = true
  // The page is static, so the view counts are those of the last build: fetch the current ones quietly.
  getPosts().then((fresh) => { data.value = fresh }).catch(() => {})
  const { $gsap, $ScrollTrigger } = useNuxtApp() as any
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = $gsap.context(() => {
    if (!gridEl.value) return
    $gsap.set('.journal-item', { opacity: 0 })
    $ScrollTrigger.create({
      trigger: gridEl.value,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        $gsap.fromTo(
          '.journal-item',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' }
        ),
    })
  }, pageEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
