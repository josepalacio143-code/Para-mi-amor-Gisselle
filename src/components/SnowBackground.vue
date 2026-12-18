<template>
  <canvas
    ref="canvasRef"
    :class="['pointer-events-none inset-0 z-0 h-full w-full', contained ? 'absolute' : 'fixed']"
    aria-hidden="true"
  />
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  contained: { type: Boolean, default: false },
})

const canvasRef = ref(null)
let animationId = null
let resizeObserver = null

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const getDimensions = () => {
    if (props.contained && canvas.parentElement) {
      return {
        w: canvas.parentElement.clientWidth || 320,
        h: canvas.parentElement.clientHeight || 240,
      }
    }
    return { w: window.innerWidth, h: window.innerHeight }
  }

  let { w: width, h: height } = getDimensions()
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

  const setSize = () => {
    const dims = getDimensions()
    width = dims.w
    height = dims.h
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  setSize()

  const flakeCount = props.contained ? 26 : width < 640 ? 38 : 60
  const flakes = Array.from({ length: flakeCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.7,
    speedY: Math.random() * (props.contained ? 0.35 : 0.45) + 0.18,
    drift: Math.random() * 0.35 - 0.175,
    alpha: Math.random() * 0.45 + (props.contained ? 0.25 : 0.15),
    phase: Math.random() * Math.PI * 2,
  }))

  let tick = 0
  const render = () => {
    tick += 0.008
    ctx.clearRect(0, 0, width, height)

    for (const f of flakes) {
      f.y += f.speedY
      f.x += f.drift + Math.sin(tick + f.phase) * 0.18

      if (f.y > height + 6) {
        f.y = -6
        f.x = Math.random() * width
      }
      if (f.x > width + 6) f.x = -6
      if (f.x < -6) f.x = width + 6

      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(248, 244, 236, ${f.alpha})`
      ctx.fill()
    }

    animationId = requestAnimationFrame(render)
  }

  animationId = requestAnimationFrame(render)

  if (props.contained && canvas.parentElement && typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => setSize())
    observer.observe(canvas.parentElement)
    resizeObserver = () => observer.disconnect()
  } else {
    const onResize = () => setSize()
    window.addEventListener('resize', onResize, { passive: true })
    resizeObserver = () => window.removeEventListener('resize', onResize)
  }
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  if (resizeObserver) resizeObserver()
})
</script>
