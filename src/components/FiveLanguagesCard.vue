<template>
  <section class="mx-auto w-full max-w-lg px-4">
    <div class="glass-card rounded-3xl p-5 sm:p-7">
      <div class="text-center">
        <p class="text-[11px] font-medium tracking-[0.22em] text-[#e6c27a]/80 uppercase">
          {{ section.eyebrow }}
        </p>
        <h2 class="font-serif-display mt-1.5 text-xl font-semibold text-[#f8f4ec] sm:text-2xl">
          {{ section.title }}
        </h2>
      </div>

      <!-- 5 botones tipo pill -->
      <div class="mt-5 flex flex-wrap items-center justify-center gap-2">
        <button
          v-for="item in section.items"
          :key="item.code"
          type="button"
          @click="selectedCode = item.code"
          :aria-pressed="selectedCode === item.code"
          :class="[
            'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wider transition-all duration-300',
            selectedCode === item.code
              ? 'border-[#e6c27a]/70 bg-[#e6c27a] text-[#0b1320] shadow-[0_4px_16px_rgba(230,194,122,0.3)]'
              : 'border-[#f8f4ec]/12 bg-[#0b1320]/45 text-[#f8f4ec]/70 hover:border-[#e6c27a]/35 hover:text-[#f8f4ec]',
          ]"
        >
          {{ item.code }}
        </button>
      </div>

      <!-- Contenido del idioma seleccionado -->
      <div class="mt-5 min-h-[9.5rem] rounded-2xl border border-[#f8f4ec]/8 bg-[#0b1320]/45 p-5 sm:min-h-[8.5rem] sm:p-6">
        <Transition name="fade" mode="out-in">
          <div
            :key="activeItem.code"
            :dir="activeItem.dir"
            :class="[
              'flex flex-col justify-center',
              activeItem.dir === 'rtl' ? 'text-right' : 'text-left',
            ]"
          >
            <div class="flex items-center justify-between gap-2">
              <h3
                :class="[
                  'font-serif-display text-lg font-semibold text-[#e6c27a] sm:text-xl',
                  activeItem.dir === 'rtl' ? 'font-arabic text-xl sm:text-2xl' : '',
                ]"
              >
                {{ activeItem.greeting }}
              </h3>
              <span class="shrink-0 text-[10px] font-medium tracking-widest text-[#f8f4ec]/40 uppercase">
                {{ activeItem.name }}
              </span>
            </div>

            <p
              :class="[
                'mt-2.5 text-sm leading-relaxed text-[#f8f4ec]/85',
                activeItem.dir === 'rtl' ? 'font-arabic text-base leading-loose' : '',
              ]"
            >
              {{ activeItem.message }}
            </p>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  section: { type: Object, required: true },
})

const selectedCode = ref(props.section.items[0]?.code || 'ES')

const activeItem = computed(
  () => props.section.items.find((i) => i.code === selectedCode.value) || props.section.items[0],
)
</script>
