<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#050a12]/85 px-4 py-6 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        :aria-label="letter.title"
        @click.self="$emit('close')"
      >
        <!-- Canvas sutil de destellos dorados -->
        <canvas
          ref="sparkleCanvas"
          class="pointer-events-none fixed inset-0 z-50 h-full w-full"
          aria-hidden="true"
        />

        <div class="modal-panel glass-card-strong relative z-50 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8">
          <button
            type="button"
            @click="$emit('close')"
            aria-label="Cerrar carta"
            class="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#f8f4ec]/15 bg-[#0b1320]/75 text-sm text-[#f8f4ec]/80 transition-colors hover:border-[#e6c27a]/50 hover:text-[#e6c27a]"
          >
            ✕
          </button>

          <div class="text-center">
            <div class="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#e6c27a]/40 bg-[#e6c27a]/15 text-[#e6c27a]">
              ★
            </div>
            <p class="text-[11px] font-medium tracking-[0.22em] text-[#e6c27a]/80 uppercase">
              {{ letter.eyebrow }}
            </p>
            <h2 class="font-serif-display mt-1.5 text-2xl font-semibold text-[#f8f4ec] sm:text-3xl">
              {{ letter.title }}
            </h2>
          </div>

          <div class="mt-6 space-y-4 text-sm leading-relaxed text-[#f8f4ec]/85 sm:text-[15px]">
            <p v-for="(paragraph, idx) in letter.paragraphs" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <p class="font-serif-display mt-6 text-right text-lg italic text-[#e6c27a]">
            {{ letter.signature }}
          </p>

          <!-- Cierre emotivo en los 5 idiomas -->
          <div class="mt-6 border-t border-[#e6c27a]/20 pt-5">
            <div class="grid gap-2">
              <div
                v-for="item in letter.loveClosings"
                :key="item.code"
                :dir="item.dir"
                class="flex items-center justify-between rounded-xl bg-[#0b1320]/50 px-3.5 py-2"
              >
                <span
                  :class="[
                    'text-sm font-medium text-[#f8f4ec]/95',
                    item.dir === 'rtl' ? 'font-arabic text-base' : 'font-serif-display',
                  ]"
                >
                  {{ item.text }}
                </span>
                <span
                  dir="ltr"
                  class="text-[10px] font-semibold tracking-widest text-[#e6c27a]/70 uppercase"
                >
                  {{ item.code }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  letter: { type: Object, required: true },
})

defineEmits(['close'])

const sparkleCanvas = ref(null)
let animId = null

const launchGoldSparkles = () => {
  const canvas = sparkleCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const width = window.innerWidth
  const height = window.innerHeight
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const particles = Array.from({ length: 48 }, () => ({
    x: width / 2 + (Math.random() - 0.5) * 140,
    y: height * 0.35 + (Math.random() - 0.5) * 80,
    vx: (Math.random() - 0.5) * 5.2,
    vy: Math.random() * -5 - 1.5,
    size: Math.random() * 3 + 1.5,
    alpha: 1,
    color: Math.random() > 0.3 ? '#e6c27a' : '#f8f4ec',
  }))

  const tick = () => {
    ctx.clearRect(0, 0, width, height)
    let alive = false

    for (const p of particles) {
      p.x += p.vx
      p.y += p.vy
      p.vy += 0.12
      p.alpha -= 0.013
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
    }
  }

  if (animId) cancelAnimationFrame(animId)
  animId = requestAnimationFrame(tick)
}

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick()
      launchGoldSparkles()
    } else if (animId) {
      cancelAnimationFrame(animId)
    }
  },
)

onUnmounted(() => {
  if (animId) cancelAnimationFrame(animId)
})
</script>
