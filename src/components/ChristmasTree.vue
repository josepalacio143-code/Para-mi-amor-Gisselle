<template>
  <section class="mx-auto w-full max-w-lg px-4">
    <div class="text-center">
      <p class="text-[11px] font-medium tracking-[0.22em] text-[#e6c27a]/80 uppercase">
        {{ section.eyebrow }}
      </p>
      <h2 class="font-serif-display mt-1.5 text-2xl font-semibold text-[#f8f4ec] sm:text-3xl">
        {{ section.title }}
      </h2>
      <p class="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-[#f8f4ec]/65 sm:text-sm">
        {{ section.subtitle }}
      </p>
    </div>

    <!-- Árbol SVG centrado y cómodo para el pulgar -->
    <div class="relative mx-auto mt-4 flex max-w-[340px] flex-col items-center">
      <svg
        viewBox="0 0 320 420"
        class="w-full drop-shadow-[0_18px_38px_rgba(0,0,0,0.45)] select-none"
        role="img"
        aria-label="Árbol de Navidad interactivo con 8 recuerdos"
      >
        <defs>
          <linearGradient id="treeBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1f4734" />
            <stop offset="55%" stop-color="#173628" />
            <stop offset="100%" stop-color="#10271d" />
          </linearGradient>

          <linearGradient id="trunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#3c281e" />
            <stop offset="50%" stop-color="#523729" />
            <stop offset="100%" stop-color="#352219" />
          </linearGradient>

          <radialGradient id="ornamentOpened" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#fff3d1" />
            <stop offset="45%" stop-color="#e6c27a" />
            <stop offset="100%" stop-color="#a87e34" />
          </radialGradient>

          <radialGradient id="ornamentWine" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#d87586" />
            <stop offset="48%" stop-color="#8b2c3e" />
            <stop offset="100%" stop-color="#4e1622" />
          </radialGradient>

          <radialGradient id="ornamentPearl" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="55%" stop-color="#e6decb" />
            <stop offset="100%" stop-color="#9e927c" />
          </radialGradient>

          <radialGradient id="starHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e6c27a" stop-opacity="0.5" />
            <stop offset="100%" stop-color="#e6c27a" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Halo sutil detrás del árbol -->
        <ellipse cx="160" cy="240" rx="115" ry="130" fill="url(#starHalo)" opacity="0.22" />

        <!-- Base / Tronco -->
        <rect x="145" y="346" width="30" height="40" rx="5" fill="url(#trunkGrad)" />
        <ellipse cx="160" cy="388" rx="64" ry="8" fill="#070d16" opacity="0.55" />

        <!-- Capas del pino minimalista -->
        <path
          d="M160 56 L222 142 Q195 148 160 144 Q125 148 98 142 Z"
          fill="url(#treeBody)"
          stroke="#e6c27a"
          stroke-opacity="0.22"
          stroke-width="1"
        />
        <path
          d="M160 112 L248 228 Q208 238 160 233 Q112 238 72 228 Z"
          fill="url(#treeBody)"
          stroke="#e6c27a"
          stroke-opacity="0.22"
          stroke-width="1"
        />
        <path
          d="M160 184 L276 342 Q220 356 160 350 Q100 356 44 342 Z"
          fill="url(#treeBody)"
          stroke="#e6c27a"
          stroke-opacity="0.24"
          stroke-width="1"
        />

        <!-- Guirnaldas sutiles -->
        <path
          d="M116 135 Q160 156 204 135"
          fill="none"
          stroke="#e6c27a"
          stroke-opacity="0.25"
          stroke-width="1.2"
          stroke-dasharray="3 5"
        />
        <path
          d="M92 218 Q160 245 228 218"
          fill="none"
          stroke="#e6c27a"
          stroke-opacity="0.25"
          stroke-width="1.2"
          stroke-dasharray="3 5"
        />
        <path
          d="M66 312 Q160 344 254 312"
          fill="none"
          stroke="#e6c27a"
          stroke-opacity="0.25"
          stroke-width="1.2"
          stroke-dasharray="3 5"
        />

        <!-- Luces cálidas parpadeantes -->
        <g v-for="(light, idx) in fairyLights" :key="idx">
          <circle
            :cx="light.x"
            :cy="light.y"
            :r="light.r"
            fill="#f7df9c"
            class="animate-twinkle"
            :style="{
              '--twinkle-duration': light.duration,
              '--twinkle-delay': light.delay,
            }"
          />
        </g>

        <!-- 8 Adornos interactivos (esferas) -->
        <g
          v-for="(ornament, index) in ornamentsWithPositions"
          :key="ornament.memory.id"
          class="cursor-pointer group outline-none focus:outline-none"
          role="button"
          tabindex="0"
          :aria-label="`Abrir recuerdo ${index + 1}: ${ornament.memory.titulo}`"
          @click="$emit('select-memory', ornament.memory)"
          @keydown.enter="$emit('select-memory', ornament.memory)"
          @keydown.space.prevent="$emit('select-memory', ornament.memory)"
        >
          <!-- Área táctil amplia para el pulgar -->
          <circle :cx="ornament.x" :cy="ornament.y" r="22" fill="transparent" />

          <!-- Anillo de pulso si no ha sido abierto -->
          <circle
            v-if="!isOpened(ornament.memory.id)"
            :cx="ornament.x"
            :cy="ornament.y"
            r="15"
            fill="none"
            stroke="#e6c27a"
            stroke-opacity="0.45"
            stroke-width="1.2"
            class="animate-soft-pulse"
          />

          <!-- Resplandor dorado fijo cuando ya fue abierto -->
          <circle
            v-if="isOpened(ornament.memory.id)"
            :cx="ornament.x"
            :cy="ornament.y"
            r="17"
            fill="#e6c27a"
            fill-opacity="0.22"
          />

          <!-- Casquillo superior de la esfera -->
          <rect
            :x="ornament.x - 2.8"
            :y="ornament.y - 13.5"
            width="5.6"
            height="3"
            rx="1"
            fill="#e6c27a"
          />

          <!-- Esfera -->
          <circle
            :cx="ornament.x"
            :cy="ornament.y"
            r="11.5"
            :fill="
              isOpened(ornament.memory.id)
                ? 'url(#ornamentOpened)'
                : index % 2 === 0
                  ? 'url(#ornamentWine)'
                  : 'url(#ornamentPearl)'
            "
            stroke="#e6c27a"
            :stroke-opacity="isOpened(ornament.memory.id) ? 0.9 : 0.45"
            stroke-width="1"
            class="transition-transform duration-300 group-hover:scale-110"
            style="transform-box: fill-box; transform-origin: center"
          />

          <!-- Brillo especular -->
          <circle
            :cx="ornament.x - 3.5"
            :cy="ornament.y - 3.5"
            r="2.2"
            fill="#ffffff"
            fill-opacity="0.55"
          />
        </g>

        <!-- Regalo izquierdo bajo el árbol (El cielo del 28 de septiembre) -->
        <g
          class="cursor-pointer group outline-none focus:outline-none"
          role="button"
          tabindex="0"
          aria-label="Abrir regalo del cielo del 28 de septiembre"
          @click="$emit('open-sky')"
          @keydown.enter="$emit('open-sky')"
          @keydown.space.prevent="$emit('open-sky')"
        >
          <rect x="78" y="338" width="58" height="60" fill="transparent" />
          <circle
            cx="108"
            cy="368"
            r="25"
            fill="#e6c27a"
            fill-opacity="0.16"
            class="animate-soft-pulse"
          />
          <ellipse cx="108" cy="390" rx="22" ry="4.5" fill="#070d16" opacity="0.6" />
          <g
            class="transition-transform duration-300 group-hover:scale-105"
            style="transform-box: fill-box; transform-origin: center bottom"
          >
            <rect
              x="90"
              y="359"
              width="36"
              height="29"
              rx="4"
              fill="#193829"
              stroke="#e6c27a"
              stroke-opacity="0.65"
              stroke-width="1"
            />
            <rect x="105" y="359" width="6" height="29" fill="#e6c27a" />
            <rect
              x="87"
              y="352"
              width="42"
              height="9"
              rx="3"
              fill="#224c38"
              stroke="#e6c27a"
              stroke-opacity="0.75"
              stroke-width="1"
            />
            <rect x="105" y="352" width="6" height="9" fill="#f0d494" />
            <path
              d="M108 352 C101 343, 93 346, 98 352 Z M108 352 C115 343, 123 346, 118 352 Z"
              fill="#f0d494"
              stroke="#fff3d1"
              stroke-width="0.6"
            />
            <circle cx="108" cy="352" r="2.6" fill="#fff3d1" />
          </g>
        </g>

        <!-- Regalo derecho interactivo debajo del árbol -->
        <g
          class="cursor-pointer group outline-none focus:outline-none"
          role="button"
          tabindex="0"
          aria-label="Abrir regalo especial debajo del árbol"
          @click="$emit('open-gift')"
          @keydown.enter="$emit('open-gift')"
          @keydown.space.prevent="$emit('open-gift')"
        >
          <!-- Área táctil amplia para el pulgar -->
          <rect x="184" y="338" width="58" height="60" fill="transparent" />

          <!-- Resplandor suave invitando a tocarlo -->
          <circle
            cx="212"
            cy="368"
            r="25"
            fill="#e6c27a"
            fill-opacity="0.16"
            class="animate-soft-pulse"
          />

          <!-- Sombra en el suelo -->
          <ellipse cx="212" cy="390" rx="22" ry="4.5" fill="#070d16" opacity="0.6" />

          <!-- Caja del regalo -->
          <g
            class="transition-transform duration-300 group-hover:scale-105"
            style="transform-box: fill-box; transform-origin: center bottom"
          >
            <rect
              x="194"
              y="359"
              width="36"
              height="29"
              rx="4"
              fill="#8b2c3e"
              stroke="#e6c27a"
              stroke-opacity="0.65"
              stroke-width="1"
            />
            <!-- Cinta vertical -->
            <rect x="209" y="359" width="6" height="29" fill="#e6c27a" />
            <!-- Tapa -->
            <rect
              x="191"
              y="352"
              width="42"
              height="9"
              rx="3"
              fill="#a2354a"
              stroke="#e6c27a"
              stroke-opacity="0.75"
              stroke-width="1"
            />
            <rect x="209" y="352" width="6" height="9" fill="#f0d494" />
            <!-- Moño dorado -->
            <path
              d="M212 352 C205 343, 197 346, 202 352 Z M212 352 C219 343, 227 346, 222 352 Z"
              fill="#f0d494"
              stroke="#fff3d1"
              stroke-width="0.6"
            />
            <circle cx="212" cy="352" r="2.6" fill="#fff3d1" />
          </g>
        </g>

        <!-- Estrella superior interactiva -->
        <g
          class="cursor-pointer outline-none focus:outline-none"
          role="button"
          tabindex="0"
          :aria-label="starTooltip"
          @click="handleStarClick"
          @keydown.enter="handleStarClick"
          @keydown.space.prevent="handleStarClick"
        >
          <circle cx="160" cy="36" r="28" fill="transparent" />
          <circle
            cx="160"
            cy="36"
            :r="allOpened ? 28 : 20"
            fill="url(#starHalo)"
            :class="allOpened ? 'animate-soft-pulse' : ''"
          />
          <path
            d="M160 15 L165.8 28.2 L180 29.8 L169.3 39.4 L172.3 53.5 L160 46.2 L147.7 53.5 L150.7 39.4 L140 29.8 L154.2 28.2 Z"
            :fill="starLocked ? '#b8a06a' : '#e6c27a'"
            stroke="#fff3d1"
            stroke-width="1"
            class="animate-star-glow transition-transform duration-300 hover:scale-110"
            style="transform-box: fill-box; transform-origin: center"
          />
        </g>
      </svg>

      <!-- Estado de progreso y pista de la estrella -->
      <div class="mt-2 flex flex-col items-center gap-2 text-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-[#e6c27a]/20 bg-[#0b1320]/60 px-4 py-1.5 text-xs text-[#f8f4ec]/80">
          <span class="h-2 w-2 rounded-full bg-[#e6c27a]" />
          <span>{{ openedIds.length }} de {{ memories.length }} recuerdos abiertos</span>
        </div>

        <button
          type="button"
          @click="handleStarClick"
          class="cursor-pointer text-xs font-medium text-[#e6c27a]/85 underline-offset-4 transition-colors hover:text-[#f0d496] hover:underline"
        >
          {{
            allOpened
              ? '✨ Estrella iluminada: toca para leer tu carta'
              : starLocked
                ? 'Abre los 8 recuerdos para desbloquear la estrella'
                : '⭐ Toca la estrella para leer tu carta final'
          }}
        </button>

        <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <button
            type="button"
            @click="$emit('open-sky')"
            class="cursor-pointer text-xs font-medium text-[#f8f4ec]/75 underline-offset-4 transition-colors hover:text-[#e6c27a] hover:underline"
          >
            🌌 Regalo izquierdo: nuestro cielo
          </button>
          <button
            type="button"
            @click="$emit('open-gift')"
            class="cursor-pointer text-xs font-medium text-[#f8f4ec]/75 underline-offset-4 transition-colors hover:text-[#e6c27a] hover:underline"
          >
            🎁 Regalo derecho: globo de nieve
          </button>
        </div>

        <Transition name="fade">
          <p v-if="lockedHint" class="text-xs text-[#e6c27a]">
            Descubre los {{ memories.length - openedIds.length }} recuerdos restantes para abrir la estrella ✨
          </p>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  section: { type: Object, required: true },
  memories: { type: Array, required: true },
  openedIds: { type: Array, required: true },
  starTooltip: { type: String, default: '' },
})

const emit = defineEmits(['select-memory', 'open-star', 'open-gift', 'open-sky'])

const lockedHint = ref(false)
let hintTimer = null

const ornamentCoords = [
  { x: 142, y: 112 },
  { x: 184, y: 126 },
  { x: 118, y: 182 },
  { x: 165, y: 174 },
  { x: 205, y: 196 },
  { x: 96, y: 274 },
  { x: 160, y: 262 },
  { x: 222, y: 282 },
]

const ornamentsWithPositions = computed(() =>
  props.memories.slice(0, 8).map((memory, idx) => ({
    memory,
    x: ornamentCoords[idx].x,
    y: ornamentCoords[idx].y,
  })),
)

const fairyLights = [
  { x: 160, y: 88, r: 2, duration: '2.6s', delay: '0s' },
  { x: 126, y: 138, r: 1.8, duration: '3.1s', delay: '0.5s' },
  { x: 196, y: 148, r: 2.1, duration: '2.8s', delay: '1.1s' },
  { x: 148, y: 208, r: 1.9, duration: '3.4s', delay: '0.3s' },
  { x: 98, y: 224, r: 2.2, duration: '2.9s', delay: '1.4s' },
  { x: 224, y: 230, r: 1.8, duration: '3.2s', delay: '0.8s' },
  { x: 126, y: 312, r: 2.1, duration: '2.7s', delay: '1.6s' },
  { x: 192, y: 318, r: 1.9, duration: '3.5s', delay: '0.4s' },
  { x: 72, y: 332, r: 1.7, duration: '3.0s', delay: '1.2s' },
  { x: 246, y: 330, r: 2.0, duration: '2.5s', delay: '0.9s' },
]

const isOpened = (id) => props.openedIds.includes(id)
const allOpened = computed(() => props.openedIds.length >= props.memories.length)
const starLocked = computed(() => props.section.requireAllMemoriesForStar && !allOpened.value)

const handleStarClick = () => {
  if (starLocked.value) {
    lockedHint.value = true
    if (hintTimer) clearTimeout(hintTimer)
    hintTimer = setTimeout(() => {
      lockedHint.value = false
    }, 2800)
    return
  }
  emit('open-star')
}
</script>
