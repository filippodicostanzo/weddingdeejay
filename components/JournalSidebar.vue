<!-- components/JournalSidebar.vue
     Filters for the journal. Every filter is a link to /journal/?category=…&year=…, so it works the same
     from the list and from an article, and a filtered view can be shared. Clicking the active one clears it. -->
<template>
  <aside class="space-y-10" aria-label="Journal filters">
    <form class="relative" role="search" @submit.prevent="search">
      <label for="journal-search" class="sr-only">Search the journal</label>
      <input
          id="journal-search"
          v-model="term"
          type="search"
          placeholder="Search articles…"
          class="w-full rounded-full border border-white/15 bg-white/5 py-3 pl-5 pr-12 font-montserrat text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
      >
      <button type="submit" aria-label="Search" class="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark">
        <font-awesome-icon icon="fa-solid fa-magnifying-glass" class="text-xs" />
      </button>
    </form>

    <section v-if="categories.length">
      <h2 class="side-title">Categories</h2>
      <ul class="space-y-1">
        <li v-for="c in categories" :key="c.identifier">
          <NuxtLink :to="link({ category: toggle('category', c.identifier) })" class="side-link" :class="{ 'is-active': filters.category === c.identifier }">
            <span>{{ c.name }}</span><span class="side-count">{{ c.count }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="years.length">
      <h2 class="side-title">Archive</h2>
      <ul class="space-y-1">
        <li v-for="y in years" :key="y.year">
          <NuxtLink :to="link({ year: toggle('year', String(y.year)) })" class="side-link" :class="{ 'is-active': filters.year === String(y.year) }">
            <span>{{ y.year }}</span><span class="side-count">{{ y.count }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="tags.length">
      <h2 class="side-title">Tags</h2>
      <ul class="flex flex-wrap gap-2">
        <li v-for="t in tags" :key="t.identifier">
          <NuxtLink :to="link({ tag: toggle('tag', t.identifier) })" class="tag-chip" :class="{ 'is-active': filters.tag === t.identifier }">
            #{{ t.name }}
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="recent.length">
      <h2 class="side-title">Latest articles</h2>
      <ul class="space-y-4">
        <li v-for="p in recent" :key="p.id">
          <NuxtLink :to="`/journal/${p.identifier}`" class="group flex gap-3">
            <img v-if="p.cover" :src="p.cover" :alt="p.cover_alt || p.title" loading="lazy" class="h-16 w-16 shrink-0 rounded-xl object-cover">
            <span>
              <span class="block font-montserrat text-sm font-semibold leading-snug text-white transition-colors group-hover:text-primary">{{ p.title }}</span>
              <time :datetime="p.published_at" class="mt-1 block font-montserrat text-xs text-gray-400">{{ formatJournalDate(p.published_at) }}</time>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <NuxtLink v-if="hasFilters" to="/journal/" class="inline-flex items-center gap-2 font-montserrat text-sm font-bold text-primary">
      <font-awesome-icon icon="fa-solid fa-xmark" class="text-xs" /> Clear filters
    </NuxtLink>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { JournalPost } from '~/api/types/journal'
import type { JournalFilters } from '~/utils/journal'

const props = withDefaults(defineProps<{
  posts: JournalPost[]
  filters?: JournalFilters
  /** Hide the "latest articles" block (the list already shows them). */
  hideRecent?: boolean
  /** The article being read, left out of the latest list. */
  currentId?: number
}>(), { filters: () => ({}), hideRecent: false })

const router = useRouter()

const categories = computed(() => {
  const map = new Map<string, { identifier: string; name: string; count: number }>()
  for (const p of props.posts) {
    if (!p.category) continue
    const c = map.get(p.category.identifier) ?? { ...p.category, count: 0 }
    c.count++
    map.set(c.identifier, c)
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name))
})

const years = computed(() => {
  const map = new Map<number, number>()
  for (const p of props.posts) {
    const y = journalYear(p.published_at)
    if (y) map.set(y, (map.get(y) ?? 0) + 1)
  }
  return [...map.entries()].map(([year, count]) => ({ year, count })).sort((a, b) => b.year - a.year)
})

const tags = computed(() => {
  const map = new Map<string, { identifier: string; name: string; count: number }>()
  for (const p of props.posts) {
    for (const t of p.tags) {
      const x = map.get(t.identifier) ?? { ...t, count: 0 }
      x.count++
      map.set(x.identifier, x)
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
})

const recent = computed(() =>
  props.hideRecent ? [] : props.posts.filter(p => p.id !== props.currentId).slice(0, 4)
)

const hasFilters = computed(() => Object.values(props.filters).some(Boolean))

// Clicking the active filter turns it off.
const toggle = (key: keyof JournalFilters, value: string) => (props.filters[key] === value ? undefined : value)

// A link keeps the other active filters and changes only the one clicked.
const link = (change: JournalFilters) => {
  const query: Record<string, string> = {}
  const next = { ...props.filters, ...change }
  for (const [k, v] of Object.entries(next)) if (v) query[k] = v as string
  return { path: '/journal/', query }
}

const term = ref(props.filters.q || '')
watch(() => props.filters.q, (q) => { term.value = q || '' })

const search = () => {
  router.push(link({ q: term.value.trim() || undefined }))
}
</script>

<style scoped>
.side-title {
  margin-bottom: 1rem;
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: #fff;
}
.side-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 0.75rem;
  padding: 0.55rem 0.9rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.9rem;
  color: rgb(255 255 255 / 0.8);
  transition: background-color 0.2s, color 0.2s;
}
.side-link:hover { background: rgb(255 255 255 / 0.08); color: #fff; }
.side-link.is-active { background: var(--color-primary); color: #fff; }
.side-count { font-size: 0.75rem; opacity: 0.65; }
.tag-chip {
  display: inline-block;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.2);
  padding: 0.3rem 0.85rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  color: rgb(255 255 255 / 0.85);
  transition: border-color 0.2s, background-color 0.2s;
}
.tag-chip:hover { border-color: #fff; }
.tag-chip.is-active { background: var(--color-primary); border-color: var(--color-primary); color: #fff; }
</style>
