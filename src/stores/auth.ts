// src/stores/auth.ts
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
 
  const token = ref<string | null>(localStorage.getItem('user_token'))
  const username = ref<string | null>(localStorage.getItem('username'))
  const userId = ref<string | null>(localStorage.getItem('user_id'))

  const isAuthenticated = computed(() => !!token.value)

  function login(newToken: string, newUsername: string, newUserId: string) {
    token.value = newToken
    username.value = newUsername
    userId.value = newUserId

    localStorage.setItem('user_token', newToken)
    localStorage.setItem('username', newUsername)
    localStorage.setItem('user_id', newUserId)
  }

  function logout() {
    token.value = null
    username.value = null
    userId.value = null

    localStorage.removeItem('user_token')
    localStorage.removeItem('username')
    localStorage.removeItem('user_id')
  }

  return {
    token,
    username,
    userId,
    isAuthenticated,
    login,
    logout,
  }
})
