<!-- pages/journal/[identifier]/index.vue -->
<template>
  <div>
    <LoadSpinner v-if="loading" />

    <section v-else-if="error" class="bg-night px-6 py-40 text-center font-montserrat text-red-300">
      Error loading the article: {{ error.message }}
    </section>

    <section v-else-if="!post" class="flex min-h-[70svh] flex-col items-center justify-center bg-night px-6 text-center">
      <h1 class="font-display text-5xl text-white">Article not found</h1>
      <p class="mt-4 font-montserrat text-gray-300">This article doesn't exist or is no longer available.</p>
      <NuxtLink to="/journal" class="mt-8 rounded-full bg-primary px-8 py-4 font-montserrat text-sm font-bold text-white transition-colors hover:bg-primary-dark">
        Back to the journal
      </NuxtLink>
    </section>

    <template v-else>
      <header class="relative overflow-hidden bg-night pb-20 pt-40 lg:pb-28 lg:pt-52">
        <div
            v-if="post.cover"
            class="absolute inset-0 scale-110 bg-cover bg-center opacity-45 blur-sm"
            :style="{ backgroundImage: `url('${post.cover}')` }"
            aria-hidden="true"
        ></div>
        <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-night via-night/75 to-night/45"></div>

        <div class="container relative z-10 mx-auto max-w-4xl px-6 text-center">
          <p class="mb-5 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
            <span class="h-px w-10 bg-primary"></span>
            {{ post.category?.name || 'Journal' }}
            <span class="h-px w-10 bg-primary"></span>
          </p>
          <h1 class="font-display text-4xl font-normal leading-[1.05] text-white lg:text-6xl">{{ post.title }}</h1>
          <p v-if="post.excerpt" class="mx-auto mt-6 max-w-2xl font-montserrat text-base leading-relaxed text-gray-300 lg:text-lg">{{ post.excerpt }}</p>
          <p class="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-montserrat text-sm text-gray-400">
            <span v-if="post.author">{{ post.author }}</span>
            <time :datetime="post.published_at">{{ formatJournalDate(post.published_at) }}</time>
            <span>{{ post.reading_time }} min read</span>
            <span class="inline-flex items-center gap-1.5" :title="`${views} views`">
              <font-awesome-icon icon="fa-solid fa-eye" class="text-xs" />
              {{ views }} {{ views === 1 ? 'view' : 'views' }}
            </span>
          </p>
          <div class="mt-6 flex justify-center">
            <ShareButtons :title="post.title" :path="`/journal/${post.identifier}`" :text="post.excerpt" />
          </div>
          <div class="mt-4 flex justify-center">
            <Breadcrumbs :title="post.title" />
          </div>
        </div>
      </header>

      <article class="bg-night pb-20">
        <div class="container mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div class="min-w-0">
          <img
              v-if="post.cover"
              :src="post.cover"
              :alt="post.cover_alt || post.title"
              class="mb-12 aspect-[16/9] w-full rounded-3xl object-cover"
          >

          <div class="journal-content" v-html="post.content"></div>

          <ul v-if="post.tags.length" class="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-8" aria-label="Tags">
            <li v-for="tag in post.tags" :key="tag.id" class="rounded-full border border-white/20 px-4 py-1.5 font-montserrat text-xs font-bold text-white/80">
              {{ tag.name }}
            </li>
          </ul>

          <div class="mt-10 border-t border-white/10 pt-8">
            <p class="mb-3 font-display text-2xl text-white">Enjoyed this article? Share it.</p>
            <ShareButtons :title="post.title" :path="`/journal/${post.identifier}`" :text="post.excerpt" />
          </div>

          <NuxtLink to="/journal" class="mt-10 inline-flex items-center gap-2 font-montserrat text-sm font-bold text-primary">
            <font-awesome-icon icon="fa-solid fa-arrow-left" class="text-xs" />
            All articles
          </NuxtLink>
          </div>

          <div class="lg:sticky lg:top-28 lg:self-start">
            <JournalSidebar :posts="allPosts" :current-id="post.id" />
          </div>
        </div>
      </article>

      <section v-if="post.related?.length" class="bg-night pb-24">
        <div class="container mx-auto px-6">
          <h2 class="mb-10 text-center font-display text-4xl text-white">Keep reading</h2>
          <ul class="grid gap-x-6 gap-y-12 md:grid-cols-3">
            <li v-for="item in post.related" :key="item.id"><JournalCard :post="item" /></li>
          </ul>
        </div>
      </section>

      <PageCta kicker="Planning your day?" secondary-to="/journal" secondary-label="More articles">
        <template #title>Let's talk about <em class="text-primary">your music.</em></template>
      </PageCta>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import LoadSpinner from '~/components/LoadSpinner.vue'
import { useJournalService } from '~/api/services/journal'

const route = useRoute()
const { getPostByIdentifier, getPosts, registerView } = useJournalService()

const identifier = String(route.params.identifier)
const { data: post, pending: loading, error } = await useAsyncData(
  `journal-${identifier}`,
  () => getPostByIdentifier(identifier)
)

// Same key as the list page: the articles of the sidebar are shared, not fetched twice.
const { data: postsData } = await useAsyncData('journal-posts', () => getPosts())
const allPosts = computed(() => postsData.value ?? [])

// The page is static, so the count baked at build time is stale: the browser counts the visit
// (once per article per session) and shows the fresh total.
const views = ref(post.value?.views ?? 0)
onMounted(async () => {
  if (!post.value) return
  const key = `journal-viewed-${post.value.identifier}`
  try {
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
  } catch { /* storage blocked: count anyway */ }
  const total = await registerView(post.value.identifier)
  if (total !== null) views.value = total
})

if (post.value) {
  useJournalSeo(post.value, 'single')
} else {
  useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
}
</script>

<style scoped>
/* Article body comes from the CMS as HTML: style the raw tags. */
.journal-content {
  font-family: var(--font-montserrat), sans-serif;
  font-size: 1.05rem;
  line-height: 1.85;
  color: rgb(255 255 255 / 0.82);
}
.journal-content :deep(h2) {
  margin: 2.8rem 0 1rem;
  font-family: var(--font-display);
  font-size: 2rem;
  line-height: 1.15;
  color: #fff;
}
.journal-content :deep(h3) {
  margin: 2rem 0 0.75rem;
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: #fff;
}
.journal-content :deep(p) { margin: 0 0 1.4rem; }
.journal-content :deep(a) { color: var(--color-primary); text-decoration: underline; text-underline-offset: 3px; }
.journal-content :deep(strong) { color: #fff; }
.journal-content :deep(ul),
.journal-content :deep(ol) { margin: 0 0 1.4rem 1.4rem; }
.journal-content :deep(ul) { list-style: disc; }
.journal-content :deep(ol) { list-style: decimal; }
.journal-content :deep(li) { margin-bottom: 0.4rem; }
.journal-content :deep(blockquote) {
  margin: 2rem 0;
  border-left: 3px solid var(--color-primary);
  padding-left: 1.4rem;
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-style: italic;
  color: #fff;
}
.journal-content :deep(img) { margin: 2rem 0 0.5rem; height: auto; max-width: 100%; border-radius: 1.25rem; }
.journal-content :deep(figure) { margin: 2rem 0; }
.journal-content :deep(figure img) { margin: 0; }
.journal-content :deep(figcaption) { margin-top: 0.6rem; font-size: 0.85rem; color: rgb(255 255 255 / 0.5); text-align: center; }
.journal-content :deep(hr) { margin: 2.5rem 0; border-color: rgb(255 255 255 / 0.12); }
</style>
