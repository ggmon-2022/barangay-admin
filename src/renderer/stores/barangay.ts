import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBarangayStore = defineStore('barangay', () => {
  const residents = ref([
    { id: 1, name: 'Princess Aducal', status: 'Pending' },
    { id: 2, name: 'Chleid Basco', status: 'Reject' },
    { id: 3, name: 'Somjay Casue', status: 'Confirm' },
    { id: 4, name: 'Jonald Valenzuela', status: 'Confirm' }
  ])

  const transactions = ref([
    { refNo: 'AW43SD09SD', date: 'MAR. 23, 2021', time: '15:00', type: 'BARANGAY CLEARANCE', contribution: '99.00' },
    { refNo: 'AW56SA23CX', date: 'MAR. 17, 2021', time: '08:00', type: 'BARANGAY CLEARANCE', contribution: '20.00' },
    { refNo: 'AW89AX56FS', date: 'APR. 29, 2021', time: '10:00', type: 'CERTIFICATE OF RESIDENCY', contribution: '34.00' },
    { refNo: 'AW12ZX23AS', date: 'APR. 17, 2021', time: '12:00', type: 'BARANGAY CLEARANCE', contribution: '10.00' }
  ])

  return { residents, transactions }
})
