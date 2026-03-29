<template>
  <div class="relative min-h-screen w-full overflow-hidden bg-[#aebde6] font-sans">
    <img
      :src="bgImage"
      alt="Barangay background"
      class="absolute inset-0 h-full w-full object-cover opacity-90"
    />

    <div class="absolute inset-0 bg-gradient-to-r from-[#1e3679]/80 to-[#1e3679]/20"></div>

    <div
      class="absolute z-20 top-[5%] right-[4%] text-right leading-[1.1] select-none"
    >
      <h1 class="text-white font-black tracking-tight text-[32px] md:text-[50px] lg:text-[68px] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] uppercase italic">
        Web-Based Barangay<br />
        Management System
      </h1>
    </div>

    <div class="relative z-10 min-h-screen flex flex-col">
      <main class="flex-1">
        <slot />
      </main>

      <footer
        class="h-[60px] flex items-center justify-center bg-[#aebde6]/90 backdrop-blur-sm text-[#1d1d1d] text-[14px] font-medium"
      >
        © 2026 Barangay Request Form Services
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import bgImage from '@/assets/auth-bg.png'
</script>
