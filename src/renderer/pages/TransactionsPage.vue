<template>
  <AppLayout>
    <TableCard action-label="OPTIONS">
      <table class="w-full text-left text-sm uppercase font-bold tracking-tight">
        <thead>
          <tr class="border-b border-slate-800">
            <th class="pb-2">REFERENCE NO. ▼</th>
            <th class="pb-2 text-center">DATE ▼</th>
            <th class="pb-2 text-center">TIME ▼</th>
            <th class="pb-2 text-center">DOCUMENT TYPE ▼</th>
            <th class="pb-2 text-right">CONTRIBUTION ▼</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr v-for="tx in store.transactions" :key="tx.refNo">
            <td class="py-4 text-[#ff3b3b]">{{ tx.refNo }}</td>
            <td class="py-4 text-center">{{ tx.date }}</td>
            <td class="py-4 text-center">{{ tx.time }}</td>
            <td class="py-4 text-center">{{ tx.type }}</td>
            <td class="py-4 text-right">{{ tx.contribution }}</td>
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
</script>
