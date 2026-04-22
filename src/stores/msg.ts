
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useFlashStore = defineStore('flash', () => {
  const message = ref<string | null>(null)

  function setMessage(msg: string) {
    message.value = msg
  
    setTimeout(() => {
      message.value = null
    }, 3000)
  }

  function clear() {
    message.value = null
  }

  return { message, setMessage, clear }
})
