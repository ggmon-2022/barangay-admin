<template>
  <AppLayout>
    <div class="p-8 max-w-7xl mx-auto">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-5xl font-black text-[#ffdb45] drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] uppercase">
          Analysis
        </h1>
        <router-link
          to="/"
          class="bg-[#ff3b3b] text-white font-bold py-2 px-6 rounded-full hover:bg-red-600 transition-colors shadow-[0_4px_0_#b91c1c] active:translate-y-1 active:shadow-none"
        >
          BACK
        </router-link>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div class="bg-blue-900/30 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl transition-all duration-300 h-fit">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h2 class="text-3xl font-black text-white uppercase italic-none">Resident Stats</h2>
              <p class="text-[#ffdb45] font-black text-4xl mt-2">1,284 <span class="text-sm text-white/60">POPULATION</span></p>
            </div>
            <button
              @click="isResExpanded = !isResExpanded"
              class="bg-[#ffdb45] text-[#ff3b3b] font-black px-4 py-2 rounded-lg shadow-[0_4px_0_#d4b424] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all"
            >
              {{ isResExpanded ? 'HIDE DETAILS' : 'VIEW VISUALS' }}
            </button>
          </div>

          <div v-if="!isResExpanded" class="grid grid-cols-2 gap-4">
             <div class="bg-white p-4 rounded-xl text-center shadow-inner">
                <p class="text-[10px] font-black text-blue-400 uppercase">Avg Age</p>
                <p class="text-3xl font-black text-blue-900">34</p>
              </div>
              <div class="bg-white p-4 rounded-xl text-center shadow-inner">
                <p class="text-[10px] font-black text-blue-400 uppercase">Seniors</p>
                <p class="text-3xl font-black text-[#ff3b3b]">184</p>
              </div>
          </div>

          <div v-if="isResExpanded" class="mt-6 space-y-6 border-t border-white/10 pt-6 animate-in">
            <div class="flex bg-black/20 rounded-full p-1 border border-white/10">
              <button @click="resView = 'bar'" class="flex-1 py-2 rounded-full font-bold text-sm uppercase transition-colors" :class="resView === 'bar' ? 'bg-[#ffdb45] text-[#ff3b3b]' : 'text-white hover:bg-white/5'">Bar Chart</button>
              <button @click="resView = 'pie'" class="flex-1 py-2 rounded-full font-bold text-sm uppercase transition-colors" :class="resView === 'pie' ? 'bg-[#ffdb45] text-[#ff3b3b]' : 'text-white hover:bg-white/5'">Pie Chart</button>
            </div>

            <div class="bg-white/5 rounded-xl p-4">
                <h3 class="text-white font-bold uppercase text-xs mb-4 text-center">Age Distribution</h3>
                <div class="h-64 relative">
                    <Bar v-if="resView === 'bar'" :data="ageData" :options="chartOptions" />
                    <Pie v-if="resView === 'pie'" :data="ageDataPie" :options="pieChartOptions" />
                </div>
            </div>

             <div class="bg-white/5 rounded-xl p-4">
                <h3 class="text-white font-bold uppercase text-xs mb-4 text-center">Gender Distribution</h3>
                <div class="h-64 relative">
                    <Bar v-if="resView === 'bar'" :data="genderData" :options="chartOptions" />
                    <Pie v-if="resView === 'pie'" :data="genderData" :options="pieChartOptions" />
                </div>
            </div>
          </div>
        </div>

        <div class="space-y-8">

          <div class="bg-blue-900/30 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl h-fit">
            <div class="flex justify-between items-start mb-4">
              <div>
                <h2 class="text-3xl font-black text-white uppercase leading-tight">Document<br/>Requests</h2>
                <p class="text-[#ffdb45] font-black text-4xl mt-2">452 <span class="text-sm text-white/60">TOTAL</span></p>
              </div>
              <button
                @click="isDocsExpanded = !isDocsExpanded"
                class="bg-[#ffdb45] text-[#ff3b3b] font-black px-4 py-2 rounded-lg shadow-[0_4px_0_#d4b424] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all"
              >
                {{ isDocsExpanded ? 'HIDE DETAILS' : 'VIEW VISUALS' }}
              </button>
            </div>

            <div v-if="isDocsExpanded" class="mt-6 space-y-6 border-t border-white/10 pt-6 animate-in">
              <div class="flex bg-black/20 rounded-full p-1 border border-white/10">
                <button @click="docView = 'bar'" class="flex-1 py-2 rounded-full font-bold text-sm uppercase transition-colors" :class="docView === 'bar' ? 'bg-[#ffdb45] text-[#ff3b3b]' : 'text-white hover:bg-white/5'">Bar Chart</button>
                <button @click="docView = 'pie'" class="flex-1 py-2 rounded-full font-bold text-sm uppercase transition-colors" :class="docView === 'pie' ? 'bg-[#ffdb45] text-[#ff3b3b]' : 'text-white hover:bg-white/5'">Pie Chart</button>
              </div>

              <div class="bg-white/5 rounded-xl p-4">
                <h3 class="text-white font-bold uppercase text-xs mb-4 text-center">Requests by Type</h3>
                <div class="h-64 relative">
                    <Bar v-if="docView === 'bar'" :data="docData" :options="chartOptions" />
                    <Pie v-if="docView === 'pie'" :data="docData" :options="pieChartOptions" />
                </div>
              </div>
            </div>
          </div>

          <div class="bg-blue-900/30 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl h-fit">
            <h2 class="text-3xl font-black text-white uppercase mb-6">Complaints</h2>
            <div class="grid grid-cols-3 gap-4">
              <div class="bg-white p-4 rounded-xl text-center shadow-inner">
                <p class="text-3xl font-black text-blue-900">84</p>
                <p class="text-[10px] font-black text-blue-400 uppercase">Total</p>
              </div>
              <div class="bg-[#ff3b3b] p-4 rounded-xl text-center shadow-[0_4px_0_#b91c1c]">
                <p class="text-3xl font-black text-white">12</p>
                <p class="text-[10px] font-black text-white/80 uppercase">Pending</p>
              </div>
              <div class="bg-green-500 p-4 rounded-xl text-center shadow-[0_4px_0_#15803d]">
                <p class="text-3xl font-black text-white">72</p>
                <p class="text-[10px] font-black text-white/80 uppercase">Solved</p>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-2 bg-blue-900/30 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl h-fit">
          <div class="flex justify-between items-start mb-6">
              <h2 class="text-3xl font-black text-[#ffdb45] uppercase">Financial Summary</h2>
               <button
                @click="isFinExpanded = !isFinExpanded"
                class="bg-[#ff3b3b] text-white font-black px-4 py-2 rounded-lg shadow-[0_4px_0_#b91c1c] hover:brightness-110 active:translate-y-1 active:shadow-none transition-all text-sm"
              >
                {{ isFinExpanded ? 'HIDE' : 'VIEW GRAPH' }}
              </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div class="bg-white p-8 rounded-2xl shadow-inner text-center">
              <p class="text-blue-900/60 font-black uppercase text-sm">Total Collections</p>
              <p class="text-5xl font-black text-[#ff3b3b]">₱142,500</p>
            </div>

            <div v-if="isFinExpanded" class="md:col-span-2 h-64 bg-white/5 rounded-xl p-4 animate-in">
                <Bar :data="financialData" :options="chartOptions" />
            </div>
          </div>
        </div>

      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import {
  Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement
} from 'chart.js'
import { Bar, Pie } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

// Expansion Control States
const isResExpanded = ref(false)
const isDocsExpanded = ref(false)
const isFinExpanded = ref(false)

// Internal View States (bar vs pie)
const resView = ref<'bar' | 'pie'>('bar')
const docView = ref<'bar' | 'pie'>('bar')

// Shared Chart Options
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { ticks: { color: '#ffffff', font: {family: 'Inter, sans-serif', weight: 'bold'} }, grid: { color: 'rgba(255,255,255,0.1)' } },
    x: { ticks: { color: '#ffffff', font: {family: 'Inter, sans-serif'} }, grid: { display: false } }
  }
}

const pieChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'right',
      labels: { color: '#ffffff', font: { family: 'Inter, sans-serif', weight: 'bold', size: 10 }, boxWidth: 15 }
    }
  }
}

// Chart Color Palette matching theme
const themeColors = ['#ffdb45', '#ff3b3b', '#ffffff', '#3b82f6', '#22c55e']

// --- Resident Data ---
const ageData = {
  labels: ['0-12', '13-19', '20-59', '60+'],
  datasets: [{
    label: 'Population',
    backgroundColor: '#ffdb45',
    borderRadius: 5,
    data: [200, 150, 750, 184]
  }]
}

// Separate data structure for Pie because it needs array of colors
const ageDataPie = {
  labels: ['Children', 'Teens', 'Adults', 'Seniors'],
  datasets: [{
    backgroundColor: themeColors,
    borderWidth: 0,
    data: [200, 150, 750, 184]
  }]
}

const genderData = {
  labels: ['Male', 'Female'],
  datasets: [{
    label: 'Count',
    backgroundColor: ['#3b82f6', '#ff3b3b'], // Blue and Red
    borderWidth: 0,
    data: [610, 674]
  }]
}

// --- Document Data ---
const docData = {
  labels: ['Clearance', 'Indigency', 'Residency'],
  datasets: [{
    label: 'Requests',
    backgroundColor: themeColors.slice(0,3),
    borderRadius: 5,
    borderWidth: 0,
    data: [245, 128, 79]
  }]
}

// --- Financial Data ---
const financialData = {
  labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  datasets: [{
    label: 'Collection',
    backgroundColor: '#ff3b3b',
    borderRadius: 8,
    data: [22000, 28000, 45000, 32000, 38000, 42000]
  }]
}
</script>

<style scoped>
.animate-in {
  animation: fadeInDown 0.3s ease-out forwards;
}

@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Ensure chart containers scale correctly */
canvas {
  width: 100% !important;
  height: 100% !important;
}

.h-fit { height: fit-content; }
</style>
