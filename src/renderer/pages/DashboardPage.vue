<template>
  <AppLayout>
    <div class="flex items-center justify-center h-full">
      <div class="bg-blue-900/30 backdrop-blur-sm p-12 rounded-lg border border-white/10 w-full max-w-5xl">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

          <button class="bg-[#ffdb45] hover:bg-[#ffe570] transition-transform active:scale-95 flex items-center p-4 rounded-xl shadow-[0_6px_0_#d4b424]">
            <div class="bg-white rounded-full p-4 mr-6 shadow-inner">
              <img src="@/assets/add-resident.png" class="w-14 h-14" />
            </div>
            <span class="text-[32px] font-black text-[#ff3b3b] leading-tight text-left">
              ADD NEW<br/>RESIDENT
            </span>
          </button>

          <button class="bg-[#ffdb45] hover:bg-[#ffe570] transition-transform active:scale-95 flex items-center p-4 rounded-xl shadow-[0_6px_0_#d4b424]">
            <div class="bg-white rounded-full p-4 mr-6 shadow-inner">
              <img src="@/assets/resident-list.png" class="w-14 h-14" />
            </div>
            <span class="text-[32px] font-black text-[#ff3b3b] leading-tight text-left uppercase">
              List of<br/>Residents
            </span>
          </button>

          <button class="bg-[#ffdb45] hover:bg-[#ffe570] transition-transform active:scale-95 flex items-center p-4 rounded-xl shadow-[0_6px_0_#d4b424]">
            <div class="bg-white rounded-full p-4 mr-6 shadow-inner">
              <img src="@/assets/reports.png" class="w-14 h-14" />
            </div>
            <span class="text-[42px] font-black text-[#ff3b3b] flex-1 text-center">
              Reports
            </span>
          </button>

          <router-link to="/analysis" class="bg-[#ffdb45] hover:bg-[#ffe570] transition-transform active:scale-95 flex items-center p-4 rounded-xl shadow-[0_6px_0_#d4b424]">
            <div class="bg-white rounded-full p-4 mr-6 shadow-inner">
              <img src="@/assets/analysis.png" class="w-14 h-14" />
            </div>
            <span class="text-[38px] font-black text-[#ff3b3b] flex-1 text-center uppercase">
              Analysis
            </span>
          </router-link>

        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
</script>
