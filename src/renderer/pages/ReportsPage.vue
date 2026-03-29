<template>
  <AppLayout>
    <div class="grid grid-cols-2 gap-4">
      <div
        v-for="item in reports"
        :key="item.title"
        class="bg-white rounded-xl shadow p-6"
      >
        <div class="text-slate-500 text-sm">{{ item.title }}</div>
        <div class="text-3xl font-bold mt-2">{{ item.value }}</div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import { reports } from '@/stores/mockData'
</script>
