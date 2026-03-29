<template>
  <AppLayout>
    <div class="bg-white rounded-xl shadow p-6">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-semibold">Residents</h2>
        <button class="bg-blue-600 text-white px-4 py-2 rounded">
          Add Resident
        </button>
      </div>

      <table class="w-full border-collapse">
        <thead>
          <tr class="text-left border-b">
            <th class="py-3">Name</th>
            <th class="py-3">Purok</th>
            <th class="py-3">Age</th>
            <th class="py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="resident in residents" :key="resident.id" class="border-b">
            <td class="py-3">{{ resident.name }}</td>
            <td class="py-3">{{ resident.purok }}</td>
            <td class="py-3">{{ resident.age }}</td>
            <td class="py-3">{{ resident.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import { residents } from '@/stores/mockData'
</script>
