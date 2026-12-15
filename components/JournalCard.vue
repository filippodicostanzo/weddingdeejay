<!-- components/JournalCard.vue : article card shared by the home section, the list and the related articles. -->
<template>
  <NuxtLink
      :to="`/journal/${post.identifier}`"
      class="journal-card group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >
    <div class="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-primary/60">
      <img
          v-if="post.cover"
          :src="post.cover"
          :alt="post.cover_alt || post.title"
          loading="lazy"
          class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      >
      <div v-else class="flex h-full w-full items-center justify-center text-white/20">
        <font-awesome-icon icon="fa-solid fa-newspaper" class="text-5xl" />
      </div>
      <span
          v-if="post.category"
          class="absolute left-4 top-4 rounded-full bg-night/70 px-3 py-1 font-montserrat text-xs font-bold text-white backdrop-blur-md"
      >
        {{ post.category.name }}
      </span>
    </div>

    <div class="flex flex-1 flex-col px-2 pt-5">
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 font-montserrat text-xs text-gray-400">
        <time :datetime="post.published_at">{{ formatJournalDate(post.published_at) }}</time>
        <span class="h-1 w-1 rounded-full bg-primary" aria-hidden="true"></span>
        <span>{{ post.reading_time }} min read</span>
        <span class="h-1 w-1 rounded-full bg-primary" aria-hidden="true"></span>
        <span class="inline-flex items-center gap-1.5">
          <font-awesome-icon icon="fa-solid fa-eye" class="text-[10px]" />
          {{ post.views ?? 0 }} {{ post.views === 1 ? 'view' : 'views' }}
        </span>
      </p>
      <h3 class="mt-2 font-display text-2xl leading-tight text-white transition-colors group-hover:text-primary">{{ post.title }}</h3>
      <p v-if="post.excerpt" class="mt-3 line-clamp-3 font-montserrat text-sm leading-relaxed text-gray-300">{{ post.excerpt }}</p>
      <span class="mt-auto inline-flex items-center gap-2 pt-4 font-montserrat text-sm font-bold text-primary">
        Read article
        <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs transition-transform group-hover:translate-x-1" />
      </span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { JournalPost } from '~/api/types/journal'

defineProps<{ post: JournalPost }>()
</script>
