import * as THREE from 'three'
import type { Ref } from 'vue'

// Shared renderer/camera/RAF-loop lifecycle for the small WebGL scenes on the
// site. Each scene still builds its own objects/lights; this just owns the
// boilerplate: sizing, pausing when off-screen or the tab is hidden, and
// disposing GPU resources on unmount.
export function useThreeScene(containerRef: Ref<HTMLElement | null>) {
    let renderer: THREE.WebGLRenderer | null = null
    let scene: THREE.Scene | null = null
    let camera: THREE.PerspectiveCamera | null = null
    let clock: THREE.Clock | null = null
    let resizeObserver: ResizeObserver | null = null
    let intersectionObserver: IntersectionObserver | null = null
    let rafId = 0
    let isVisible = true

    const setup = ({ alpha = true, fov = 45, onResize }: { alpha?: boolean; fov?: number; onResize?: (w: number, h: number) => void } = {}) => {
        const el = containerRef.value
        if (!el) return null

        scene = new THREE.Scene()
        camera = new THREE.PerspectiveCamera(fov, el.clientWidth / el.clientHeight, 0.1, 100)
        clock = new THREE.Clock()

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(el.clientWidth, el.clientHeight)
        renderer.domElement.style.display = 'block'
        el.appendChild(renderer.domElement)

        resizeObserver = new ResizeObserver(() => {
            if (!el || !camera || !renderer) return
            camera.aspect = el.clientWidth / el.clientHeight
            camera.updateProjectionMatrix()
            renderer.setSize(el.clientWidth, el.clientHeight)
            onResize?.(el.clientWidth, el.clientHeight)
        })
        resizeObserver.observe(el)

        intersectionObserver = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting
        })
        intersectionObserver.observe(el)

        return { scene, camera, renderer, THREE }
    }

    const start = (onFrame: (elapsed: number) => void, customRender?: () => void) => {
        const tick = () => {
            rafId = requestAnimationFrame(tick)
            if (!isVisible || document.hidden || !renderer || !scene || !camera || !clock) return
            onFrame(clock.getElapsedTime())
            if (customRender) customRender()
            else renderer.render(scene, camera)
        }
        tick()
    }

    const renderOnce = () => {
        if (!renderer || !scene || !camera) return
        renderer.render(scene, camera)
    }

    const dispose = () => {
        cancelAnimationFrame(rafId)
        resizeObserver?.disconnect()
        intersectionObserver?.disconnect()
        scene?.traverse((obj) => {
            const mesh = obj as THREE.Mesh
            mesh.geometry?.dispose?.()
            const material = mesh.material as THREE.Material | THREE.Material[] | undefined
            if (material) {
                (Array.isArray(material) ? material : [material]).forEach((m) => m.dispose())
            }
        })
        renderer?.dispose()
        renderer?.domElement.remove()
        renderer = null
        scene = null
        camera = null
    }

    return { setup, start, renderOnce, dispose }
}
