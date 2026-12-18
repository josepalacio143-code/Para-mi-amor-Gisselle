<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="memory"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#050a12]/80 px-4 py-6 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        :aria-label="memory.titulo"
        @click.self="$emit('close')"
      >
        <div
          class="modal-panel relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#e6c27a]/35 bg-gradient-to-b from-[#132922]/95 via-[#102124]/95 to-[#0d1924]/95 p-4 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(248,244,236,0.1)] backdrop-blur-xl sm:p-5"
        >
          <!-- Botón cerrar sobrepuesto en la esquina -->
          <button
            type="button"
            @click="$emit('close')"
            aria-label="Cerrar recuerdo"
            class="absolute top-3.5 right-3.5 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#f8f4ec]/20 bg-[#0b1320]/85 text-sm text-[#f8f4ec]/90 shadow-md transition-colors hover:border-[#e6c27a]/50 hover:text-[#e6c27a]"
          >
            ✕
          </button>

          <!-- Marco estilo Polaroid limpio -->
          <div class="rounded-2xl bg-[#f8f4ec] p-2.5 pb-4 shadow-lg">
            <div class="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0f1c2e]">
              <SnowBackground contained />
              <img
                :src="memory.imagen"
                :alt="memory.titulo"
                class="relative z-10 h-full w-full object-contain transition-opacity duration-500"
                loading="eager"
              />
            </div>

            <div class="mt-3 flex items-center justify-between px-1">
              <span class="text-[11px] font-semibold tracking-wider text-[#7a2838] uppercase">
                {{ memory.fecha }}
              </span>
              <span class="text-[11px] font-medium text-[#0b1320]/50">
                Recuerdo {{ memory.id }} / {{ total }}
              </span>
            </div>
          </div>

          <!-- Texto y dedicatoria -->
          <div class="mt-4 px-1">
            <h3 class="font-serif-display text-xl font-semibold text-[#f8f4ec]">
              {{ memory.titulo }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-[#f8f4ec]/80">
              {{ memory.mensaje }}
            </p>

            <!-- Etiqueta discreta en uno de sus 5 idiomas -->
            <div
              v-if="memory.notaIdioma"
              :dir="memory.notaIdioma.dir"
              class="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#e6c27a]/20 bg-[#e6c27a]/8 px-3.5 py-2.5"
            >
              <span
                :class="[
                  'text-sm font-medium text-[#e6c27a]',
                  memory.notaIdioma.dir === 'rtl' ? 'font-arabic text-base' : 'italic',
                ]"
              >
                “{{ memory.notaIdioma.text }}”
              </span>
              <span
                dir="ltr"
                class="shrink-0 rounded-full border border-[#e6c27a]/30 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#e6c27a]/85 uppercase"
              >
                {{ memory.notaIdioma.code }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import SnowBackground from './SnowBackground.vue'

defineProps({
  memory: { type: Object, default: null },
  total: { type: Number, default: 8 },
})

defineEmits(['close'])
</script>
