<template>
  <section class="mx-auto flex w-full max-w-lg flex-col items-center px-4 text-center">
    <Teleport to="body">
      <canvas
        v-show="showCanvas"
        ref="canvasRef"
        class="pointer-events-none fixed inset-0 z-50 h-full w-full"
        aria-hidden="true"
      />
    </Teleport>

    <button
      type="button"
      @click="makeWish"
      class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e6c27a]/30 bg-[#132238]/65 px-5 py-2.5 text-xs font-medium tracking-wide text-[#e6c27a] shadow-[0_6px_24px_rgba(0,0,0,0.28)] transition-all duration-300 hover:border-[#e6c27a]/65 hover:bg-[#e6c27a]/15 active:scale-95"
    >
      <span>{{ wishSection.buttonLabel }}</span>
    </button>

    <Transition name="fade" mode="out-in">
      <p
        v-if="activeWish"
        :key="wishIndex"
        class="font-serif-display mt-3 max-w-sm text-sm italic text-[#f8f4ec]/80"
      >
        “{{ activeWish }}”
      </p>
    </Transition>
  </section>
</template>

<script setup>
import { nextTick, onUnmounted, ref } from 'vue'

const props = defineProps({
  wishSection: { type: Object, required: true },
})

const canvasRef = ref(null)
const showCanvas = ref(false)
const activeWish = ref('')
const wishIndex = ref(-1)
let animId = null

const launchGoldenBurst = async () => {
  showCanvas.value = true
  await nextTick()

  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const width = window.innerWidth
  const height = window.innerHeight
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const particles = Array.from({ length: 42 }, () => {
    const angle = Math.random() * Math.PI * 2
    const speed = Math.random() * 3.8 + 1.2
    return {
      x: width / 2 + (Math.random() - 0.5) * 60,
      y: height * 0.72,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.2,
      size: Math.random() * 2.6 + 1.2,
      alpha: 1,
      color: Math.random() > 0.25 ? '#e6c27a' : '#f8f4ec',
    }
  })

  const tick = () => {
    ctx.clearRect(0, 0, width, height)
    let alive = false

    for (const p of particles) {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.06
      p.alpha -= 0.015
      if (p.alpha > 0) {
        alive = true
        ctx.globalAlpha = Math.max(0, p.alpha)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1

    if (alive) {
      animId = requestAnimationFrame(tick)
    } else {
      ctx.clearRect(0, 0, width, height)
      showCanvas.value = false
    }
  }

  if (animId) cancelAnimationFrame(animId)
  animId = requestAnimationFrame(tick)
}

const makeWish = () => {
  const list = props.wishSection.messages || []
  if (list.length > 0) {
    wishIndex.value = (wishIndex.value + 1) % list.length
    activeWish.value = list[wishIndex.value]
  }
  launchGoldenBurst()
}

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
})
</script>
