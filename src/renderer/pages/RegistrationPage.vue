<template>
  <AppLayout>
    <TableCard action-label="Add Resident">
      <table class="w-full text-left">
        <thead>
          <tr class="border-b-2 border-slate-800 text-lg">
            <th class="pb-2 font-medium">Names <span class="ml-1">▼</span></th>
            <th class="pb-2"></th>
            <th class="pb-2"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="person in store.residents" :key="person.id">
            <td class="py-4 text-[#ff3b3b] font-medium">{{ person.name }}</td>
            <td class="py-4 text-center">
              <span :class="statusClass(person.status)" class="px-4 py-0.5 rounded-full text-sm font-bold shadow-sm">
                {{ person.status }}
              </span>
            </td>
            <td class="py-4 text-right italic text-slate-600">
              details <span class="border border-slate-400 p-0.5">📄</span>
            </td>
          </tr>
        </tbody>
      </table>
    </TableCard>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'
import TableCard from '@/components/TableCard.vue'
import { useBarangayStore } from '@/stores/barangay'

const store = useBarangayStore()

const statusClass = (status: string) => {
  if (status === 'Pending') return 'bg-[#ffdb45] text-black'
  if (status === 'Reject') return 'bg-[#ff3b3b] text-white'
  return 'bg-[#50d86a] text-white' // Confirm
}
</script>
