<!-- components/three/FloatingGeometry.vue -->
<!-- Full-bleed immersive background: a wide field of glowing shapes and drifting
     dust, with camera parallax on scroll and pointer movement. -->
<template>
  <div ref="containerEl" class="h-full w-full" aria-hidden="true"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useThreeScene } from '~/composables/useThreeScene'
import { makeVinylRecord } from '~/utils/threeMusic.js'

const props = defineProps({
  scrollProgress: {
    type: Number,
    default: 0,
  },
})

const containerEl = ref(null)
const three = useThreeScene(containerEl)

const pointer = { x: 0, y: 0 }
const handlePointerMove = (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1
  pointer.y = (e.clientY / window.innerHeight) * 2 - 1
}

function makeDust(THREE, count) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12
    positions[i * 3 + 2] = (Math.random() - 0.5) * 14
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const material = new THREE.PointsMaterial({
    size: 0.035,
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  return new THREE.Points(geometry, material)
}

onMounted(() => {
  const ctx = three.setup({ alpha: true, fov: 50 })
  if (!ctx) return
  const { scene, camera, renderer, THREE } = ctx

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1

  camera.position.set(0, 0, 8)
  scene.fog = new THREE.FogExp2(0x222222, 0.055)

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  scene.add(new THREE.AmbientLight(0xffffff, 0.35))
  const key = new THREE.PointLight(0xdc2751, 90, 26)
  key.position.set(4, 2, 5)
  scene.add(key)
  const rim = new THREE.PointLight(0xbcd4ff, 40, 26)
  rim.position.set(-4, -2, 4)
  scene.add(rim)

  const group = new THREE.Group()
  scene.add(group)

  // Abstract accents pushed out toward the far edges/corners, well clear of the
  // centre reading column where the heading and list copy sit.
  const abstractDefs = [
    { geo: new THREE.TorusGeometry(1.1, 0.09, 16, 100), pos: [-4.6, 1.8, -2], color: 0xdc2751, wireframe: false, speed: 0.12 },
    { geo: new THREE.TorusGeometry(0.7, 0.03, 12, 80), pos: [4.4, -0.4, -3.4], color: 0xffffff, wireframe: false, speed: -0.18 },
  ]

  const musicDefs = [
    { object: makeVinylRecord(THREE, 0.85, 0xdc2751), pos: [4.6, 1.9, -2.5], speed: 0.1, spin: true },
    { object: makeVinylRecord(THREE, 0.5, 0xffffff), pos: [-4.2, -1.7, -1], speed: -0.16, spin: true },
    { object: makeVinylRecord(THREE, 0.38, 0xffffff), pos: [3.4, -2.4, -2.6], speed: 0.22, spin: true },
  ]

  const meshes = [
    ...abstractDefs.map(({ geo, pos, color, wireframe, speed }) => {
      const material = wireframe
          ? new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: 0.45 })
          : new THREE.MeshPhysicalMaterial({ color, metalness: 0.4, roughness: 0.25, transparent: true, opacity: 0.7, emissive: color, emissiveIntensity: 0.2 })
      const mesh = new THREE.Mesh(geo, material)
      mesh.position.set(...pos)
      group.add(mesh)
      return { mesh, basePos: pos, speed }
    }),
    ...musicDefs.map(({ object, pos, speed, sway, spin }) => {
      object.position.set(...pos)
      group.add(object)
      return { mesh: object, basePos: pos, speed, sway, spin }
    }),
  ]

  const dust = makeDust(THREE, 400)
  scene.add(dust)

  if (prefersReducedMotion) {
    three.renderOnce()
    return
  }

  window.addEventListener('pointermove', handlePointerMove)

  three.start((elapsed) => {
    const progress = props.scrollProgress / 100

    group.rotation.y = progress * 0.5
    dust.rotation.y = elapsed * 0.01

    meshes.forEach(({ mesh, basePos, speed, sway, spin }, i) => {
      if (spin) {
        // Records turn on their own axis, tilted toward the viewer like on a deck.
        mesh.rotation.x = -0.9
        mesh.rotation.y = Math.sin(elapsed * 0.3 + i) * 0.25
        mesh.rotation.z = elapsed * speed * 4
      } else if (sway) {
        // Notes stay upright and rock like they're being played, instead of tumbling.
        mesh.rotation.y = Math.sin(elapsed * Math.abs(speed) * 2 + i) * 0.7
        mesh.rotation.z = Math.sin(elapsed * 0.6 + i) * 0.15
      } else {
        mesh.rotation.x = elapsed * speed
        mesh.rotation.y = elapsed * speed * 0.7
      }
      mesh.position.y = basePos[1] + Math.sin(elapsed * 0.5 + i) * 0.2
    })

    // Gentle parallax: camera drifts toward the pointer and drops slightly on scroll.
    camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.03
    camera.position.y += (-pointer.y * 0.8 - progress * 1.5 - camera.position.y) * 0.03
    camera.lookAt(0, -progress * 1.5, 0)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handlePointerMove)
  three.dispose()
})
</script>
