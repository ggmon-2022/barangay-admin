<template>
  <AuthLayout>
    <div class="relative h-[calc(100vh-60px)] w-full">

      <form
        class="hidden md:block absolute right-[5%] top-[28%] w-[40%] max-w-[580px]"
        @submit.prevent="onLogin"
      >
        <div class="flex flex-col gap-y-8">
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            class="h-[75px] w-full rounded-[12px] border-none bg-white px-8 text-[32px] text-slate-800 shadow-[0_6px_10px_rgba(0,0,0,0.3)] outline-none placeholder:text-[#bcbcbc]"
          />

          <div class="relative">
            <input
              v-model="password"
              type="password"
              placeholder="Password"
              class="h-[75px] w-full rounded-[12px] border-none bg-white px-8 text-[32px] text-slate-800 shadow-[0_6px_10px_rgba(0,0,0,0.3)] outline-none placeholder:text-[#bcbcbc]"
            />
            <div class="mt-2 text-right">
              <button type="button" class="text-[16px] text-black font-semibold hover:underline">
                Forgot Password?
              </button>
            </div>
          </div>

          <div class="mt-4 flex flex-col items-center gap-y-6">
            <button
              type="submit"
              class="h-[65px] w-[75%] rounded-[10px] border border-white/40 bg-[#c7d6f7] text-[32px] font-medium text-black shadow-[0_4px_6px_rgba(0,0,0,0.2)] transition hover:bg-[#b8c9f0]"
            >
              Sign in
            </button>

            <div class="flex w-[85%] items-center gap-4">
              <div class="h-[3px] flex-1 bg-white"></div>
              <span class="text-[32px] font-bold text-white italic">or</span>
              <div class="h-[3px] flex-1 bg-white"></div>
            </div>

            <button
              type="button"
              class="h-[65px] w-[75%] rounded-[10px] border border-white/40 bg-[#c7d6f7] text-[32px] font-medium text-black shadow-[0_4px_6px_rgba(0,0,0,0.2)] transition hover:bg-[#b8c9f0]"
            >
              Sign up
            </button>
          </div>
        </div>
      </form>

      <div class="md:hidden flex h-full items-end pb-12 justify-center px-6">
        <form
          class="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-md shadow-2xl p-8"
          @submit.prevent="onLogin"
        >
          <div class="space-y-5">
            <input
              v-model="email"
              type="email"
              placeholder="Email"
              class="h-14 w-full rounded-xl bg-slate-100 px-5 text-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              v-model="password"
              type="password"
              placeholder="Password"
              class="h-14 w-full rounded-xl bg-slate-100 px-5 text-lg outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button type="submit" class="w-full py-4 bg-[#aebde6] rounded-xl font-bold text-xl shadow-lg">
              SIGN IN
            </button>
          </div>
        </form>
      </div>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AuthLayout from '@/layouts/AuthLayout.vue'

const email = ref('')
const password = ref('')
const error = ref(false)

const router = useRouter()
const auth = useAuthStore()

function onLogin() {
  error.value = false
  const ok = auth.login(email.value, password.value)

  if (ok) {
    router.push('/dashboard')
  } else {
    error.value = true
  }
}
</script>
