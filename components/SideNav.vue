<template>
  <div>
    <div class="sidenav-backdrop" ref="backdrop" @click="closeSidebar"></div>

    <div class="sidenav-panel" ref="sidemenu" role="dialog" aria-modal="true" aria-label="Menu">
      <span class="sidenav-glow" aria-hidden="true"></span>
      <button class="close-button text-white" aria-label="Close menu" @click="closeSidebar">
        <font-awesome-icon :icon="['fas', 'times']" class="w-[20px]" />
      </button>
      <nav class="mobile-menu">
          <ul class="text-primary font-poppins font-bold flex justify-center mt-5 text-2xl space-x-3">
            <li>
              <a :href="config.public.linkFacebook" target="_blank">
                <font-awesome-icon :icon="['fab', 'facebook']" class="w-[24px]" />
              </a>
            </li>
            <li>
              <a :href="config.public.linkInstagram" target="_blank">
                <font-awesome-icon :icon="['fab', 'instagram']" class="w-[24px]" />
              </a>
            </li>
            <li>
              <a :href="config.public.linkYoutube" target="_blank">
                <font-awesome-icon :icon="['fab', 'youtube']" class="w-[24px]" />
              </a>
            </li>
            <li>
              <a :href="config.public.linkTikTok" target="_blank">
                <font-awesome-icon :icon="['fab', 'tiktok']" class="w-[24px]" />
              </a>
            </li>

            <li>
              <a :href="`https://wa.me/${config.public.whatsApp_1}?text=Send%20Message%20to%20Start%20the%20Chat`"
                target="_blank">
                <font-awesome-icon :icon="['fab', 'whatsapp']" class="w-[24px]" />
              </a>
            </li>

          </ul>
          <div class="mt-8 px-4">
            <MainMenu mobile @navigate="closeSidebar()" />
            <a
                href="https://app.weddingdeejay.it/book-a-call"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-8 block rounded-full border border-white/30 px-6 py-4 text-center font-montserrat text-sm font-bold text-white"
                @click="closeSidebar()"
            >
              Book a call
            </a>
            <NuxtLink
                to="/quote"
                class="mt-3 block rounded-full bg-primary px-6 py-4 text-center font-montserrat text-sm font-bold text-white"
                @click="closeSidebar()"
            >
              Get your quote
            </NuxtLink>
            <a
                href="https://app.weddingdeejay.it"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-3 block rounded-full border border-white/30 px-6 py-4 text-center font-montserrat text-sm font-bold text-white"
                @click="closeSidebar()"
            >
              <font-awesome-icon :icon="['fas', 'user']" class="mr-2" />Login
            </a>
          </div>
      </nav>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { emitter as eventBus } from "../utils/eventBus";
import MainMenu from '~/components/MainMenu.vue';
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { useRoute, useRuntimeConfig, useNuxtApp } from "#app";

const sidemenu = ref(null);
const backdrop = ref(null);


const config = useRuntimeConfig();

const route = useRoute();

const isLinkActive = (slug) => {
  // Gestione speciale per l'homepage
  if (slug === '/') {
    return route.path === '/'
  }

  // Array di slug che devono essere attivi anche nelle sottopagine
  const parentSlugs = ['venues', 'artists', 'livesets', 'journal']

  if (parentSlugs.includes(slug)) {
    return route.path.startsWith('/' + slug)
  }

  return route.path === '/' + slug
}

let tl = null;
let isOpen = false;

const buildTimeline = () => {
  const { $gsap } = useNuxtApp();
  const items = sidemenu.value.querySelectorAll('.mobile-menu li, .mobile-menu > div > a');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  $gsap.set(sidemenu.value, { xPercent: 100 });
  tl = $gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  tl.set([backdrop.value, sidemenu.value], { visibility: 'visible' })
    .to(backdrop.value, { opacity: 1, duration: reduce ? 0.01 : 0.5, ease: 'power2.out' }, 0)
    .to(sidemenu.value, { xPercent: 0, duration: reduce ? 0.01 : 0.8, ease: 'expo.out' }, 0)
    .fromTo('.sidenav-glow', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: reduce ? 0.01 : 1.2 }, 0.1)
    .fromTo(
      items,
      { x: 40, opacity: 0, filter: 'blur(6px)' },
      { x: 0, opacity: 1, filter: 'blur(0px)', duration: reduce ? 0.01 : 0.7, stagger: reduce ? 0 : 0.06, clearProps: 'filter' },
      0.25
    )
    .fromTo('.close-button', { rotate: -90, opacity: 0 }, { rotate: 0, opacity: 1, duration: 0.5 }, 0.3);
};

const openSidebar = () => {
  if (isOpen) return;
  isOpen = true;
  if (!tl) buildTimeline();
  tl.timeScale(1).play();
};

const closeSidebar = () => {
  if (!isOpen || !tl) return;
  isOpen = false;
  // Reverse faster than the open, then hide so the panel isn't focusable/clickable.
  tl.timeScale(1.8).reverse();
};

const onKey = (e) => { if (e.key === 'Escape') closeSidebar(); };

onMounted(() => {
  eventBus.on('openSideNav', openSidebar);
  eventBus.on('closeSideNav', closeSidebar);
  window.addEventListener('keydown', onKey);
});

onBeforeUnmount(() => {
  eventBus.off('openSideNav', openSidebar);
  eventBus.off('closeSideNav', closeSidebar);
  window.removeEventListener('keydown', onKey);
  tl?.kill();
});
</script>


<style lang="scss" scoped>
.sidenav-backdrop {
  position: fixed;
  inset: 0;
  z-index: 998;
  opacity: 0;
  visibility: hidden;
  background: radial-gradient(circle at 80% 20%, rgb(220 39 81 / 0.18), transparent 55%), rgb(8 6 12 / 0.7);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}

.sidenav-panel {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 999;
  display: flex;
  flex-direction: column;
  width: 320px;
  max-width: 100%;
  height: 100dvh;
  overflow-y: auto;
  overflow-x: hidden;
  visibility: hidden;
  background: linear-gradient(160deg, rgb(24 19 33 / 0.96), rgb(15 13 20 / 0.98));
  border-left: 1px solid rgb(255 255 255 / 0.08);
  box-shadow: -30px 0 80px rgb(0 0 0 / 0.55);
  will-change: transform;
}

.sidenav-glow {
  position: absolute;
  top: -120px;
  right: -120px;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(220 39 81 / 0.35), transparent 70%);
  pointer-events: none;
}

.close-button {
  position: absolute;
  top: 20px;
  left: 12px;
  z-index: 1;
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.06);
  transition: background-color 0.2s;

  &:hover {
    background: rgb(255 255 255 / 0.14);
  }
}

.mobile-menu {
  position: relative;
  padding-top: 56px;
  padding-bottom: 32px;
}
</style>
