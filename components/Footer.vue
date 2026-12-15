<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRuntimeConfig } from '#app';

const config = useRuntimeConfig();

const socialLinks = computed(() => [
  { icon: ['fab', 'instagram'], href: config.public.linkInstagram },
  { icon: ['fab', 'facebook-f'], href: config.public.linkFacebook },
  { icon: ['fab', 'youtube'], href: config.public.linkYoutube },
  { icon: ['fab', 'tiktok'], href: config.public.linkTikTok },
].filter(link => link.href))

const footerEl = ref(null)
const ctaEl = ref(null)

// 72 bars, each with its own tempo, delay and peak so the motion never looks like a loop.
const bars = Array.from({ length: 72 }, (_, i) => {
  const wave = 0.5 + 0.5 * Math.sin(i * 0.38)
  return {
    i,
    style: {
      '--peak': (0.35 + wave * 0.5 + ((i * 37) % 11) / 40).toFixed(2),
      '--dur': (0.9 + ((i * 53) % 17) / 10).toFixed(2) + 's',
      '--delay': -(((i * 29) % 23) / 10).toFixed(2) + 's',
    },
  }
})

let ctx

onMounted(() => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  ctx = $gsap.context(() => {
    $gsap.from(ctaEl.value, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: ctaEl.value, start: 'top 90%' },
    })

  }, footerEl.value)
})

onBeforeUnmount(() => {
  ctx?.revert()
})
</script>

<template>
  <footer ref="footerEl" class="relative overflow-hidden bg-fourth pt-16">

    <div class="container mx-auto px-6">

      <!-- CTA banner -->
      <div ref="ctaEl" class="flex flex-col items-center justify-between gap-8 border-b border-white/10 pb-14 mb-14 lg:flex-row lg:text-left text-center">
        <div>
          <h2 class="font-display text-5xl font-normal leading-[1.02] text-white lg:text-6xl">
            Ready to make your night unforgettable?
          </h2>
          <p class="mt-3 font-montserrat text-sm text-gray-400 lg:text-base">
            Tell us your date and venue — we'll take care of the rest.
          </p>
        </div>
        <NuxtLink
            to="/quote"
            class="inline-flex shrink-0 items-center gap-3 rounded-full bg-primary px-9 py-4 font-montserrat text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-105 hover:bg-primary-dark"
        >
          Get your quote
          <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-xs" />
        </NuxtLink>
      </div>

      <div class="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
        <div class="text-center lg:text-left">
          <div class="flex justify-center lg:justify-start">
            <Logo type="footer" />
          </div>
          <p class="font-montserrat text-sm leading-relaxed text-gray-400 mt-6 max-w-xs mx-auto lg:mx-0">
            Over 20 years of experience DJ'ing in the wedding and events industry. Choose from the
            best DJs in the wedding scene.
          </p>
        </div>

        <div class="grid gap-10 grid-cols-1 sm:grid-cols-3 lg:border-l lg:border-white/10 lg:pl-12">
          <div class="text-center lg:text-left">
            <h2 class="font-montserrat text-sm font-bold tracking-wide text-primary mb-6">Useful Links</h2>
            <ul class="space-y-3">
              <li>
                <nuxt-link to="/useful-links/siae-tax" class="footer-link group flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'chevron-right']" class="text-[10px] text-primary transition-transform group-hover:translate-x-1" />
                  <span>Siae Tax</span>
                </nuxt-link>
              </li>
              <li>
                <nuxt-link to="/song-requests" class="footer-link group flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'chevron-right']" class="text-[10px] text-primary transition-transform group-hover:translate-x-1" />
                  <span>Song requests</span>
                </nuxt-link>
              </li>
              <li>
                <nuxt-link to="/quote" class="footer-link group flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'chevron-right']" class="text-[10px] text-primary transition-transform group-hover:translate-x-1" />
                  <span>Quote</span>
                </nuxt-link>
              </li>
              <li>
                <nuxt-link to="/showcase" class="footer-link group flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'chevron-right']" class="text-[10px] text-primary transition-transform group-hover:translate-x-1" />
                  <span>Showcase</span>
                </nuxt-link>
              </li>
            </ul>
          </div>

          <div class="text-center lg:text-left">
            <h2 class="font-montserrat text-sm font-bold tracking-wide text-primary mb-6">Contact</h2>
            <ul class="space-y-3">
              <li>
                <nuxt-link to="/contacts" class="footer-link flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'map-marker-alt']" class="w-4 text-primary" />
                  <span>Amalfi Coast</span>
                </nuxt-link>
              </li>
              <li>
                <a :href="`tel:${config.public.phone_1}`" class="footer-link flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'phone']" class="w-4 text-primary" />
                  <span>{{ config.public.phone_1 }}</span>
                </a>
              </li>
              <li>
                <a :href="`https://wa.me/${config.public.whatsApp_1}?text=Send%20Message%20to%20Start%20the%20Chat`"
                  target="_blank" rel="noopener noreferrer" class="footer-link flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fab', 'whatsapp']" class="w-4 text-primary" />
                  <span>{{ config.public.phone_1 }}</span>
                </a>
              </li>
              <li>
                <a :href="`mailto:${config.public.mail}`" class="footer-link flex items-center justify-center gap-2.5 lg:justify-start">
                  <font-awesome-icon :icon="['fas', 'envelope']" class="w-4 text-primary" />
                  <span>{{ config.public.mail }}</span>
                </a>
              </li>
            </ul>
          </div>

          <div class="text-center lg:text-left">
            <h2 class="font-montserrat text-sm font-bold tracking-wide text-primary mb-6">Social</h2>
            <div class="flex justify-center gap-3 lg:justify-start">
              <a v-for="link in socialLinks" :key="link.icon[1]" :href="link.href" target="_blank" rel="noopener noreferrer"
                 class="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-primary hover:bg-primary">
                <font-awesome-icon :icon="link.icon" class="text-sm" />
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Animated equaliser: bars dance along the bottom edge, fading out upwards -->
    <div class="eq pointer-events-none mt-14 flex h-28 items-end gap-[3px] px-3 sm:h-40 sm:gap-1 lg:h-48" aria-hidden="true">
      <span v-for="bar in bars" :key="bar.i" class="eq-bar" :style="bar.style"></span>
    </div>

  </footer>

</template>

<style scoped>
.eq-bar {
  flex: 1;
  height: 100%;
  min-width: 0;
  border-radius: 999px 999px 0 0;
  background: linear-gradient(to top, rgb(220 39 81 / 0.9), rgb(220 39 81 / 0.35) 55%, rgb(220 39 81 / 0));
  transform-origin: bottom;
  transform: scaleY(var(--peak));
  animation: eq-dance var(--dur) ease-in-out var(--delay) infinite alternate;
}

/* Fewer bars on narrow screens */
@media (max-width: 639px) {
  .eq-bar:nth-child(n + 41) {
    display: none;
  }
}

@keyframes eq-dance {
  0% { transform: scaleY(0.12); }
  100% { transform: scaleY(var(--peak)); }
}

@media (prefers-reduced-motion: reduce) {
  .eq-bar {
    animation: none;
  }
}

.footer-link {
  font-family: var(--font-montserrat);
  font-size: 0.9375rem;
  color: rgb(156 163 175);
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: white;
}
</style>