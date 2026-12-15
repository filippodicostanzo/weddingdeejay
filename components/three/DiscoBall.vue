<!-- components/three/DiscoBall.vue -->
<!-- A real WebGL mirror-ball: hundreds of individually-oriented square mirror
     tiles on a dark core (the classic 80s look, not a smooth sphere) + orbiting
     colour lights + scattered light-speck sparkles. No EffectComposer/bloom
     here — that post-processing chain doesn't preserve canvas transparency
     reliably, and this canvas has to sit over changing photo content behind it. -->
<template>
  <div ref="containerEl" class="h-full w-full" aria-hidden="true"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useThreeScene } from '~/composables/useThreeScene'

const props = defineProps({
  // 0-100, driven by the parent's own ScrollTrigger progress.
  scrollProgress: {
    type: Number,
    default: 0,
  },
  // Pointer parallax (the ball drifts a little towards the cursor). Turn it off when the ball
  // has to stay exactly on the axis of something else, like a string or a card.
  parallax: {
    type: Boolean,
    default: true,
  },
})

const containerEl = ref(null)
const three = useThreeScene(containerEl)
let pmrem
let removePointer

// A real disco ball is a dark core with many small flat mirror squares glued
// on top, each catching light independently — that's what makes it twinkle.
// A smooth subdivided sphere just looks like a frosted pearl.
function makeMirrorTiles(THREE, radius, tileSize) {
  // Ring-by-ring layout: each latitude band gets as many tiles as fit around
  // it, so the surface reads as a real tiled grid instead of a random scatter.
  const rings = Math.round((Math.PI * radius) / tileSize)
  const placements = []
  for (let r = 0; r < rings; r++) {
    const phi = ((r + 0.5) / rings) * Math.PI
    const ringRadius = Math.sin(phi)
    const inRing = Math.max(3, Math.round((2 * Math.PI * ringRadius * radius) / tileSize))
    for (let i = 0; i < inRing; i++) {
      const theta = (i / inRing) * Math.PI * 2 + (r % 2) * (Math.PI / inRing)
      placements.push([ringRadius * Math.cos(theta), Math.cos(phi), ringRadius * Math.sin(theta)])
    }
  }

  const tileGeo = new THREE.PlaneGeometry(tileSize * 0.9, tileSize * 0.9)
  const tileMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 1,
    roughness: 0.04,
    clearcoat: 1,
    envMapIntensity: 1.6,
    side: THREE.DoubleSide,
  })
  const mesh = new THREE.InstancedMesh(tileGeo, tileMat, placements.length)

  const dummy = new THREE.Object3D()
  const tint = new THREE.Color()
  placements.forEach(([x, y, z], i) => {
    dummy.position.set(x, y, z).multiplyScalar(radius)
    dummy.lookAt(0, 0, 0)
    // A few degrees of random tilt per tile is what makes each one flash on its own.
    dummy.rotateX((Math.random() - 0.5) * 0.14)
    dummy.rotateY((Math.random() - 0.5) * 0.14)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    tint.setHSL(0.58 + Math.random() * 0.1, 0.1, 0.78 + Math.random() * 0.22)
    mesh.setColorAt(i, tint)
  })
  mesh.instanceMatrix.needsUpdate = true
  mesh.instanceColor.needsUpdate = true
  return mesh
}

function makeGlowTexture(THREE, inner) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const g = canvas.getContext('2d')
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, inner)
  grad.addColorStop(0.45, inner.replace(/[\d.]+\)$/, '0.22)'))
  grad.addColorStop(0.75, inner.replace(/[\d.]+\)$/, '0.06)'))
  grad.addColorStop(1, 'rgba(220,39,81,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(canvas)
}

function makeSparkles(THREE, count) {
  const palette = [new THREE.Color(0xdc2751), new THREE.Color(0xf0d77a), new THREE.Color(0xffffff), new THREE.Color(0xffffff)]
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    const radius = 2.4 + Math.random() * 1.6
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(Math.random() * 2 - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)

    const c = palette[Math.floor(Math.random() * palette.length)]
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const material = new THREE.PointsMaterial({
    size: 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })

  return new THREE.Points(geometry, material)
}

onMounted(() => {
  const ctx = three.setup({ alpha: true, fov: 40 })
  if (!ctx) return
  const { scene, camera, renderer, THREE } = ctx

  camera.position.set(0, 0, 8.5)

  // Without tone mapping, the physically-correct point-light intensities below
  // blow straight past white.
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Mirror tiles need *something* to reflect — a small procedural "room" gives
  // them real-looking highlights without downloading an HDR image.
  pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture

  const ballGroup = new THREE.Group()
  scene.add(ballGroup)

  const radius = 1.8
  // Dark core so gaps between tiles read as grout lines, not see-through holes.
  const core = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 0.94, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.9, metalness: 0 })
  )
  ballGroup.add(core)

  const tiles = makeMirrorTiles(THREE, radius, 0.2)
  ballGroup.add(tiles)

  // Hanging rig: cable + cap stay still while the ball turns beneath them.
  const hang = new THREE.Group()
  hang.position.y = -0.9
  scene.add(hang)
  ballGroup.position.y = -0.9
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9bcc4, metalness: 1, roughness: 0.3 })
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.22, 24), steel)
  cap.position.y = radius + 0.08
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 8, 8), steel)
  cable.position.y = radius + 4.1
  hang.add(cap, cable)

  // Soft crimson halo behind the ball, so it feels lit by the room around it.
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(THREE, 'rgba(220,39,81,0.55)'),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
  }))
  // Kept inside the camera frame so the canvas edge never slices through the glow.
  halo.scale.set(5.6, 5.6, 1)
  halo.position.set(0, -0.9, -2)
  scene.add(halo)

  // Pointer parallax target (set below).
  const pointer = { x: 0, y: 0 }
  const onPointer = (e) => {
    if (!props.parallax) return
    pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
    pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
  }
  window.addEventListener('pointermove', onPointer, { passive: true })
  removePointer = () => window.removeEventListener('pointermove', onPointer)

  scene.add(new THREE.AmbientLight(0xffffff, 0.18))

  const rig = new THREE.Group()
  scene.add(rig)

  const lightSpecs = [
    { color: 0xdc2751, radius: 4.2, height: 1.4, speed: 0.6, intensity: 30 },
    { color: 0xf0d77a, radius: 3.6, height: -1.6, speed: -0.45, intensity: 26 },
    { color: 0x9fc3ff, radius: 4.6, height: 0.4, speed: 0.35, intensity: 22 },
    { color: 0xffffff, radius: 5, height: 2.2, speed: 0.5, intensity: 18 },
  ]
  const lights = lightSpecs.map((spec) => {
    const light = new THREE.PointLight(spec.color, spec.intensity, 20, 2)
    rig.add(light)
    return { light, ...spec }
  })

  const sparkles = makeSparkles(THREE, 220)
  scene.add(sparkles)

  if (prefersReducedMotion) {
    // No continuous RAF loop at all — just a settled, static pose.
    ballGroup.rotation.set(0.2, 0.6, 0)
    removePointer?.()
    lights.forEach(({ light, radius: r, height }, i) => light.position.set(r * Math.cos(i), height, r * Math.sin(i)))
    three.renderOnce()
    return
  }

  three.start((elapsed) => {
    const progress = props.scrollProgress / 100

    ballGroup.rotation.y = elapsed * 0.15 + progress * Math.PI * 1.5
    ballGroup.rotation.x = Math.sin(elapsed * 0.1) * 0.08 + pointer.y * 0.12
    ballGroup.position.x += (pointer.x * 0.18 - ballGroup.position.x) * 0.05
    hang.position.x = ballGroup.position.x
    halo.material.opacity = 0.8 + Math.sin(elapsed * 1.6) * 0.2

    lights.forEach(({ light, radius: r, height, speed }) => {
      const a = elapsed * speed
      light.position.set(Math.cos(a) * r, height + Math.sin(a * 0.7) * 0.6, Math.sin(a) * r)
    })

    sparkles.material.opacity = 0.55 + Math.abs(Math.sin(elapsed * 2.2)) * 0.45
    sparkles.rotation.y = elapsed * 0.05
    sparkles.rotation.x = elapsed * 0.03
  })
})

onBeforeUnmount(() => {
  removePointer?.()
  pmrem?.dispose()
  three.dispose()
})
</script>
