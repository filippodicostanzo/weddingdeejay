<template>
  <nav :aria-label="mobile ? 'Mobile' : 'Main'">
    <!-- ============ Mobile: accordion ============ -->
    <ul v-if="mobile" class="space-y-1">
      <li v-for="item in menuData" :key="item.name">
        <NuxtLink
            v-if="item.to"
            :to="item.to"
            class="block rounded-xl px-4 py-3 font-display text-3xl text-white transition-colors"
            :class="isActive(item) ? 'text-primary' : ''"
            @click="emit('navigate')"
        >
          {{ item.name }}
        </NuxtLink>

        <template v-else>
          <button
              type="button"
              class="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-display text-3xl text-white"
              :class="isActive(item) ? 'text-primary' : ''"
              :aria-expanded="openGroup === item.name"
              @click="openGroup = openGroup === item.name ? null : item.name"
          >
            {{ item.name }}
            <font-awesome-icon
                icon="fa-solid fa-chevron-down"
                class="text-xs transition-transform duration-300"
                :class="openGroup === item.name ? 'rotate-180' : ''"
            />
          </button>
          <div class="grid transition-[grid-template-rows] duration-300" :style="{ gridTemplateRows: openGroup === item.name ? '1fr' : '0fr' }">
            <ul class="overflow-hidden">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink
                    :to="child.to"
                    class="block px-8 py-2 font-montserrat text-base text-white/70 transition-colors hover:text-white"
                    :class="route.path.startsWith(child.to) ? 'text-primary!' : ''"
                    @click="emit('navigate')"
                >
                  {{ child.name }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </template>
      </li>
    </ul>

    <!-- ============ Desktop: inline links with glass dropdowns ============ -->
    <ul v-else class="flex items-center gap-1">
      <li v-for="item in menuData" :key="item.name" class="menu-item relative">
        <NuxtLink
            v-if="item.to"
            :to="item.to"
            class="menu-link"
            :class="isActive(item) ? 'is-active' : ''"
        >
          {{ item.name }}
        </NuxtLink>

        <template v-else>
          <button
              type="button"
              class="menu-link"
              :class="isActive(item) ? 'is-active' : ''"
              aria-haspopup="true"
              :aria-expanded="openGroup === item.name"
              @click="openGroup = openGroup === item.name ? null : item.name"
              @keydown.esc="openGroup = null"
          >
            {{ item.name }}
            <font-awesome-icon icon="fa-solid fa-chevron-down" class="menu-chevron text-[9px]" />
          </button>

          <div class="menu-panel" :class="openGroup === item.name ? 'is-open' : ''">
            <ul class="w-72 rounded-2xl border border-white/10 bg-night/80 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink
                    :to="child.to"
                    class="block rounded-xl px-4 py-3 transition-colors hover:bg-white/10 focus-visible:bg-white/10"
                    @click="openGroup = null"
                >
                  <span class="block font-montserrat text-sm font-bold" :class="route.path.startsWith(child.to) ? 'text-primary' : 'text-white'">
                    {{ child.name }}
                  </span>
                  <span class="mt-0.5 block font-montserrat text-xs text-white/55">{{ child.description }}</span>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </template>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from '#app'
import menuData from '~/static/data/menu.json'

defineProps({
  mobile: Boolean,
})
const emit = defineEmits(['navigate'])

const route = useRoute()
const openGroup = ref(null)

const isActive = (item) => {
  const paths = item.to ? [item.to] : item.children.map((c) => c.to)
  return paths.some((p) => route.path === p || route.path.startsWith(p + '/'))
}

watch(() => route.path, () => { openGroup.value = null })
</script>

<style scoped>
.menu-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(255 255 255 / 0.85);
  transition: color 0.2s, background-color 0.2s;
}

.menu-link:hover,
.menu-link:focus-visible,
.menu-item:focus-within > .menu-link {
  color: #fff;
  background-color: rgb(255 255 255 / 0.1);
}

.menu-link {
  position: relative;
}

/* Active page: just a small dot under the label — no pill background, even on hover. */
.menu-link.is-active,
.menu-link.is-active:hover,
.menu-link.is-active:focus-visible,
.menu-item:focus-within > .menu-link.is-active {
  color: #fff;
  background-color: transparent;
}

.menu-link.is-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-primary);
  transform: translateX(-50%);
}

.menu-chevron {
  transition: transform 0.25s;
}

.menu-panel {
  position: absolute;
  left: 50%;
  top: 100%;
  padding-top: 0.75rem;
  transform: translate(-50%, 8px);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s, transform 0.25s, visibility 0.2s;
}

/* Open on hover (mouse), on keyboard focus, or when toggled by click (touch). */
.menu-item:hover > .menu-panel,
.menu-item:focus-within > .menu-panel,
.menu-panel.is-open {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}

.menu-item:hover .menu-chevron,
.menu-item:focus-within .menu-chevron {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .menu-panel,
  .menu-chevron {
    transition: none;
  }
}
</style>
