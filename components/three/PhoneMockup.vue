<!-- components/three/PhoneMockup.vue -->
<!-- A floating 3D smartphone whose screen plays a tiny "wedding playlist" UI
     (drawn on a canvas texture): the progress bar advances and the equaliser
     bounces. It tilts gently toward the pointer. -->
<template>
  <div ref="containerEl" class="h-full w-full" aria-hidden="true"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useThreeScene } from '~/composables/useThreeScene'

const containerEl = ref(null)
const three = useThreeScene(containerEl)
let pmrem

const pointer = { x: 0, y: 0 }
const onPointer = (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1
  pointer.y = (e.clientY / window.innerHeight) * 2 - 1
}

const W = 1.5
const H = 3.1
const D = 0.14
const R = 0.24

function roundedRect(THREE, w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r)
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h)
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r)
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

const TRACKS = [
  ['First dance', 'Our song'],
  ['Aperitivo set', 'Lounge & sax'],
  ['Cake cutting', 'Surprise'],
  ['Last song', 'Everyone sings'],
]

// CanvasRenderingContext2D.roundRect is missing before Safari 16: fall back to a plain rectangle.
const roundRect = (g, x, y, w, h, r) => (g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h))

function drawScreen(g, t) {
  const w = 512
  const h = 1060
  // Background
  const bg = g.createLinearGradient(0, 0, 0, h)
  bg.addColorStop(0, '#2a0a17')
  bg.addColorStop(0.45, '#12101a')
  bg.addColorStop(1, '#0b0a10')
  g.fillStyle = bg
  g.fillRect(0, 0, w, h)

  // Header
  g.fillStyle = '#ffffff'
  g.font = '600 46px Georgia, serif'
  g.textAlign = 'left'
  g.fillText('Your playlist', 40, 120)
  g.fillStyle = 'rgba(255,255,255,0.55)'
  g.font = '500 24px Montserrat, Arial, sans-serif'
  g.fillText('Wedding day  ·  24 songs', 40, 160)

  // Track rows
  TRACKS.forEach(([title, sub], i) => {
    const y = 230 + i * 128
    const active = i === Math.floor(t / 4) % TRACKS.length
    g.fillStyle = active ? 'rgba(220,39,81,0.22)' : 'rgba(255,255,255,0.05)'
    g.beginPath()
    roundRect(g, 28, y, w - 56, 108, 22)
    g.fill()

    // Cover
    const cover = g.createLinearGradient(40, y + 14, 120, y + 94)
    cover.addColorStop(0, active ? '#dc2751' : '#4a4658')
    cover.addColorStop(1, active ? '#7a1230' : '#23212d')
    g.fillStyle = cover
    g.beginPath()
    roundRect(g, 44, y + 14, 80, 80, 16)
    g.fill()

    g.fillStyle = '#fff'
    g.font = '600 28px Montserrat, Arial, sans-serif'
    g.fillText(title, 146, y + 50)
    g.fillStyle = 'rgba(255,255,255,0.5)'
    g.font = '500 22px Montserrat, Arial, sans-serif'
    g.fillText(sub, 146, y + 82)

    if (active) {
      // Bouncing equaliser on the playing track
      g.fillStyle = '#dc2751'
      for (let b = 0; b < 4; b++) {
        const bh = 14 + (0.5 + 0.5 * Math.sin(t * 7 + b * 1.6)) * 30
        g.fillRect(w - 112 + b * 14, y + 70 - bh, 8, bh)
      }
    }
  })

  // Player
  const py = 790
  g.fillStyle = 'rgba(255,255,255,0.14)'
  g.beginPath()
  roundRect(g, 40, py, w - 80, 8, 4)
  g.fill()
  const progress = (t % 4) / 4
  g.fillStyle = '#dc2751'
  g.beginPath()
  roundRect(g, 40, py, (w - 80) * progress, 8, 4)
  g.fill()
  g.beginPath()
  g.arc(40 + (w - 80) * progress, py + 4, 11, 0, Math.PI * 2)
  g.fillStyle = '#fff'
  g.fill()

  // Play button
  g.fillStyle = '#dc2751'
  g.beginPath()
  g.arc(w / 2, 900, 54, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = '#fff'
  g.beginPath()
  g.moveTo(w / 2 - 14, 872)
  g.lineTo(w / 2 + 24, 900)
  g.lineTo(w / 2 - 14, 928)
  g.closePath()
  g.fill()
}

onMounted(() => {
  const ctx = three.setup({ alpha: true, fov: 38 })
  if (!ctx) return
  const { scene, camera, renderer, THREE } = ctx

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  camera.position.set(0, 0, 8.5)

  pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.8
  scene.add(new THREE.AmbientLight(0xffffff, 0.25))
  const key = new THREE.PointLight(0xdc2751, 80, 30)
  key.position.set(3, 2, 5)
  scene.add(key)
  const rim = new THREE.PointLight(0xbcd4ff, 40, 30)
  rim.position.set(-4, -1, 4)
  scene.add(rim)

  const phone = new THREE.Group()
  scene.add(phone)

  // Body: rounded slab with a bevelled edge, dark glossy metal.
  const body = new THREE.Mesh(
      new THREE.ExtrudeGeometry(roundedRect(THREE, W, H, R), {
        depth: D, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 6, curveSegments: 24,
      }),
      new THREE.MeshPhysicalMaterial({ color: 0x15141b, metalness: 0.9, roughness: 0.22, clearcoat: 1 })
  )
  body.geometry.translate(0, 0, -D / 2)
  phone.add(body)

  // Screen
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 1060
  const g = canvas.getContext('2d')
  drawScreen(g, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const screenW = W - 0.16
  const screenH = H - 0.16
  const screenGeo = new THREE.ShapeGeometry(roundedRect(THREE, screenW, screenH, R - 0.06), 24)
  // Map the shape's bounds onto the 0..1 texture space.
  const pos = screenGeo.attributes.position
  const uv = screenGeo.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + screenW / 2) / screenW, (pos.getY(i) + screenH / 2) / screenH)
  }
  const screen = new THREE.Mesh(screenGeo, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }))
  screen.position.z = D / 2 + 0.045
  phone.add(screen)

  // Camera "island" notch
  const notch = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.05, 0.28, 6, 12),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
  )
  notch.rotation.z = Math.PI / 2
  notch.position.set(0, screenH / 2 - 0.14, D / 2 + 0.05)
  phone.add(notch)

  // (The crimson glow lives in the page markup as a blurred CSS blob, so it can fade out
  // smoothly beyond this canvas instead of ending on its edge.)

  phone.rotation.set(0.1, -0.45, 0.08)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    three.renderOnce()
    return
  }

  window.addEventListener('pointermove', onPointer, { passive: true })

  let lastDraw = 0
  three.start((t) => {
    phone.position.y = Math.sin(t * 0.8) * 0.12
    phone.rotation.y += (-0.45 + Math.sin(t * 0.5) * 0.18 + pointer.x * 0.35 - phone.rotation.y) * 0.05
    phone.rotation.x += (0.1 + pointer.y * 0.15 - phone.rotation.x) * 0.05
    phone.rotation.z = 0.08 + Math.sin(t * 0.6) * 0.03

    // Redraw the screen at ~20fps; plenty for the progress bar and equaliser.
    if (t - lastDraw > 0.05) {
      lastDraw = t
      drawScreen(g, t)
      texture.needsUpdate = true
    }
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointer)
  pmrem?.dispose()
  three.dispose()
})
</script>
