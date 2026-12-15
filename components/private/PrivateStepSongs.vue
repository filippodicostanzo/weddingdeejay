<!-- components/private/PrivateStepSongs.vue — step 2: a song for each key moment of the night.
     Moments can be reordered, removed and added; parent dances say who dances with whom. -->
<template>
  <div>
    <h2 class="font-display text-4xl leading-tight text-white lg:text-5xl">Pick the songs of <em class="text-primary">your night.</em></h2>
    <p class="mt-3 max-w-2xl font-montserrat text-sm leading-relaxed text-gray-400 lg:text-base">
      Search any song — you'll see the cover and can hear a 30-second preview. Keep the moments you need, remove the others, and put them in the order they'll happen.
    </p>

    <!-- Only the moments our service covers -->
    <div class="mt-6 flex gap-3 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 font-montserrat text-sm leading-relaxed text-amber-100/90" role="note">
      <font-awesome-icon icon="fa-solid fa-circle-info" class="mt-0.5 shrink-0 text-amber-300" />
      <p>
        Please choose songs only for the moments <strong class="text-white">covered by your Wedding Deejay service</strong>.
        Not sure? Check your contract or write to us: we'll tell you if a moment isn't included.
        <span v-if="form.services?.length" class="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span class="font-bold uppercase tracking-widest text-amber-100/70">Your service</span>
          <span v-for="s in form.services" :key="s" class="rounded-full border border-amber-300/50 bg-amber-300/15 px-3 py-1 font-bold text-white">{{ s }}</span>
        </span>
      </p>
    </div>

    <TransitionGroup name="moment" tag="ul" class="mt-8 grid gap-4">
      <li
          v-for="(item, i) in form.moments"
          :key="item.id"
          class="moment-row rounded-3xl border p-5 transition-colors duration-300"
          :class="item.song ? 'border-primary/60 bg-primary/10' : 'border-white/10 bg-white/5'"
      >
        <div class="mb-4 flex items-center gap-3">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm transition-colors" :class="item.song ? 'bg-primary text-white' : 'bg-white/10 text-primary'">
            <font-awesome-icon :icon="iconOf(item)" />
          </span>
          <div class="min-w-0 flex-1">
            <p class="font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">Moment {{ i + 1 }}</p>
            <h3 class="font-display text-2xl leading-tight text-white">{{ momentTitle(item) }}</h3>
          </div>

          <!-- Order + remove -->
          <div class="flex shrink-0 items-center gap-1.5">
            <button type="button" class="ctrl" :disabled="i === 0" :aria-label="`Move ${momentTitle(item)} up`" @click="move(i, -1)">
              <font-awesome-icon icon="fa-solid fa-arrow-up" />
            </button>
            <button type="button" class="ctrl" :disabled="i === form.moments.length - 1" :aria-label="`Move ${momentTitle(item)} down`" @click="move(i, 1)">
              <font-awesome-icon icon="fa-solid fa-arrow-down" />
            </button>
            <button type="button" class="ctrl hover:!border-red-400 hover:!text-red-400" :aria-label="`Remove ${momentTitle(item)}`" @click="remove(i)">
              <font-awesome-icon icon="fa-solid fa-trash-can" />
            </button>
          </div>
        </div>

        <!-- Entrance: where does it happen? -->
        <div v-if="item.entrance" class="mb-4 rounded-2xl bg-night/40 p-4">
          <p class="mb-2 font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">Where is this entrance?</p>
          <div class="flex flex-wrap gap-2">
            <button
                v-for="w in entranceWheres"
                :key="w"
                type="button"
                class="chip"
                :class="item.where === w ? 'chip-on' : ''"
                :aria-pressed="item.where === w"
                @click="item.where = w"
            >
              <template v-if="form.services?.length">
                <font-awesome-icon v-if="whereCovered(form, w)" icon="fa-solid fa-circle-check" class="mr-1.5 text-[11px] text-emerald-300" />
                <font-awesome-icon v-else icon="fa-solid fa-triangle-exclamation" class="mr-1.5 text-[11px] text-amber-300" />
              </template>{{ w }}
            </button>
            <button type="button" class="chip" :class="isOtherWhere(item) ? 'chip-on' : ''" :aria-pressed="isOtherWhere(item)" @click="chooseOtherWhere(item)">Somewhere else</button>
          </div>
          <p v-if="form.services?.length" class="mt-3 font-montserrat text-xs text-gray-400">
            Covered by your service: <strong class="text-gray-200">{{ form.services.join(', ') }}</strong>. The triangle marks the places that are not included.
          </p>
          <input
              v-if="isOtherWhere(item)"
              v-model="item.where"
              type="text"
              maxlength="30"
              placeholder="Where? (e.g. Ceremony, Beach, Terrace…)"
              class="quote-input mt-3"
              aria-label="Where is this entrance?"
          >
        </div>

        <!-- Outside our services -->
        <p v-if="!isCovered(form, item)" class="mb-4 flex gap-2 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-3 font-montserrat text-xs leading-relaxed text-amber-100/90" role="alert">
          <font-awesome-icon icon="fa-solid fa-triangle-exclamation" class="mt-0.5 shrink-0 text-amber-300" />
          This moment doesn't seem to be included in your service. You can still add it: we'll check it with you.
        </p>

        <!-- Parent dance: who dances, and with whom -->
        <div v-if="item.parent" class="mb-4 grid gap-4 rounded-2xl bg-night/40 p-4 sm:grid-cols-2">
          <fieldset>
            <legend class="mb-2 font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">Who dances</legend>
            <div class="flex flex-wrap gap-2">
              <button
                  v-for="d in dancers"
                  :key="d"
                  type="button"
                  class="chip"
                  :class="item.dancer === d ? 'chip-on' : ''"
                  :aria-pressed="item.dancer === d"
                  @click="item.dancer = d"
              >{{ d }}</button>
            </div>
          </fieldset>
          <fieldset>
            <legend class="mb-2 font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">Dancing with</legend>
            <div class="flex flex-wrap gap-2">
              <button
                  v-for="w in relatives"
                  :key="w"
                  type="button"
                  class="chip"
                  :class="item.withWho === w ? 'chip-on' : ''"
                  :aria-pressed="item.withWho === w"
                  @click="item.withWho = w"
              >{{ w }}</button>
              <button
                  type="button"
                  class="chip"
                  :class="isOther(item) ? 'chip-on' : ''"
                  :aria-pressed="isOther(item)"
                  @click="chooseOther(item)"
              >Someone else</button>
            </div>
            <input
                v-if="isOther(item)"
                v-model="item.withWho"
                type="text"
                maxlength="40"
                placeholder="Who? (e.g. grandmother, brother…)"
                class="quote-input mt-3"
                :aria-label="`Who does the ${item.dancer} dance with?`"
            >
          </fieldset>
        </div>

        <PrivateSongPicker :item="item" placeholder="Search a song or type Artist - Title" />

        <!-- Optional: which part of the song to play -->
        <div v-if="item.song" class="mt-4 flex flex-wrap items-end gap-4 rounded-2xl bg-night/40 p-4">
          <p class="w-full font-montserrat text-[10px] font-bold uppercase tracking-widest text-gray-500">
            Play only a part of the song? <span class="font-normal normal-case tracking-normal text-gray-600">(optional)</span>
          </p>
          <label class="block">
            <span class="mb-1.5 block font-montserrat text-xs text-gray-400">Start at</span>
            <input v-model="item.start" type="text" inputmode="numeric" maxlength="5" placeholder="0:00" class="quote-input !w-28 text-center" :aria-label="`${momentTitle(item)}: start time`" @input="item.start = clean(item.start)">
          </label>
          <label class="block">
            <span class="mb-1.5 block font-montserrat text-xs text-gray-400">End at</span>
            <input v-model="item.end" type="text" inputmode="numeric" maxlength="5" placeholder="3:30" class="quote-input !w-28 text-center" :aria-label="`${momentTitle(item)}: end time`" @input="item.end = clean(item.end)">
          </label>
          <p class="pb-3 font-montserrat text-xs text-gray-500">Minutes:seconds, e.g. 1:05</p>
        </div>
      </li>
    </TransitionGroup>

    <p v-if="!form.moments.length" class="mt-8 rounded-3xl border border-dashed border-white/15 p-8 text-center font-montserrat text-sm text-gray-400">
      No moments left. Add one below, or skip this step and we'll build the soundtrack for you.
    </p>

    <!-- Bring back a removed moment, or add your own -->
    <div class="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
      <p class="font-montserrat text-xs font-bold uppercase tracking-widest text-gray-500">Add a moment</p>

      <div class="mt-4 flex flex-wrap gap-2">
        <button type="button" class="chip" @click="form.moments.push(newEntrance())">
          <font-awesome-icon icon="fa-solid fa-plus" class="mr-1.5 text-[9px]" />Entrance
        </button>
        <button v-for="m in removedPresets" :key="m.key" type="button" class="chip" @click="restore(m)">
          <font-awesome-icon icon="fa-solid fa-plus" class="mr-1.5 text-[9px]" />{{ m.key === 'bride-parent' ? 'Bride with parent' : m.key === 'groom-parent' ? 'Groom with parent' : m.label }}
        </button>
      </div>

      <form class="mt-4 flex flex-wrap gap-3" @submit.prevent="addCustom">
        <input
            v-model="custom"
            type="text"
            maxlength="40"
            placeholder="Or name your own moment (e.g. Dinner toast)"
            class="quote-input min-w-0 flex-1"
            aria-label="Name of a new moment"
        >
        <button
            type="submit"
            class="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-montserrat text-sm font-bold text-white transition-colors hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <font-awesome-icon icon="fa-solid fa-plus" class="text-xs" />
          Add moment
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { privateMoments, newMoment, momentTitle } from '~/composables/usePrivateForm'
import type { PrivateFormState } from '~/composables/usePrivateForm'
import type { SongItem } from '~/components/private/PrivateSongPicker.vue'

const props = defineProps<{ form: PrivateFormState }>()

const dancers = ['Bride', 'Groom']
const relatives = ['Mother', 'Father']

const custom = ref('')
const preset = (id: string) => privateMoments.find((m) => m.key === id)
const iconOf = (item: SongItem) =>
  item.parent ? 'fa-solid fa-people-roof'
  : item.entrance ? 'fa-solid fa-door-open'
  : preset(item.id)?.icon ?? ceremonyMoments.find((c) => c.key === item.id)?.icon ?? 'fa-solid fa-star'

// "Somewhere else" is active as soon as the place is neither empty nor one of the usual ones.
const isOtherWhere = (item: SongItem) => !!item.where && !entranceWheres.includes(item.where)
const chooseOtherWhere = (item: SongItem) => {
  if (!isOtherWhere(item)) item.where = ' '
}

// "Someone else" is active as soon as the value is neither empty nor Mother/Father.
const isOther = (item: SongItem) => !!item.withWho && !relatives.includes(item.withWho)

// Presets the visitor removed can be brought back with one click.
// Entrances are added with their own button (there can be several); the ceremony moments
// are offered unless we know the ceremony is not part of the service.
const removedPresets = computed(() => {
  const ceremonyOk = !props.form.services?.length || props.form.services.includes('Ceremony')
  return [
    ...privateMoments.filter((m) => !props.form.moments.some((x) => x.id === m.key) && m.key !== 'entrance'),
    ...(ceremonyOk ? ceremonyMoments.filter((m) => !props.form.moments.some((x) => x.id === m.key)) : []),
  ]
})

// Selecting "Someone else" opens the text field (a single space keeps it open until they type).
const chooseOther = (item: SongItem) => {
  if (!isOther(item)) item.withWho = ' '
}

// Keep only digits and one colon (mm:ss).
const clean = (value = '') => value.replace(/[^\d:]/g, '').replace(/^(\d*:\d*).*$/, '$1')

const move = (i: number, dir: number) => {
  const j = i + dir
  if (j < 0 || j >= props.form.moments.length) return
  const list = props.form.moments
  ;[list[i], list[j]] = [list[j], list[i]]
}

const remove = (i: number) => props.form.moments.splice(i, 1)

const restore = (m: (typeof privateMoments)[number]) => {
  // Parent dances come back as parent dances (who dances, with whom)
  if (m.key === 'bride-parent') props.form.moments.push(newParentDance('Bride', m.key))
  else if (m.key === 'groom-parent') props.form.moments.push(newParentDance('Groom', m.key))
  else props.form.moments.push(newMoment(m.label, m.key))
}

const addCustom = () => {
  const label = custom.value.trim()
  if (!label) return
  props.form.moments.push(newMoment(label))
  custom.value = ''
}
</script>

<style scoped>
.ctrl {
  display: flex;
  height: 2rem;
  width: 2rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 1px solid rgb(255 255 255 / 0.2);
  font-size: 0.7rem;
  color: rgb(156 163 175);
  transition: color 0.2s, border-color 0.2s, opacity 0.2s;
}

.ctrl:hover:not(:disabled) {
  border-color: #dc2751;
  color: #fff;
}

.ctrl:disabled {
  opacity: 0.25;
  cursor: default;
}

.chip {
  display: inline-flex;
  align-items: center;
  border-radius: 9999px;
  border: 1px solid rgb(255 255 255 / 0.2);
  background: rgb(255 255 255 / 0.05);
  padding: 0.45rem 0.95rem;
  font-family: var(--font-montserrat), sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  color: rgb(255 255 255 / 0.85);
  transition: color 0.2s, border-color 0.2s, background-color 0.2s;
}

.chip:hover {
  border-color: #dc2751;
  color: #fff;
}

.chip-on {
  border-color: #dc2751;
  background: #dc2751;
  color: #fff;
}

/* Reordering: the cards glide to their new place. */
.moment-move,
.moment-enter-active,
.moment-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
}

.moment-enter-from,
.moment-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.98);
}

.moment-leave-active {
  position: absolute;
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .moment-move,
  .moment-enter-active,
  .moment-leave-active {
    transition: none;
  }
}
</style>
