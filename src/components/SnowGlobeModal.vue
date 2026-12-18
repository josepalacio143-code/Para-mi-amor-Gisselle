<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#050a12]/85 px-3 py-4 backdrop-blur-md sm:px-4"
        role="dialog"
        aria-modal="true"
        aria-label="Globo de Nieve 3D Interactivo"
        @click.self="$emit('close')"
      >
        <div
          class="modal-panel glass-card-strong relative h-[84dvh] max-h-[700px] w-full max-w-md overflow-hidden rounded-3xl shadow-2xl"
        >
          <!-- Botón cerrar sobrepuesto en la esquina -->
          <button
            type="button"
            @click="$emit('close')"
            aria-label="Cerrar globo de nieve"
            class="absolute top-3 right-3 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#f8f4ec]/25 bg-[#0b1320]/85 text-sm text-[#f8f4ec]/95 shadow-md transition-colors hover:border-[#e6c27a]/60 hover:text-[#e6c27a]"
          >
            ✕
          </button>

          <iframe
            src="./globo-nieve.html"
            title="Globo de Nieve 3D Interactivo"
            class="h-full w-full border-0"
            allow="accelerometer; gyroscope"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  open: { type: Boolean, default: false },
})

defineEmits(['close'])
</script>
