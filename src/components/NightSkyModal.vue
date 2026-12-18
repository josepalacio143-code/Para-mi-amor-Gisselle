<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#050a12]/85 px-4 py-6 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        :aria-label="sky.title"
        @click.self="$emit('close')"
      >
        <div
          class="modal-panel relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#e6c27a]/35 bg-gradient-to-b from-[#251424]/95 via-[#1a1326]/95 to-[#111528]/95 p-5 text-center shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(248,244,236,0.1)] backdrop-blur-xl sm:p-6"
        >
          <button
            type="button"
            @click="$emit('close')"
            aria-label="Cerrar mapa del Caribe"
            class="absolute top-3.5 right-3.5 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#f8f4ec]/20 bg-[#0b1320]/85 text-sm text-[#f8f4ec]/90 shadow-md transition-colors hover:border-[#e6c27a]/60 hover:text-[#e6c27a]"
          >
            ✕
          </button>

          <!-- Mapa nocturno centrado en el Caribe con dos luces unidas por un hilo rojo -->
          <div class="mx-auto mt-1 flex items-center justify-center">
            <div class="relative w-full max-w-[290px] overflow-hidden rounded-3xl border border-[#e6c27a]/35 bg-[#060c18] p-2 shadow-[0_0_45px_rgba(230,194,122,0.12)]">
              <svg
                viewBox="0 0 260 250"
                class="h-auto w-full"
                role="img"
                aria-label="Mapa centrado en el Caribe con Santo Domingo, República Dominicana y Acarigua, Portuguesa, Venezuela unidas por un hilo rojo"
              >
                <defs>
                  <radialGradient id="caribbeanSkyGrad" cx="56%" cy="48%" r="65%">
                    <stop offset="0%" stop-color="#14294a" />
                    <stop offset="65%" stop-color="#091426" />
                    <stop offset="100%" stop-color="#050a14" />
                  </radialGradient>
                  <radialGradient id="cityGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="#fff6db" stop-opacity="0.98" />
                    <stop offset="45%" stop-color="#e6c27a" stop-opacity="0.5" />
                    <stop offset="100%" stop-color="#e6c27a" stop-opacity="0" />
                  </radialGradient>
                  <clipPath id="caribbeanClip">
                    <rect x="10" y="10" width="240" height="230" rx="16" />
                  </clipPath>
                </defs>

                <!-- Cielo nocturno de fondo -->
                <rect x="10" y="10" width="240" height="230" rx="16" fill="url(#caribbeanSkyGrad)" />

                <g clip-path="url(#caribbeanClip)">
                  <!-- Estrellas parpadeantes de fondo -->
                  <circle
                    v-for="(star, idx) in stars"
                    :key="idx"
                    :cx="star.x"
                    :cy="star.y"
                    :r="star.r"
                    fill="#f8f4ec"
                    class="animate-twinkle"
                    :style="{
                      '--twinkle-duration': star.dur,
                      '--twinkle-delay': star.delay,
                    }"
                  />

                  <!-- Silueta realista de América centrada en el Caribe -->
                  <g fill="#12243f" fill-opacity="0.92" stroke="#e6c27a" stroke-opacity="0.34" stroke-width="0.85" stroke-linejoin="round">
                    <!-- Florida / Sur de EE. UU. -->
                    <path d="M 12.1,11.9 L 92.6,11.9 L 87.4,21.1 L 88.6,28.4 L 92.1,36.4 L 95.5,46.8 L 94.3,56.6 L 87.4,60.2 L 89.2,56.6 L 84.0,48.6 L 79.4,40.7 L 80.0,34.6 L 72.5,27.8 L 63.3,26.6 L 53.5,24.8 L 44.9,26.0 L 42.6,32.7 L 33.4,29.7 L 16.2,29.1 L 8.1,33.3 Z" />
                    <!-- México y Centroamérica -->
                    <path d="M 8.1,33.3 L -3.4,42.5 L -5.1,57.8 L -6.8,76.1 L 2.9,93.2 L 12.7,99.9 L 26.5,96.9 L 34.6,89.6 L 36.3,81.0 L 48.3,79.8 L 56.4,79.2 L 52.9,87.1 L 47.8,97.5 L 48.3,103.6 L 44.9,112.8 L 52.4,114.6 L 63.9,113.4 L 77.1,118.9 L 75.9,126.2 L 74.2,137.2 L 74.8,144.6 L 78.2,150.1 L 82.8,154.3 L 95.5,153.1 L 102.4,152.5 L 110.4,158.0 L 108.7,162.9 L 104.7,160.4 L 98.4,155.6 L 93.2,159.8 L 92.6,165.9 L 82.3,161.1 L 75.9,159.2 L 69.1,152.5 L 62.2,147.6 L 62.2,142.1 L 55.2,134.8 L 48.3,129.9 L 39.2,127.4 L 25.3,122.6 L 16.2,114.0 L 6.4,111.6 Z" />
                    <!-- Cuba -->
                    <path d="M 67.3,76.7 L 72.5,72.4 L 81.7,69.4 L 88.6,68.8 L 95.5,70.0 L 104.1,74.3 L 112.2,78.6 L 118.5,81.6 L 128.8,86.5 L 124.2,88.3 L 115.6,88.9 L 108.7,88.9 L 111.6,85.3 L 104.1,83.4 L 95.5,77.9 L 86.9,75.5 L 77.1,77.3 L 70.2,77.3 Z" />
                    <!-- Jamaica -->
                    <path d="M 105.3,98.1 L 110.4,97.5 L 116.8,99.3 L 117.3,101.2 L 111.6,102.4 L 106.4,100.6 Z" />
                    <!-- La Española (República Dominicana / Haití) -->
                    <path d="M 136.3,88.9 L 140.3,90.2 L 149.0,89.6 L 155.9,92.6 L 157.6,93.2 L 155.9,94.4 L 159.9,95.1 L 162.8,96.9 L 157.6,99.3 L 153.6,98.1 L 149.6,99.3 L 144.4,103.0 L 138.1,99.3 L 127.7,99.3 L 128.3,96.9 L 135.8,97.5 L 137.5,94.4 L 136.9,91.4 L 133.4,89.6 Z" />
                    <!-- Puerto Rico -->
                    <path d="M 169.1,97.5 L 176.0,97.5 L 178.3,98.7 L 176.6,100.6 L 169.7,100.6 Z" />
                    <!-- Antillas Menores y Trinidad -->
                    <circle cx="187" cy="103" r="1.2" />
                    <circle cx="192" cy="108" r="1.3" />
                    <circle cx="196" cy="115" r="1.3" />
                    <circle cx="198" cy="122" r="1.2" />
                    <circle cx="198" cy="129" r="1.2" />
                    <ellipse cx="199" cy="141" rx="2.8" ry="1.9" />
                    <!-- Norte de Sudamérica (Colombia, Lago de Maracaibo, Paraguaná, Venezuela, Guayanas) -->
                    <path d="M 108.7,162.9 L 111.0,158.0 L 113.9,161.7 L 119.7,153.1 L 121.4,147.0 L 125.4,142.7 L 131.2,141.5 L 143.2,134.8 L 145.5,137.8 L 143.8,143.3 L 143.8,145.8 L 143.2,153.7 L 147.2,150.7 L 145.5,145.2 L 151.8,140.3 L 153.0,136.0 L 155.9,140.3 L 162.8,143.9 L 167.4,146.4 L 176.0,145.8 L 183.5,148.8 L 188.7,145.8 L 199.6,145.2 L 195.5,148.8 L 201.9,152.5 L 209.9,158.0 L 217.4,164.1 L 220.8,169.0 L 230.6,173.9 L 245.0,175.1 L 245.0,238.1 L 86.9,238.1 L 90.9,219.7 L 96.7,204.4 L 110.4,187.3 L 109.9,172.7 Z" />
                  </g>

                  <!-- Hilo rojo cruzando el Mar Caribe entre Santo Domingo y Acarigua -->
                  <path
                    d="M 153.4,97.6 Q 184,124 157.6,152.1"
                    fill="none"
                    stroke="#f43f5e"
                    stroke-opacity="0.38"
                    stroke-width="4.2"
                    stroke-linecap="round"
                  />
                  <path
                    d="M 153.4,97.6 Q 184,124 157.6,152.1"
                    fill="none"
                    stroke="#fb7185"
                    stroke-width="1.6"
                    stroke-linecap="round"
                  />

                  <!-- Luz 1: Santo Domingo, República Dominicana -->
                  <g>
                    <circle cx="153.4" cy="97.6" r="11" fill="url(#cityGlow)" class="animate-soft-pulse" />
                    <circle cx="153.4" cy="97.6" r="3" fill="#fff7e0" />
                    <line x1="156.5" y1="94" x2="173" y2="76" stroke="#e6c27a" stroke-opacity="0.55" stroke-width="0.75" />
                    <text x="175" y="73" font-size="7.6" font-weight="600" fill="#f8f4ec">Santo Domingo</text>
                    <text x="175" y="81.5" font-size="5.8" fill="#e6c27a" fill-opacity="0.88">Rep. Dominicana</text>
                  </g>

                  <!-- Luz 2: Acarigua, Portuguesa, Venezuela -->
                  <g>
                    <circle cx="157.6" cy="152.1" r="11" fill="url(#cityGlow)" class="animate-soft-pulse" />
                    <circle cx="157.6" cy="152.1" r="3" fill="#fff7e0" />
                    <line x1="154" y1="150" x2="108" y2="128" stroke="#e6c27a" stroke-opacity="0.55" stroke-width="0.75" />
                    <text x="106" y="124" text-anchor="end" font-size="7.6" font-weight="600" fill="#f8f4ec">Acarigua</text>
                    <text x="106" y="132.5" text-anchor="end" font-size="5.8" fill="#e6c27a" fill-opacity="0.88">Portuguesa, VE</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>

          <!-- Fecha y dedicatoria -->
          <p class="mt-4 text-[11px] font-semibold tracking-[0.25em] text-[#e6c27a] uppercase">
            {{ sky.eyebrow }}
          </p>
          <h2 class="font-serif-display mt-1.5 text-xl font-semibold text-[#f8f4ec] sm:text-2xl">
            {{ sky.title }}
          </h2>
          <p class="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-[#f8f4ec]/80">
            {{ sky.message }}
          </p>

          <div
            v-if="sky.note"
            :dir="sky.note.dir"
            class="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f43f5e]/30 bg-[#f43f5e]/10 px-4 py-1.5 text-xs text-[#fda4af]"
          >
            <span :class="sky.note.dir === 'rtl' ? 'font-arabic text-sm' : 'italic'">
              “{{ sky.note.text }}”
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
  sky: { type: Object, required: true },
})

defineEmits(['close'])

const stars = [
  { x: 145, y: 34, r: 1.0, dur: '3.1s', delay: '0.2s' },
  { x: 205, y: 42, r: 1.2, dur: '2.8s', delay: '0.7s' },
  { x: 226, y: 88, r: 0.9, dur: '3.5s', delay: '0.4s' },
  { x: 218, y: 132, r: 1.1, dur: '2.9s', delay: '1.2s' },
  { x: 122, y: 48, r: 0.9, dur: '3.4s', delay: '0.9s' },
  { x: 42, y: 190, r: 1.1, dur: '3.0s', delay: '0.5s' },
  { x: 64, y: 218, r: 0.9, dur: '3.6s', delay: '1.1s' },
  { x: 26, y: 158, r: 0.8, dur: '2.7s', delay: '1.4s' },
  { x: 185, y: 120, r: 0.8, dur: '3.2s', delay: '0.3s' },
  { x: 88, y: 112, r: 0.9, dur: '2.9s', delay: '1.0s' },
]
</script>
