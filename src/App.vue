<template>
  <div class="relative min-h-dvh w-full overflow-x-hidden">
    <!-- Nieve sutil de fondo -->
    <SnowBackground />

    <!-- Pantalla de bienvenida -->
    <Transition name="fade" mode="out-in">
      <WelcomeScreen
        v-if="!giftOpened"
        :welcome="christmasData.welcome"
        :recipient-name="christmasData.recipientName"
        :sender-name="christmasData.senderName"
        @open="handleOpenGift"
      />

      <!-- Experiencia principal -->
      <main
        v-else
        class="relative z-10 mx-auto flex w-full max-w-2xl flex-col gap-10 pt-10 pb-24 sm:gap-12 sm:pt-12"
      >
        <!-- Encabezado limpio -->
        <header class="px-5 text-center">
          <p class="text-[11px] font-medium tracking-[0.26em] text-[#e6c27a]/85 uppercase">
            Navidad 2026 · {{ christmasData.senderName }} &amp; {{ christmasData.recipientName }}
          </p>
          <h1 class="font-serif-display mt-2 text-3xl font-semibold tracking-tight text-[#f8f4ec] sm:text-4xl">
            Para ti, {{ christmasData.recipientName }}
          </h1>
        </header>

        <!-- 1. Contador en vivo -->
        <TimeCounter :counters="christmasData.counters" />

        <!-- 2. Tarjeta interactiva: En tus 5 idiomas -->
        <FiveLanguagesCard :section="christmasData.languagesSection" />

        <!-- 3. Arbolito de Navidad interactivo -->
        <ChristmasTree
          :section="christmasData.treeSection"
          :memories="christmasData.memories"
          :opened-ids="openedMemoryIds"
          :star-tooltip="christmasData.finalLetter.starTooltip"
          @select-memory="openMemory"
          @open-star="letterOpen = true"
          @open-gift="snowGlobeOpen = true"
          @open-sky="nightSkyOpen = true"
        />

        <!-- 4. Botón discreto de deseo -->
        <WishButton :wish-section="christmasData.wishSection" />

        <!-- Pie discreto -->
        <footer class="px-4 text-center text-xs text-[#f8f4ec]/40">
          Hecho con cariño por {{ christmasData.senderName }} para {{ christmasData.recipientName }}
        </footer>
      </main>
    </Transition>

    <!-- Reproductor flotante (visible tras abrir el regalo) -->
    <MusicPlayer
      v-show="giftOpened"
      ref="musicPlayerRef"
      :music="christmasData.music"
    />

    <!-- Modal de recuerdo -->
    <MemoryModal
      :memory="selectedMemory"
      :total="christmasData.memories.length"
      @close="selectedMemory = null"
    />

    <!-- Modal de carta final -->
    <FinalLetterModal
      :open="letterOpen"
      :letter="christmasData.finalLetter"
      @close="letterOpen = false"
    />

    <!-- Modal del globo de nieve 3D -->
    <SnowGlobeModal
      :open="snowGlobeOpen"
      @close="snowGlobeOpen = false"
    />

    <!-- Modal del cielo del 28 de septiembre -->
    <NightSkyModal
      :open="nightSkyOpen"
      :sky="christmasData.nightSky"
      @close="nightSkyOpen = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { christmasData } from './data/christmasData'
import SnowBackground from './components/SnowBackground.vue'
import WelcomeScreen from './components/WelcomeScreen.vue'
import MusicPlayer from './components/MusicPlayer.vue'
import TimeCounter from './components/TimeCounter.vue'
import FiveLanguagesCard from './components/FiveLanguagesCard.vue'
import ChristmasTree from './components/ChristmasTree.vue'
import MemoryModal from './components/MemoryModal.vue'
import FinalLetterModal from './components/FinalLetterModal.vue'
import WishButton from './components/WishButton.vue'
import SnowGlobeModal from './components/SnowGlobeModal.vue'
import NightSkyModal from './components/NightSkyModal.vue'

const giftOpened = ref(false)
const musicPlayerRef = ref(null)
const selectedMemory = ref(null)
const openedMemoryIds = ref([])
const letterOpen = ref(false)
const snowGlobeOpen = ref(false)
const nightSkyOpen = ref(false)

const handleOpenGift = () => {
  giftOpened.value = true
  // Inicia la reproducción dentro del gesto del usuario para evitar bloqueo en móvil
  musicPlayerRef.value?.startPlayback()
}

const openMemory = (memory) => {
  selectedMemory.value = memory
  if (!openedMemoryIds.value.includes(memory.id)) {
    openedMemoryIds.value.push(memory.id)
  }
}
</script>
