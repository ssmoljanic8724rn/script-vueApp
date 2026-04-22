<template>
  <div class="page">
    <div class="card">
      <h1 class="title">New product</h1>

      <form class="form" @submit.prevent="onSubmit">
        <input
          v-model="title"
          type="text"
          placeholder="Title"
          class="input"
        />

        <textarea
          v-model="description"
          placeholder="Description (optional)"
          class="input"
          rows="3"
        ></textarea>

        <input
          v-model.number="price"
          type="number"
          placeholder="Price"
          class="input"
        />

        <input
          v-model.number="quantity"
          type="number"
          placeholder="Quantity"
          class="input"
        />

        <p v-if="errorMessage" class="error">
          {{ errorMessage }}
        </p>

        <button type="submit" class="button">
          Create product
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { errorHandler } from '@/utils/errorHandler'

const title = ref('')
const description = ref('')
const price = ref<number | null>(null)
const quantity = ref<number | null>(null)
const errorMessage = ref('')

const router = useRouter()
const authStore = useAuthStore()

const onSubmit = async () => {
  errorMessage.value = ''

  
  if (title.value.trim().length < 2) {
    errorMessage.value = 'Title must be at least 2 characters.'
    return
  }

  if (price.value == null || isNaN(price.value) || price.value <= 0) {
    errorMessage.value = 'Price must be a positive number.'
    return
  }

  if (quantity.value == null || isNaN(quantity.value) || quantity.value < 0) {
    errorMessage.value = 'Quantity must be a number (0 or more).'
    return
  }

  if (!authStore.token) {
    errorMessage.value = 'You must be logged in to create a product.'
    return
  }

  try {
    
    
    const imgResponse = await fetch('https://picsum.photos/400/400')
    const imageUrl = imgResponse.url 

    
    const response = await axios.post(
      'https://temufromtemu-86jb.onrender.com/products/',
      {
        title: title.value,
        description: description.value || undefined,
        price: price.value,
        quantity: quantity.value,
        image_url: imageUrl,
      },
      {
        headers: {
          Authorization: `Bearer ${authStore.token}`,
        },
      }
    )

    console.log('New product created:', response.data)

   
    router.push('/products')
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
  max-width: 420px;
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
}

.input:focus {
  border-color: #000000;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.3);
}

.error {
  font-size: 0.85rem;
  color: #b91c1c;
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
}
</style>