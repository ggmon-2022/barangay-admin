<template>
  <div class="min-h-screen flex flex-col font-sans">
    <header class="h-[70px] bg-[#3e4a71] text-white flex items-center justify-between px-4 z-20 shadow-md">
      <div class="flex items-center">
        <div class="flex items-center gap-2 pr-4 border-r border-white/20">
          <img src="@/assets/logo.png" alt="Logo" class="h-10 w-10" />
          <span class="text-2xl font-medium">Dashboard</span>
          <button class="ml-2 hover:bg-white/10 p-1 rounded">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        <h1 class="pl-6 text-[22px] font-normal tracking-wide hidden md:block">
          Web-based Barangay Management System
        </h1>
      </div>

      <div class="relative group">
        <button class="flex items-center gap-3 hover:bg-white/10 px-3 py-2 rounded-lg transition-colors">
          <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
            <img src="@/assets/avatar.png" alt="Admin" class="w-8 h-8" />
          </div>
          <span class="text-lg">Adminstrator</span>
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </button>

        <div class="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 text-slate-800 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all">
          <button @click="logout" class="flex w-full items-center px-4 py-2 text-sm hover:bg-slate-100 gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </header>

    <div class="flex-1 flex overflow-hidden">
      <aside class="w-[240px] bg-[#1a315e]/90 backdrop-blur-md text-white flex flex-col border-r border-white/10">
        <nav class="mt-8 px-4 space-y-6">
          <RouterLink to="/registration" class="flex items-center gap-4 text-xl hover:text-blue-300 transition-colors">
            <img src="@/assets/registration.png" class="w-8 h-8 invert" />
            Registration
          </RouterLink>
          <RouterLink to="/transactions" class="flex items-center gap-4 text-xl hover:text-blue-300 transition-colors">
            <img src="@/assets/transaction.png" class="w-8 h-8 invert" />
            Transaction
          </RouterLink>
          <RouterLink to="/request" class="flex items-center gap-4 text-xl hover:text-blue-300 transition-colors">
            <img src="@/assets/request.png" class="w-8 h-8 invert" />
            Request
          </RouterLink>
        </nav>
      </aside>

      <main
        class="flex-1 overflow-auto bg-cover bg-center relative"
        :style="{ backgroundImage: `url(${bgImage})` }"
      >
        <div class="absolute inset-0 bg-[#0e2145]/40"></div>

        <div class="relative z-10 p-10 h-full">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import bgImage from '@/assets/app-bg.png'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/login')
}
</script>
