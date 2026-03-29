<template>
  <AuthLayout>
    <div class="relative h-[calc(100vh-60px)] w-full">

      <form
        class="hidden md:block absolute right-[5%] top-[25%] w-[40%] max-w-[580px] transition-all"
        :class="{ 'animate-shake': loginError }"
        @submit.prevent="onLogin"
      >
        <div class="flex flex-col gap-y-6">
          <div class="flex flex-col gap-2">
            <input
              v-model="email"
              type="email"
              placeholder="Email"
              class="h-[75px] w-full rounded-[12px] border-none bg-white px-8 text-[32px] text-slate-800 shadow-[0_6px_10px_rgba(0,0,0,0.3)] outline-none placeholder:text-[#bcbcbc] focus:ring-4 focus:ring-blue-300"
              required
            />
          </div>

          <div class="relative flex flex-col gap-2">
            <input
              v-model="password"
              type="password"
              placeholder="Password"
              class="h-[75px] w-full rounded-[12px] border-none bg-white px-8 text-[32px] text-slate-800 shadow-[0_6px_10px_rgba(0,0,0,0.3)] outline-none placeholder:text-[#bcbcbc] focus:ring-4 focus:ring-blue-300"
              required
            />
            <div class="mt-2 text-right">
              <button type="button" class="text-[16px] text-black font-semibold hover:underline">
                Forgot Password?
              </button>
            </div>
          </div>

          <div v-if="loginError" class="bg-red-500/90 text-white p-4 rounded-xl text-center text-xl font-bold shadow-lg animate-fade-in">
            {{ errorMessage }}
          </div>

          <div class="mt-2 flex flex-col items-center gap-y-6">
            <button
              type="submit"
              :disabled="isLoading || !isFormValid"
              class="h-[65px] w-[75%] rounded-[10px] border border-white/40 bg-[#c7d6f7] text-[32px] font-medium text-black shadow-[0_4px_6px_rgba(0,0,0,0.2)] transition all hover:bg-[#b8c9f0] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isLoading ? 'Signing in...' : 'Sign in' }}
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
          class="w-full max-w-md rounded-3xl bg-white/90 backdrop-blur-md shadow-2xl p-8 transition-all"
          :class="{ 'animate-shake': loginError }"
          @submit.prevent="onLogin"
        >
          <div class="space-y-5">
            <h2 class="text-2xl font-bold text-slate-800 mb-4">Welcome Back</h2>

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

            <p v-if="loginError" class="text-red-600 text-sm font-bold text-center">
              {{ errorMessage }}
            </p>

            <button
              type="submit"
              :disabled="isLoading || !isFormValid"
              class="w-full py-4 bg-[#aebde6] rounded-xl font-bold text-xl shadow-lg active:scale-95 disabled:opacity-50"
            >
              {{ isLoading ? 'PLEASE WAIT...' : 'SIGN IN' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AuthLayout from '@/layouts/AuthLayout.vue'

// Form State
const email = ref('')
const password = ref('')
const isLoading = ref(false)

// Error State
const loginError = ref(false)
const errorMessage = ref('')

const router = useRouter()
const auth = useAuthStore()

// Basic validation: Email must have @ and password must be 6+ chars
const isFormValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.value) && password.value.length >= 6
})

async function onLogin() {
  // Reset errors
  loginError.value = false
  errorMessage.value = ''

  if (!isFormValid.value) {
    loginError.value = true
    errorMessage.value = "Please enter a valid email and password."
    return
  }

  isLoading.value = true

  try {
    // Assuming auth.login returns a boolean or throws an error
    const success = await auth.login(email.value, password.value)

    if (success) {
      router.push('/dashboard')
    } else {
      triggerError("Invalid credentials. Please try again.")
    }
  } catch (err) {
    triggerError("Server error. Please check your connection.")
  } finally {
    isLoading.value = false
  }
}

function triggerError(msg: string) {
  loginError.value = true
  errorMessage.value = msg
  // Optional: Reset error after 3 seconds
  setTimeout(() => { loginError.value = false }, 4000)
}
</script>

<style scoped>
/* Shake animation for wrong password/email */
.animate-shake {
  animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}

@keyframes shake {
  10%, 90% { transform: translate3d(-1px, 0, 0); }
  20%, 80% { transform: translate3d(2px, 0, 0); }
  30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
  40%, 60% { transform: translate3d(4px, 0, 0); }
}

.animate-fade-in {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
