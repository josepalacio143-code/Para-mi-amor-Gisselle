<template>
  <div class="fixed right-3 bottom-3 z-40 sm:right-6 sm:bottom-6">
    <audio
      ref="audioRef"
      :src="currentTrack.src"
      :loop="trackList.length <= 1"
      preload="auto"
      @error="handleAudioError"
      @canplay="audioAvailable = true"
      @ended="handleEnded"
    />

    <div
      class="glass-card-strong flex items-center gap-1 rounded-full px-2 py-1.5 text-xs text-[#f8f4ec] opacity-90 transition-all duration-300 hover:opacity-100"
    >
      <!-- Canción anterior -->
      <button
        type="button"
        @click="changeTrack(-1)"
        aria-label="Canción anterior"
        title="Canción anterior"
        :class="[
          'flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f8f4ec]/70 transition-colors hover:bg-[#e6c27a]/15 hover:text-[#e6c27a] active:scale-90',
          trackList.length <= 1 ? 'opacity-45' : '',
        ]"
      >
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <!-- Play / Pause -->
      <button
        type="button"
        @click="togglePlay"
        :aria-label="isPlaying ? 'Pausar música' : 'Reproducir música'"
        class="group flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e6c27a]/15 text-[#e6c27a] transition-colors hover:bg-[#e6c27a]/25 active:scale-95"
      >
        <svg v-if="isPlaying" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
        <svg v-else class="ml-0.5 h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.14v14l11-7-11-7z" />
        </svg>
      </button>

      <!-- Título y estado -->
      <button
        type="button"
        @click="togglePlay"
        class="max-w-[98px] cursor-pointer px-1 text-left sm:max-w-[145px]"
      >
        <p class="truncate text-[11px] font-medium text-[#f8f4ec]/90">
          {{ hasError ? 'Agrega cancion.mp3' : currentTrack.title }}
        </p>
        <p class="truncate text-[10px] text-[#e6c27a]/75">
          <template v-if="hasError">en /public/audio/</template>
          <template v-else-if="trackList.length > 1">
            {{ currentIndex + 1 }}/{{ trackList.length }} · {{ isPlaying ? 'Sonando' : 'En pausa' }}
          </template>
          <template v-else>{{ isPlaying ? 'Sonando ahora' : 'En pausa' }}</template>
        </p>
      </button>

      <!-- Siguiente canción -->
      <button
        type="button"
        @click="changeTrack(1)"
        aria-label="Siguiente canción"
        title="Siguiente canción"
        :class="[
          'flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#f8f4ec]/70 transition-colors hover:bg-[#e6c27a]/15 hover:text-[#e6c27a] active:scale-90',
          trackList.length <= 1 ? 'opacity-45' : '',
        ]"
      >
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onUnmounted, ref } from 'vue'

const props = defineProps({
  music: { type: Object, required: true },
})

const audioRef = ref(null)
const isPlaying = ref(false)
const audioAvailable = ref(false)
const hasError = ref(false)
const currentIndex = ref(0)
let fadeTimer = null

const trackList = computed(() => {
  if (Array.isArray(props.music.tracks) && props.music.tracks.length > 0) {
    return props.music.tracks
  }
  return [{ title: props.music.title || 'Canción', src: props.music.src }]
})

const currentTrack = computed(() => trackList.value[currentIndex.value] || trackList.value[0])

const clearFade = () => {
  if (fadeTimer) {
    clearInterval(fadeTimer)
    fadeTimer = null
  }
}

const fadeInVolume = (audio, target) => {
  clearFade()
  audio.volume = 0
  const step = target / 20
  fadeTimer = setInterval(() => {
    if (!audio || audio.paused) {
      clearFade()
      return
    }
    const next = Math.min(target, audio.volume + step)
    audio.volume = next
    if (next >= target) clearFade()
  }, 90)
}

const startPlayback = async () => {
  const audio = audioRef.value
  if (!audio) return
  try {
    audio.volume = 0
    await audio.play()
    isPlaying.value = true
    hasError.value = false
    fadeInVolume(audio, props.music.targetVolume ?? 0.45)
  } catch {
    isPlaying.value = false
  }
}

const togglePlay = async () => {
  const audio = audioRef.value
  if (!audio) return

  if (isPlaying.value) {
    clearFade()
    audio.pause()
    isPlaying.value = false
  } else {
    await startPlayback()
  }
}

const changeTrack = async (direction) => {
  const total = trackList.value.length
  const audio = audioRef.value
  if (!audio) return

  hasError.value = false
  if (total > 1) {
    currentIndex.value = (currentIndex.value + direction + total) % total
  } else {
    audio.currentTime = 0
  }

  await nextTick()
  audio.load()
  await startPlayback()
}

const handleEnded = () => {
  if (trackList.value.length > 1) {
    changeTrack(1)
  }
}

const handleAudioError = () => {
  hasError.value = true
  isPlaying.value = false
}

onUnmounted(() => {
  clearFade()
})

defineExpose({ startPlayback })
</script>
