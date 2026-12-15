<script setup lang="ts">
import {onMounted, onUnmounted, ref} from 'vue'

defineProps<{src: string, poster: string, label: string}>()
const player = ref<HTMLVideoElement>()
let observer: IntersectionObserver | undefined

onMounted(() => {
  const video = player.value
  if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let resume = true
  observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.25) {
      if (resume) video.play().catch(() => { /* Native controls remain available. */ })
    } else if (video.currentTime > 0 || !video.paused) {
      resume = !video.paused
      video.pause()
    }
  }, {threshold: 0.25})
  observer.observe(video)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <video ref="player" :src="src" :poster="poster" :aria-label="label"
    width="1280" height="840" muted loop playsinline controls preload="none" />
</template>
