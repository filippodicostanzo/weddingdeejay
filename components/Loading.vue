<template>
  <Transition :css="false" @leave="onLeave">
    <div v-if="isLoading" ref="rootEl" class="loader pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-night" role="status" aria-label="Loading">
      <div class="loader-glow pointer-events-none absolute inset-0"></div>
      <!-- Badge is inlined and split apart: the logo mark into its two strokes, the lettering into single letters -->
      <div ref="badgeEl" class="badge relative w-[min(66vw,320px)]" :class="armed ? 'opacity-100' : 'opacity-0'" v-html="badgeSvg"></div>
      <!-- Curved lower lip of the curtain. It hangs just below the screen, so the curtain covers the
           whole viewport (square corners included) and the curve only comes into view as it lifts. -->
      <div class="loader-lip pointer-events-none absolute inset-x-0 top-full h-[90px] bg-night" aria-hidden="true"></div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import rawBadge from '~/assets/images/badge.svg?raw'

// Strip the Illustrator wrapper so classes/ids can't leak into the page styles.
const badgeSvg = rawBadge
    .replace(/<\?xml[\s\S]*?\?>/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<defs>[\s\S]*?<\/defs>/, '')
    .replace(/<circle[^>]*\/>/g, '')
    .replace(/ id="Livello_1"/, ' aria-hidden="true"')

const isLoading = ref(true)
// Badge stays invisible until its starting pose is set, so the finished logo never flashes first.
const armed = ref(false)
const loaderDone = useState('loaderDone', () => false)

const rootEl = ref(null)
const badgeEl = ref(null)

const SVG_NS = 'http://www.w3.org/2000/svg'
const CENTER = 99.19
const PRIMARY = '#dc2751'
// >1 widens the gaps between the lettering's glyphs (angular spread around the ring).
const LETTER_SPREAD = 1.05
// Glyphs are drawn slightly smaller so the extra room reads as air between letters.
const LETTER_SCALE = 0.84

let spin
let letterEls = []
let markEls = []
let ringEl

const pageReady = () =>
    new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })

const make = (tag, attrs) => {
  const el = document.createElementNS(SVG_NS, tag)
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
  return el
}

const onLeave = (el, done) => {
  const { $gsap } = useNuxtApp()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (reduce) {
    $gsap.to(el, { opacity: 0, duration: 0.4, onComplete: done })
    loaderDone.value = true
    return
  }

  spin?.kill()

  // If frames are throttled the timeline never completes; don't leave the overlay up.
  let finished = false
  const complete = () => { if (!finished) { finished = true; loaderDone.value = true; done() } }
  setTimeout(complete, 3200)

  $gsap.timeline({ onComplete: complete })
      // Lettering bursts outward along its own radius, the mark swells.
      .to(letterEls, {
        x: (i, t) => t._ux * 70,
        y: (i, t) => t._uy * 70,
        opacity: 0,
        scale: 0.3,
        duration: 0.7,
        ease: 'power3.in',
        stagger: { each: 0.012, from: 'random' },
      }, 0)
      .to(ringEl, { opacity: 0, duration: 0.3 }, 0)
      .to(markEls, { scale: 1.6, opacity: 0, duration: 0.8, ease: 'power3.in' }, 0.2)
      // Curtain lifts away with a curved lower edge (the lip below the screen), like the arch in the hero.
      // `loaderDone` (which starts the page's own intro animations and WebGL work) is only raised once the
      // curtain is fully gone: starting heavy work mid-lift made the last part of the curtain stutter.
      .to(el, { y: () => -(window.innerHeight + 100), duration: 1.2, ease: 'expo.inOut' }, 0.55)
}

const runIntro = async () => {
  document.body.classList.add('overflow-y-auto')
  await nextTick()

  const { $gsap } = useNuxtApp()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const svg = badgeEl.value.querySelector('svg')

  const finish = () => {
    isLoading.value = false
  }

  if (reduce) {
    armed.value = true
    await pageReady()
    setTimeout(finish, 400)
    return
  }

  // ---- Split the artwork ---------------------------------------------------
  const rings = [...svg.querySelectorAll(':scope > g')]
  letterEls = [...svg.querySelectorAll(':scope > g > path')]

  // Each letter remembers its outward direction from the badge centre.
  letterEls.forEach((p) => {
    const b = p.getBBox()
    const dx = b.x + b.width / 2 - CENTER
    const dy = b.y + b.height / 2 - CENTER
    const len = Math.hypot(dx, dy) || 1
    p._ux = dx / len
    p._uy = dy / len
    p._angle = Math.atan2(dy, dx)
    p._cx = b.x + b.width / 2
    p._cy = b.y + b.height / 2
  })

  // Open up the tracking: spread each arc's letters further apart around the circle
  // (same radius, same orientation). Each letter sits in a wrapper that carries the
  // rotation, so the animation below can keep using the letter's own x/y/scale.
  rings.forEach((ring) => {
    const letters = [...ring.querySelectorAll(':scope > path')]
    if (!letters.length) return
    const first = letters[0]._angle
    const unwrapped = letters.map((l) => first + Math.atan2(Math.sin(l._angle - first), Math.cos(l._angle - first)))
    const mid = (Math.min(...unwrapped) + Math.max(...unwrapped)) / 2
    letters.forEach((l, i) => {
      const delta = ((unwrapped[i] - mid) * (LETTER_SPREAD - 1) * 180) / Math.PI
      const wrap = make('g', { transform: `rotate(${delta} ${CENTER} ${CENTER}) translate(${l._cx} ${l._cy}) scale(${LETTER_SCALE}) translate(${-l._cx} ${-l._cy})` })
      ring.insertBefore(wrap, l)
      wrap.appendChild(l)
    })
  })

  // Round separators between the two "WEDDING DEEJAY" groups, riding on the ring so
  // they turn with the lettering and animate in/out like the letters.
  ;[-1, 1].forEach((side) => {
    const dot = make('circle', { cx: CENTER + side * 77.8, cy: CENTER, r: 2.4, fill: PRIMARY })
    dot._ux = side
    dot._uy = 0
    rings[0].appendChild(dot)
    letterEls.push(dot)
  })

  // The mark is one path with two sub-paths (the loop stroke and the left leg):
  // split them so each can be drawn on its own.
  const mark = svg.querySelector(':scope > path')
  const parts = mark.getAttribute('d').split(/(?=M)/).filter(Boolean)
  markEls = parts.map((d) => {
    const p = make('path', { d, pathLength: 1, fill: PRIMARY, stroke: PRIMARY, 'stroke-width': 0.7, 'stroke-linejoin': 'round' })
    svg.insertBefore(p, mark)
    return p
  })
  mark.remove()

  // Progress ring: a hairline circle that draws itself around the lettering.
  const track = make('circle', { cx: CENTER, cy: CENTER, r: 97, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.12, 'stroke-width': 0.5 })
  ringEl = make('circle', { cx: CENTER, cy: CENTER, r: 97, fill: 'none', stroke: PRIMARY, 'stroke-width': 0.9, 'stroke-linecap': 'round', pathLength: 1 })
  // A bright spark that travels with the ring's leading edge.
  const sweepEl = make('circle', { cx: CENTER, cy: CENTER - 97, r: 1.8, fill: '#fff' })
  svg.append(track, ringEl, sweepEl)

  document.body.style.overflow = 'hidden'

  // ---- Initial state -------------------------------------------------------
  $gsap.set(rings, { svgOrigin: `${CENTER} ${CENTER}` })
  $gsap.set(letterEls, {
    opacity: 0,
    scale: 0.2,
    transformOrigin: '50% 50%',
    x: (i, t) => -t._ux * 26,
    y: (i, t) => -t._uy * 26,
  })
  $gsap.set(markEls, { fillOpacity: 0, strokeDasharray: 1, strokeDashoffset: 1, transformOrigin: '50% 50%' })
  $gsap.set(ringEl, { strokeDasharray: 1, strokeDashoffset: 1, rotation: -90, svgOrigin: `${CENTER} ${CENTER}` })
  $gsap.set(sweepEl, { opacity: 0 })
  armed.value = true

  // ---- Timeline ------------------------------------------------------------
  const progress = { v: 0 }
  const intro = $gsap.timeline()
      // 1. the mark is sketched in outline, loop first
      .to(markEls, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.25 }, 0.15)
      // 2. then floods with colour and gives a small pulse
      .to(markEls, { fillOpacity: 1, duration: 0.5, ease: 'power1.out' }, 1.0)
      .to(markEls, { strokeOpacity: 0, duration: 0.5 }, 1.2)
      .fromTo(markEls, { scale: 1 }, { scale: 1.06, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, 1.25)
      // 3. lettering flies in from the centre to its place on the ring
      .to(letterEls, {
        opacity: 1, scale: 1, x: 0, y: 0,
        duration: 0.9, ease: 'expo.out',
        stagger: { each: 0.03, from: 'start' },
      }, 0.7)
      // 4. progress ring closes around everything
      .to(progress, {
        v: 1, duration: 1.9, ease: 'power2.inOut',
        onUpdate: () => {
          ringEl.style.strokeDashoffset = 1 - progress.v
          const a = progress.v * Math.PI * 2 - Math.PI / 2
          sweepEl.setAttribute('cx', CENTER + 97 * Math.cos(a))
          sweepEl.setAttribute('cy', CENTER + 97 * Math.sin(a))
          sweepEl.style.opacity = progress.v > 0.02 && progress.v < 0.995 ? 1 : 0
        },
      }, 0.3)

  // Lettering keeps turning, slowly, until the loader is released.
  spin = $gsap.to(rings, { rotation: 360, duration: 16, ease: 'none', repeat: -1, svgOrigin: `${CENTER} ${CENTER}` })

  // Safety net: never hold the page hostage if animation frames are throttled (background tab).
  setTimeout(() => {
    document.body.style.overflow = ''
    finish()
  }, 7000)

  await Promise.all([pageReady(), new Promise((r) => intro.eventCallback('onComplete', r))])
  await new Promise((r) => setTimeout(r, 200))

  document.body.style.overflow = ''
  finish()
}

// The loader must never be able to trap the page: whatever goes wrong (an unsupported API in an
// older Safari, a stalled `load` event on a slow connection, a throttled tab), it is released.
onMounted(async () => {
  const release = () => {
    document.body.style.overflow = ''
    isLoading.value = false
    loaderDone.value = true
  }
  const failsafe = setTimeout(release, 8000)
  try {
    await runIntro()
  } catch (error) {
    console.error('Loader error', error)
    release()
  } finally {
    clearTimeout(failsafe)
  }
})
</script>

<style scoped>
.loader {
  will-change: transform;
  /* Last resort if JavaScript never runs or crashes before it can dismiss the loader:
     it fades away by itself and can't block touches. */
  animation: loader-failsafe 0.4s ease 10s forwards;
}

@keyframes loader-failsafe {
  to {
    opacity: 0;
    visibility: hidden;
  }
}

.loader-lip {
  border-radius: 0 0 50% 50% / 0 0 90px 90px;
}

.loader-glow {
  background: radial-gradient(40% 35% at 50% 48%, rgb(220 39 81 / 0.22), transparent 70%);
}

.badge :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.badge :deep(g path) {
  fill: #fff;
}
</style>
