// composables/usePreviewPlayer.ts — one shared <audio> so only a single 30s preview plays at a time.
import { ref } from 'vue'

const playingUrl = ref<string | null>(null)
let audio: HTMLAudioElement | null = null

export const usePreviewPlayer = () => {
    const toggle = (url: string) => {
        if (!import.meta.client) return
        if (!audio) {
            audio = new Audio()
            audio.volume = 0.7
            audio.addEventListener('ended', () => (playingUrl.value = null))
            audio.addEventListener('pause', () => {
                if (audio?.ended || audio?.paused) playingUrl.value = audio?.src === playingUrl.value ? null : playingUrl.value
            })
        }
        if (playingUrl.value === url) {
            audio.pause()
            playingUrl.value = null
            return
        }
        audio.src = url
        audio.play().catch(() => (playingUrl.value = null))
        playingUrl.value = url
    }

    const stop = () => {
        audio?.pause()
        playingUrl.value = null
    }

    return { playingUrl, toggle, stop }
}
