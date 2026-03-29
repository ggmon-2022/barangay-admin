import { defineStore } from 'pinia'

type User = {
  email: string
  name: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null
  }),

  getters: {
    isLoggedIn: (state) => !!state.user
  },

  actions: {
    login(email: string, password: string) {
      if (email === 'admin@barangay.com' && password === '123456') {
        this.user = {
          email,
          name: 'Administrator'
        }
        return true
      }
      return false
    },

    logout() {
      this.user = null
    }
  }
})
