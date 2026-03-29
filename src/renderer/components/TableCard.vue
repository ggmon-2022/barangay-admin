<template>
  <div class="w-full h-full flex flex-col">
    <div class="flex justify-end mb-4">
      <button class="bg-[#ffdb45] text-[#ff3b3b] font-bold px-8 py-2 rounded shadow hover:bg-[#ffe570]">
        {{ actionLabel }}
      </button>
    </div>

    <div class="bg-white rounded-t-lg border-t-[12px] border-[#7c5cfc] flex-1 shadow-2xl overflow-hidden flex flex-col">
      <div class="p-6 flex justify-end">
        <div class="relative w-64">
          <input type="text" placeholder="search" class="w-full border border-slate-400 rounded-full px-4 py-1 text-sm italic outline-none" />
          <span class="absolute right-3 top-1.5 text-slate-400">🔍</span>
        </div>
      </div>

      <div class="px-8 pb-8 flex-1 overflow-auto">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ actionLabel: string }>()
</script>
