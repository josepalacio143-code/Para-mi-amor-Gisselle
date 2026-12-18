<template>
  <section class="mx-auto w-full max-w-lg px-4">
    <div class="glass-card rounded-3xl p-5 sm:p-6">
      <!-- Pestañas si existe cuenta regresiva de reencuentro -->
      <div
        v-if="counters.showReunionCountdown"
        class="mb-5 flex items-center justify-center gap-1.5 rounded-full border border-[#f8f4ec]/10 bg-[#0b1320]/55 p-1"
      >
        <button
          type="button"
          @click="activeTab = 'together'"
          :class="[
            'flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300',
            activeTab === 'together'
              ? 'bg-[#e6c27a]/20 text-[#e6c27a] shadow-sm'
              : 'text-[#f8f4ec]/60 hover:text-[#f8f4ec]/85',
          ]"
        >
          {{ counters.startLabel }}
        </button>
        <button
          type="button"
          @click="activeTab = 'reunion'"
          :class="[
            'flex-1 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300',
            activeTab === 'reunion'
              ? 'bg-[#e6c27a]/20 text-[#e6c27a] shadow-sm'
              : 'text-[#f8f4ec]/60 hover:text-[#f8f4ec]/85',
          ]"
        >
          {{ counters.reunionLabel }}
        </button>
      </div>

      <!-- Título cuando la cuenta regresiva está oculta -->
      <p
        v-else
        class="mb-4 text-center text-xs font-medium tracking-[0.2em] text-[#e6c27a]/85 uppercase"
      >
        {{ counters.startLabel }}
      </p>

      <!-- Grid del contador -->
      <Transition name="fade" mode="out-in">
        <div :key="activeTab" class="text-center">
          <div class="grid grid-cols-4 gap-2 sm:gap-3">
            <div
              v-for="unit in currentUnits"
              :key="unit.label"
              class="rounded-2xl border border-[#f8f4ec]/8 bg-[#0b1320]/45 px-2 py-3 sm:py-3.5"
            >
              <div class="font-serif-display text-2xl font-semibold tabular-nums text-[#f8f4ec] sm:text-3xl">
                {{ unit.value }}
              </div>
              <div class="mt-0.5 text-[10px] font-medium tracking-wider text-[#e6c27a]/75 uppercase">
                {{ unit.label }}
              </div>
            </div>
          </div>

          <p class="mt-3.5 text-xs text-[#f8f4ec]/55">
            {{ activeTab === 'together' ? counters.startSubtext : counters.reunionSubtext }}
          </p>
        </div>
      </Transition>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  counters: { type: Object, required: true },
})

const activeTab = ref('together')
const now = ref(Date.now())
let intervalId = null

const computeDiffUnits = (diffMs) => {
  const safeMs = Math.max(0, diffMs)
  const totalSeconds = Math.floor(safeMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  const pad = (n) => String(n).padStart(2, '0')
  return [
    { label: 'Días', value: String(days) },
    { label: 'Horas', value: pad(hours) },
    { label: 'Min', value: pad(minutes) },
    { label: 'Seg', value: pad(seconds) },
  ]
}

const currentUnits = computed(() => {
  if (activeTab.value === 'together') {
    const start = new Date(props.counters.startDate).getTime()
    return computeDiffUnits(now.value - start)
  }
  const target = new Date(props.counters.reunionDate).getTime()
  return computeDiffUnits(target - now.value)
})

onMounted(() => {
  intervalId = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>
