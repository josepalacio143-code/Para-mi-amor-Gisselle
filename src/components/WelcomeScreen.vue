<template>
  <section
    class="relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-6 py-12 text-center"
  >
    <!-- Resplandor cálido detrás del sobre -->
    <div
      class="pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6c27a]/10 blur-3xl"
      aria-hidden="true"
    />

    <div class="glass-card relative w-full max-w-md rounded-3xl px-7 py-11 sm:px-10 sm:py-14">
      <!-- Emblema superior -->
      <div class="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-[#e6c27a]/35 bg-[#e6c27a]/10 text-[#e6c27a] shadow-[0_0_25px_rgba(230,194,122,0.2)]">
        <svg class="h-6 w-6 animate-soft-pulse" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            d="M12 2.75l2.76 5.59 6.17.9-4.46 4.35 1.05 6.14L12 16.83l-5.52 2.9 1.05-6.14L3.07 9.24l6.17-.9L12 2.75z"
          />
        </svg>
      </div>

      <p class="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#e6c27a]/85 uppercase">
        De {{ senderName }} para {{ recipientName }}
      </p>

      <!-- Saludo rotativo en 5 idiomas -->
      <div class="relative flex min-h-[5.25rem] items-center justify-center">
        <Transition name="fade" mode="out-in">
          <h1
            :key="currentGreeting.code"
            :dir="currentGreeting.dir"
            :class="[
              'font-serif-display text-3xl leading-snug font-semibold tracking-tight text-[#f8f4ec] sm:text-4xl',
              currentGreeting.dir === 'rtl' ? 'font-arabic text-3xl sm:text-4xl' : '',
            ]"
          >
            {{ currentGreeting.text }}
          </h1>
        </Transition>
      </div>

      <!-- Indicador discreto de idiomas -->
      <div class="mt-4 flex items-center justify-center gap-2">
        <span
          v-for="(item, index) in welcome.greetings"
          :key="item.code"
          :class="[
            'h-1.5 rounded-full transition-all duration-500',
            index === currentIndex ? 'w-5 bg-[#e6c27a]' : 'w-1.5 bg-[#f8f4ec]/20',
          ]"
        />
      </div>

      <p class="mx-auto mt-6 max-w-xs text-sm leading-relaxed text-[#f8f4ec]/70">
        {{ welcome.subtitle }}
      </p>

      <!-- Botón principal para abrir regalo e iniciar audio -->
      <button
        type="button"
        @click="$emit('open')"
        class="group relative mt-9 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#e6c27a]/50 bg-gradient-to-r from-[#e6c27a] via-[#f0d496] to-[#e6c27a] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0b1320] shadow-[0_8px_30px_rgba(230,194,122,0.28)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_36px_rgba(230,194,122,0.42)] active:scale-[0.98] sm:w-auto"
      >
        <span>{{ welcome.buttonLabel }}</span>
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  welcome: { type: Object, required: true },
  recipientName: { type: String, required: true },
  senderName: { type: String, required: true },
})

defineEmits(['open'])

const currentIndex = ref(0)
let timer = null

const currentGreeting = computed(() => props.welcome.greetings[currentIndex.value])

onMounted(() => {
  timer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % props.welcome.greetings.length
  }, 2800)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
