<template>
  <div class="page">
    <button class="back-btn" @click="goBack">← Back</button>

    <p v-if="loading">Loading product...</p>

    <p v-if="errorMessage" class="error">
      {{ errorMessage }}
    </p>

    
    <div v-if="!loading && product" class="card">
      
      <div v-if="!isEditing">
        <img
          v-if="product.image_url"
          :src="product.image_url"
          alt="Product image"
          class="image"
        />

        <h1 class="title">{{ product.title }}</h1>

        <p class="price">Price: {{ product.price }} €</p>

        <p v-if="product.creator" class="creator">
          Creator: {{ product.creator.username }}
        </p>

        <p v-if="product.description" class="desc">
          Description: {{ product.description }}
        </p>

        <p class="qty">Quantity: {{ product.quantity }}</p>

       
        <p v-if="isOutOfStock" class="out-of-stock">
          Out of stock
        </p>

        
        <div v-if="canBuy" class="buy-box">
          <label class="buy-field">
            <span>Buy quantity</span>
            <input
              v-model.number="buyQuantity"
              type="number"
              min="1"
              :max="product.quantity"
              class="input input-small"
            />
          </label>

          <button class="buy-btn" @click="onBuy">
            Buy
          </button>

          <p v-if="buyMessage" class="buy-message">
            {{ buyMessage }}
          </p>
        </div>

        
        <div class="actions">
          <button
            v-if="canEdit"
            class="edit-btn"
            @click="startEdit"
          >
            Edit product
          </button>

          <button
            v-if="canDelete"
            class="delete-btn"
            @click="askDelete"
          >
            Delete product
          </button>
        </div>
      </div>

      
      <div v-else class="edit-form">
        <h2 class="edit-title">Edit product</h2>

        <label class="field">
          <span>Title</span>
          <input
            v-model="editTitle"
            type="text"
            class="input"
          />
        </label>

        <label class="field">
          <span>Price</span>
          <input
            v-model.number="editPrice"
            type="number"
            step="0.01"
            class="input"
          />
        </label>

        <label class="field">
          <span>Quantity</span>
          <input
            v-model.number="editQuantity"
            type="number"
            class="input"
          />
        </label>

        <label class="field">
          <span>Description</span>
          <textarea
            v-model="editDescription"
            rows="3"
            class="input textarea"
          ></textarea>
        </label>

        <p v-if="errorMessage" class="error">
          {{ errorMessage }}
        </p>

        <div class="edit-actions">
          <button class="btn-cancel" @click="cancelEdit">
            Cancel
          </button>
          <button class="btn-save" @click="saveEdit">
            Save changes
          </button>
        </div>
      </div>
    </div>

    
    <div v-if="showConfirmDelete" class="confirm-overlay">
      <div class="confirm-box">
        <p class="confirm-title">Delete product</p>
        <p class="confirm-text">
          Are you sure you want to delete this product?
        </p>

        <div class="confirm-actions">
          <button class="btn-cancel" @click="cancelDelete">
            Cancel
          </button>
          <button class="btn-delete" @click="confirmDelete">
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { errorHandler } from '@/utils/errorHandler'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()


const routeId = computed(() => route.params.id as string)

// glavni product
const product = ref<any | null>(null)
const loading = ref(false)
const errorMessage = ref('')

// EDIT 
const isEditing = ref(false)
const editTitle = ref('')
const editPrice = ref<number | null>(null)
const editQuantity = ref<number | null>(null)
const editDescription = ref('')

// DELETE 
const showConfirmDelete = ref(false)

// BUY
const buyQuantity = ref<number>(1)
const buyMessage = ref('')

// da li je ulogovani korisnik kreator proizvoda 
const canDelete = computed(() => {
  if (!authStore.isAuthenticated || !product.value) return false
  return product.value.creator?.user_id === authStore.userId
})

const canEdit = canDelete


const isOutOfStock = computed(() => {
  if (!product.value) return false
  return product.value.quantity === 0
})


const canBuy = computed(() => {
  if (!authStore.isAuthenticated || !product.value) return false

  // ne može da kupi sopstveni proizvod
  if (product.value.creator?.user_id === authStore.userId) return false

  
  if (product.value.quantity === 0) return false

  return true
})

const loadProduct = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await axios.get(
      `https://temufromtemu-86jb.onrender.com/products/${routeId.value}`
    )

    console.log('GET /products/:id response:', response.data)
    
    product.value = response.data.product

    if (product.value) {
      editTitle.value = product.value.title
      editPrice.value = product.value.price
      editQuantity.value = product.value.quantity
      editDescription.value = product.value.description || ''
    }

    console.log('PRODUCT LOADED:', product.value)
    console.log('LOGGED USER:', authStore.username)
    console.log('CREATOR USERNAME:', product.value.creator?.username)
  } catch (error: any) {
    console.error('Error loading product:', error)
    errorMessage.value = errorHandler(error)
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.back()
}

const startEdit = () => {
  if (!canEdit.value || !product.value) return

  isEditing.value = true
  editTitle.value = product.value.title
  editPrice.value = product.value.price
  editQuantity.value = product.value.quantity
  editDescription.value = product.value.description || ''
}


const cancelEdit = () => {
  isEditing.value = false
  errorMessage.value = ''
}

// 
const saveEdit = async () => {
  if (!canEdit.value) {
    errorMessage.value = 'You are not allowed to edit this product.'
    return
  }

  if (!authStore.token) {
    errorMessage.value = 'You must be logged in to edit a product.'
    return
  }

  
  if (!editTitle.value || editTitle.value.trim().length < 2) {
    errorMessage.value = 'Title must be at least 2 characters.'
    return
  }

  if (editPrice.value == null || editPrice.value <= 0) {
    errorMessage.value = 'Price must be a positive number.'
    return
  }

  if (editQuantity.value == null || editQuantity.value < 0) {
    errorMessage.value = 'Quantity must be 0 or more.'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    await axios.patch(
      `https://temufromtemu-86jb.onrender.com/products/${routeId.value}`,
      {
        title: editTitle.value,
        price: editPrice.value,
        quantity: editQuantity.value,
        description: editDescription.value || undefined,
      },
      {
        headers: {
          Authorization: `Bearer ${authStore.token}`,
        },
      }
    )

    
    await loadProduct()
    isEditing.value = false
  } catch (error: any) {
    console.error('Error editing product:', error)
    errorMessage.value = errorHandler(error)
  } finally {
    loading.value = false
  }
}

// kreiranje ordera
const onBuy = async () => {
  buyMessage.value = ''
  errorMessage.value = ''

  if (!canBuy.value) {
    errorMessage.value = 'You are not allowed to buy this product.'
    return
  }

  if (!authStore.token) {
    errorMessage.value = 'You must be logged in to buy a product.'
    return
  }

  if (!authStore.userId) {
    errorMessage.value = 'User id missing. Please log in again.'
    return
  }

  if (buyQuantity.value <= 0) {
    errorMessage.value = 'Quantity must be at least 1.'
    return
  }

  if (product.value && buyQuantity.value > product.value.quantity) {
    errorMessage.value = 'Not enough quantity available.'
    return
  }

  loading.value = true

  try {
    const orderValue = product.value.price * buyQuantity.value

    await axios.post(
      'https://temufromtemu-86jb.onrender.com/orders',
      {
        product_id: product.value.product_id,
        quantity: buyQuantity.value,
        value: orderValue,
        user_id: authStore.userId, 
      },
      {
        headers: {
          Authorization: `Bearer ${authStore.token}`,
        },
      }
    )

    buyMessage.value = 'Order created successfully.'

    
    if (product.value) {
      product.value.quantity -= buyQuantity.value
      if (product.value.quantity < 0) {
        product.value.quantity = 0
      }
    }

    buyQuantity.value = 1
  } catch (error: any) {
    console.error('Error buying product:', error)
    console.log('Buy error data:', error.response?.data)
    errorMessage.value = errorHandler(error)
  } finally {
    loading.value = false
  }
}


const askDelete = () => {
  if (!canDelete.value) return
  showConfirmDelete.value = true
}

const cancelDelete = () => {
  showConfirmDelete.value = false
}


const confirmDelete = async () => {
  if (!canDelete.value) {
    errorMessage.value = 'You are not allowed to delete this product.'
    showConfirmDelete.value = false
    return
  }

  if (!authStore.token) {
    errorMessage.value = 'You must be logged in to delete a product.'
    showConfirmDelete.value = false
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    await axios.delete(
      `https://temufromtemu-86jb.onrender.com/products/${routeId.value}`,
      {
        headers: {
          Authorization: `Bearer ${authStore.token}`,
        },
      }
    )

    router.push('/products')
  } catch (error: any) {
    console.error('Error deleting product:', error)
    errorMessage.value = errorHandler(error)
  } finally {
    loading.value = false
    showConfirmDelete.value = false
  }
}

onMounted(() => {
  loadProduct()
})
</script>

<style scoped>
.page {
  padding: 1.5rem 2rem;
  min-height: 100vh;
  background: #f3f4f6;
}

.back-btn {
  margin-bottom: 1rem;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.9rem;
}

.error {
  color: #b91c1c;
  margin-bottom: 0.75rem;
}

.card {
  max-width: 520px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  padding: 1.25rem 1.5rem;
  background: #ffffff;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);
}

.image {
  width: 100%;
  max-height: 260px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.75rem;
}

.title {
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.price {
  font-weight: 600;
  color: #16a34a;
  margin-bottom: 0.25rem;
}

.creator {
  font-size: 0.9rem;
  color: #4b5563;
  margin-bottom: 0.5rem;
}

.qty {
  font-size: 0.95rem;
  color: #4b5563;
  margin-top: 0.25rem;
}

.desc {
  margin-top: 0.25rem;
  font-size: 0.95rem;
  color: #374151;
}

.out-of-stock {
  margin-top: 0.25rem;
  font-size: 0.9rem;
  color: #b91c1c;
  font-weight: 600;
}

.actions {
  margin-top: 0.75rem;
  display: flex;
  gap: 0.5rem;
}


.edit-btn,
.delete-btn {
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
}

.edit-btn {
  background: #111827;
  color: white;
}

.edit-btn:hover {
  background: #374151;
}

.delete-btn {
  background: #dc2626;
  color: white;
}

.delete-btn:hover {
  background: #b91c1c;
}



.buy-box {
  margin-top: 0.75rem;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.buy-field {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 0.9rem;
}

.buy-field span {
  color: #374151;
}

.input {
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: 6px;
  border: 1px solid #000000;
  font-size: 0.95rem;
  outline: none;
}

.input:focus {
  border-color: #000000;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.3);
}

.input-small {
  width: 100px;
}

.buy-btn {
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  border: none;
  background: #111827;
  color: #ffffff;
  cursor: pointer;
  font-size: 0.9rem;
}

.buy-btn:hover {
  background: #374151;
}

.buy-message {
  font-size: 0.85rem;
  color: #16a34a;
}

/* EDIT forma */

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.edit-title {
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.9rem;
}

.field span {
  color: #374151;
}

.textarea {
  resize: vertical;
}

.edit-actions {
  margin-top: 0.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.btn-cancel,
.btn-save {
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-cancel {
  background: #e5e7eb;
  color: #111827;
}

.btn-save {
  background: #111827;
  color: #ffffff;
}

.btn-save:hover {
  background: #374151;
}

/* Overlay za confirm delete */

.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
}

.confirm-box {
  width: 100%;
  max-width: 320px;
  background: #ffffff;
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.35);
}

.confirm-title {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.confirm-text {
  font-size: 0.95rem;
  color: #4b5563;
  margin-bottom: 0.75rem;
}

.confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.confirm-actions .btn-cancel {
  background: #e5e7eb;
  color: #111827;
}

.confirm-actions .btn-delete {
  background: #dc2626;
  color: white;
}

.confirm-actions .btn-delete:hover {
  background: #b91c1c;
}
</style>
