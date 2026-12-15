<!-- components/home/Journal.vue : latest articles of the journal. -->
<template>
  <section v-if="data.length" ref="sectionEl" class="relative overflow-clip bg-night py-24 lg:py-32">
    <div class="container relative z-10 mx-auto px-6">
      <div class="mx-auto max-w-2xl text-center">
        <p ref="kickerEl" class="mb-4 flex items-center justify-center gap-3 font-montserrat text-sm font-bold tracking-wide text-primary">
          <span class="h-px w-10 bg-primary"></span>
          The journal
          <span class="h-px w-10 bg-primary"></span>
        </p>
        <h2 ref="headingEl" class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-7xl">
          Ideas for your wedding music.
        </h2>
        <p class="mt-5 font-montserrat text-base leading-relaxed text-white/80 lg:text-lg">
          Practical advice on music, sound and planning, straight from our DJs and musicians.
        </p>
      </div>

      <ul class="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3">
        <li v-for="post in data" :key="post.id" class="journal-home-card">
          <JournalCard :post="post" />
        </li>
      </ul>

      <div class="mt-14 text-center">
        <NuxtLink to="/journal" class="inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 font-montserrat text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-105 hover:bg-primary-dark">
          Read the journal
          <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import type { JournalPost } from '~/api/types/journal'

withDefaults(defineProps<{ data?: JournalPost[] }>(), { data: () => [] })

const sectionEl = ref(null)
const kickerEl = ref(null)
const headingEl = ref(null)

let ctx: any

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp() as any
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionEl.value) return

  ctx = $gsap.context(() => {
    const { play: playHeading } = useSplitReveal(headingEl.value)
    $gsap.set(kickerEl.value, { opacity: 0, y: 16 })

    $ScrollTrigger.create({
      trigger: sectionEl.value,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        $gsap.to(kickerEl.value, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        playHeading({ delay: 0.15 })
      },
    })

    $gsap.utils.toArray('.journal-home-card').forEach((card: any, i: number) => {
      $gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
      })
    })
  }, sectionEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>
