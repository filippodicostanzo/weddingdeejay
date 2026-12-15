<!-- components/three/SectionBackdrop.vue -->
<!-- Animated WebGL backdrop for a section. `variant` picks the scene:
       lights     soft stage-light bokeh drifting slowly
       beams      stage spotlights sweeping from the top edge
       vinyl      big tilted records spinning at the sides
       waves      sound-wave rings pulsing outwards
     `light` re-tints everything for pale section backgrounds. The scene is only
     built once the section is close to the viewport, and pauses when off-screen. -->
<template>
  <!-- Kept deliberately faint: it should sit behind the copy, not compete with it. -->
  <div ref="containerEl" class="h-full w-full" :class="light ? 'opacity-60' : 'opacity-45'" aria-hidden="true"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useThreeScene } from '~/composables/useThreeScene'
import { makeVinylRecord } from '~/utils/threeMusic.js'

const props = defineProps({
  variant: {
    type: String,
    default: 'lights',
    validator: (v) => ['lights', 'beams', 'vinyl', 'waves'].includes(v),
  },
  light: { type: Boolean, default: false },
})

const containerEl = ref(null)
const three = useThreeScene(containerEl)

const pointer = { x: 0, y: 0 }
const onPointer = (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1
  pointer.y = (e.clientY / window.innerHeight) * 2 - 1
}

let started = false
let pmrem
let waitObserver

const PRIMARY = 0xdc2751

// ---- Scenes ----------------------------------------------------------------
// Each builder adds its objects to `scene` and returns a per-frame update(elapsed).

function buildLights(THREE, scene, light) {
  // Soft out-of-focus stage lights drifting slowly, like bokeh from a dance floor.
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const g = canvas.getContext('2d')
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(255,255,255,0.9)')
  grad.addColorStop(0.4, 'rgba(255,255,255,0.25)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  const texture = new THREE.CanvasTexture(canvas)

  const tints = light ? [PRIMARY, 0x1a1822] : [PRIMARY, 0xffffff, PRIMARY]
  const orbs = []
  for (let i = 0; i < 18; i++) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      color: tints[i % tints.length],
      transparent: true,
      opacity: 0.25 + Math.random() * 0.35,
      depthWrite: false,
      blending: light ? THREE.NormalBlending : THREE.AdditiveBlending,
    }))
    const s = 1 + Math.random() * 2.6
    sprite.scale.set(s, s, 1)
    sprite.position.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 9, -3 - Math.random() * 3)
    sprite.userData = { phase: Math.random() * 10, speed: 0.1 + Math.random() * 0.2, base: sprite.position.clone() }
    scene.add(sprite)
    orbs.push(sprite)
  }

  return (t) => {
    orbs.forEach((o) => {
      const { phase, speed, base } = o.userData
      o.position.x = base.x + Math.sin(t * speed + phase) * 0.8
      o.position.y = base.y + Math.cos(t * speed * 1.3 + phase) * 0.6
      o.material.opacity = 0.2 + (0.5 + 0.5 * Math.sin(t * 0.8 + phase)) * 0.35
    })
  }
}

function buildBeams(THREE, scene, light) {
  // Stage spotlights hanging from the top edge, slowly sweeping across the section.
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 256
  const g = canvas.getContext('2d')
  // Soft edges sideways ...
  const side = g.createLinearGradient(0, 0, 128, 0)
  side.addColorStop(0, 'rgba(255,255,255,0)')
  side.addColorStop(0.5, 'rgba(255,255,255,1)')
  side.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = side
  g.fillRect(0, 0, 128, 256)
  // ... and fading out along the beam's length.
  g.globalCompositeOperation = 'destination-in'
  const fade = g.createLinearGradient(0, 0, 0, 256)
  fade.addColorStop(0, 'rgba(0,0,0,1)')
  fade.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = fade
  g.fillRect(0, 0, 128, 256)
  const texture = new THREE.CanvasTexture(canvas)

  // Cone: a plane whose apex edge is pinched, hinged at the top.
  const geo = new THREE.PlaneGeometry(1, 1)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    if (pos.getY(i) > 0) pos.setX(i, pos.getX(i) * 0.08)
  }
  geo.translate(0, -0.5, 0)

  const colors = light ? [PRIMARY, 0x1a1822] : [PRIMARY, 0xffffff, PRIMARY, 0xbcd4ff]
  const defs = [
    { x: -7.5, w: 4.2, sweep: 0.5, speed: 0.22, phase: 0 },
    { x: -3.2, w: 3.2, sweep: 0.4, speed: 0.3, phase: 2 },
    { x: 3.2, w: 3.2, sweep: 0.4, speed: 0.26, phase: 4 },
    { x: 7.5, w: 4.2, sweep: 0.5, speed: 0.2, phase: 1 },
  ]
  const beams = defs.map((d, i) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      map: texture,
      color: colors[i % colors.length],
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: light ? THREE.NormalBlending : THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }))
    // Hinged well above the top edge (visible half-height is ~5.6 here), so the beams
    // arrive from out of frame instead of visibly starting mid-air.
    mesh.position.set(d.x, 9.5, -3)
    mesh.scale.set(d.w * 1.5, 19, 1)
    mesh.userData = d
    scene.add(mesh)
    return mesh
  })

  return (t) => {
    beams.forEach((m) => {
      const { sweep, speed, phase, x } = m.userData
      m.rotation.z = Math.sin(t * speed + phase) * sweep
      m.position.x = x + Math.sin(t * speed * 0.7 + phase) * 0.6
      m.material.opacity = 0.55 + (0.5 + 0.5 * Math.sin(t * 0.9 + phase * 2)) * 0.45
    })
  }
}

function buildVinyl(THREE, scene, light) {
  const defs = [
    { r: 2.6, pos: [-6.2, -0.6, -3.2], label: PRIMARY, speed: 0.5 },
    { r: 1.7, pos: [6.4, 1.6, -3.6], label: light ? 0x1a1822 : 0xffffff, speed: -0.7 },
    { r: 1.1, pos: [5.6, -2.6, -1.8], label: PRIMARY, speed: 0.9 },
  ]
  const records = defs.map(({ r, pos, label, speed }, i) => {
    const rec = makeVinylRecord(THREE, r, label)
    rec.position.set(...pos)
    rec.userData = { speed, base: pos, i }
    scene.add(rec)
    return rec
  })

  return (t) => {
    records.forEach((rec) => {
      const { speed, base, i } = rec.userData
      rec.rotation.x = -0.8
      rec.rotation.y = Math.sin(t * 0.25 + i) * 0.3
      rec.rotation.z = t * speed
      rec.position.y = base[1] + Math.sin(t * 0.5 + i * 2) * 0.25
    })
  }
}

function buildWaves(THREE, scene, light) {
  const RINGS = 4
  const rings = []
  for (let i = 0; i < RINGS; i++) {
    const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.012, 8, 128),
        new THREE.MeshBasicMaterial({ color: light ? PRIMARY : 0xffffff, transparent: true, opacity: 0 })
    )
    ring.userData.offset = i / RINGS
    ring.position.set(0, -1.5, -3)
    scene.add(ring)
    rings.push(ring)
  }

  return (t) => {
    rings.forEach((ring) => {
      // Each ring grows from the centre and fades as it travels outward.
      const life = (t * 0.12 + ring.userData.offset) % 1
      const s = 0.6 + life * 13
      ring.scale.set(s, s * 0.55, s)
      ring.rotation.x = 0.35
      ring.material.opacity = (1 - life) * (light ? 0.14 : 0.13) * Math.min(1, life * 6)
      ring.material.color.setHex(life < 0.5 ? PRIMARY : light ? PRIMARY : 0xffffff)
    })
  }
}

const builders = { lights: buildLights, beams: buildBeams, vinyl: buildVinyl, waves: buildWaves }

// ---- Lifecycle -------------------------------------------------------------

function start() {
  if (started) return
  started = true

  const ctx = three.setup({ alpha: true, fov: 50 })
  if (!ctx) return
  const { scene, camera, renderer, THREE } = ctx

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  camera.position.set(0, 0, 9)

  // Procedural studio environment so glossy/metal surfaces have something to reflect.
  pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.9

  scene.add(new THREE.AmbientLight(0xffffff, props.light ? 0.5 : 0.2))
  const key = new THREE.PointLight(PRIMARY, props.light ? 60 : 110, 30)
  key.position.set(4, 3, 6)
  scene.add(key)
  const fill = new THREE.PointLight(0xbcd4ff, props.light ? 30 : 45, 30)
  fill.position.set(-5, -2, 5)
  scene.add(fill)

  const update = builders[props.variant](THREE, scene, props.light)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  update(2)
  if (reduce) {
    three.renderOnce()
    return
  }

  window.addEventListener('pointermove', onPointer, { passive: true })
  three.start((t) => {
    update(t)
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.03
    camera.position.y += (-pointer.y * 0.5 - camera.position.y) * 0.03
    camera.lookAt(0, 0, 0)
  })
}

onMounted(() => {
  waitObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          waitObserver.disconnect()
          start()
        }
      },
      { rootMargin: '400px 0px' }
  )
  waitObserver.observe(containerEl.value)
})

onBeforeUnmount(() => {
  pmrem?.dispose()
  waitObserver?.disconnect()
  window.removeEventListener('pointermove', onPointer)
  three.dispose()
})
</script>
