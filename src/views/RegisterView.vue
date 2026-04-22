<template>
  <div class="page">
    <div class="card">
      <h1 class="title">Register</h1>

      <form class="form" @submit.prevent="onSubmit">
        <input
          v-model="username"
          type="text"
          name="username"
          id="username"
          placeholder="Username"
          class="input"
        />

        <input
          v-model="password"
          type="password"
          name="password"
          id="password"
          placeholder="Password"
          class="input"
        />

        <input
          v-model="confirmPassword"
          type="password"
          name="confirm-password"
          id="confirm-password"
          placeholder="Confirm password"
          class="input"
        />

        <p v-if="errorMessage" class="error">
          {{ errorMessage }}
        </p>

        <button id="register-button" type="submit" class="button">
          Register
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { errorHandler } from '@/utils/errorHandler'
import { useFlashStore } from '@/stores/msg'


const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')

const router = useRouter()
const flashStore = useFlashStore()

const onSubmit = async () => {
  console.log('FORM SUBMITTED')        
  console.log('username =', username.value)
  console.log('password =', password.value)
  errorMessage.value = ''

  const uLen = username.value.length
  const pLen = password.value.length

  
  if (uLen < 2 || uLen > 32) {
    errorMessage.value = 'Username must be between 2 and 32 characters.'
    return
  }

  if (pLen < 8 || pLen > 128) {
    errorMessage.value = 'Password must be between 8 and 128 characters.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  try {
    const response = await axios.post(
      'https://temufromtemu-86jb.onrender.com/auth/register',
      {
        username: username.value,
        password: password.value,
      }
    )

    console.log(response.data)

    flashStore.setMessage('Your account has been created. You can now log in.')
  
    router.push('/login')
  } catch (error: any) {
    console.error(error)
    errorMessage.value = errorHandler(error)
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f3f4f6; 
}

.card {
  width: 100%;
  max-width: 360px;
  padding: 24px 28px;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.12);
}


.title {
  text-align: center;
  margin-bottom: 18px;
  font-size: 1.6rem;
  font-weight: 600;
  color: #111827;
}


.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}


.input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #000000;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input::placeholder {
  color: #9ca3af;
}

.input:focus {
  border-color: #000000;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.3);
}


.button {
  margin-top: 6px;
  padding: 10px 12px;
  border-radius: 6px;
  border: none;
  background: #000000;
  color: white;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s ease,
    box-shadow 0.1s ease;
}

.button:hover {
  background: #000000;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.35);
  transform: translateY(-1px);
}

.button:active {
  transform: translateY(0);
  box-shadow: none;
}

.error {
  font-size: 0.85rem;
  color: #b91c1c;
}

</style>
