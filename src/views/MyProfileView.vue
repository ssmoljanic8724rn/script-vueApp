<template>
  <div class="page">
    <h1 class="title">My orders</h1>

    
    <p v-if="!authStore.isAuthenticated" class="info">
      You must be logged in to see your orders.
    </p>

    <p v-if="loading">Loading orders...</p>

    <!-- error -->
    <p v-if="errorMessage" class="error">
      {{ errorMessage }}
    </p>

    <!-- nema porudžbina -->
    <p
      v-if="!loading && !errorMessage && orders.length === 0 && authStore.isAuthenticated"
      class="info"
    >
      You don't have any orders yet.
    </p>

    <!-- lista kartica -->
    <div
      v-if="!loading && !errorMessage && orders.length > 0"
      class="orders-list"
    >
      <div
        v-for="order in orders"
        :key="order.order_id"
        class="order-card"
      >
        <div class="order-header">
          <div class="order-header-left">
            <span class="order-label">Order</span>
            <span class="order-id">ID: {{ order.order_id }}</span>
          </div>
          <span class="order-date">{{ formatDate(order.created_at) }}</span>
        </div>

        <div class="order-body">
          <div class="row">
            <span class="label">Product value:</span>
            <span class="value">{{ formatPrice(productValue(order)) }}</span>
          </div>
          <div class="row">
            <span class="label">Quantity:</span>
            <span class="value">{{ order.quantity }}</span>
          </div>
          <div class="row">
            <span class="label">Total price:</span>
            <span class="value value-total">{{ formatPrice(order.value) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- paginacija -->
    <div
      class="pagination"
      v-if="!loading && !errorMessage && totalPages > 1"
    >
      <button @click="prevPage" :disabled="page === 1">
        Previous
      </button>

      <span>Page {{ page }} / {{ totalPages }}</span>

      <button @click="nextPage" :disabled="page === totalPages">
        Next
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { errorHandler } from '@/utils/errorHandler'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const orders = ref<any[]>([])
const loading = ref(false)
const errorMessage = ref('')

// paginacija
const page = ref(1)
const limit = ref(5)
const total = ref(0)

const totalPages = computed(() => {
  if (!total.value || !limit.value) return 1
  return Math.max(1, Math.ceil(total.value / limit.value))
})

const loadOrders = async () => {
  if (!authStore.isAuthenticated || !authStore.userId) {
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    const response = await axios.get(
      `https://temufromtemu-86jb.onrender.com/orders/${authStore.userId}`,
      {
        params: {
          page: page.value,
          limit: limit.value,
        },
        headers: {
          Authorization: `Bearer ${authStore.token}`,
        },
      }
    )

    console.log('GET /orders/:userId', response.data)

    orders.value = response.data.orders
    total.value = response.data.total
  } catch (error: any) {
    console.error(error)
    errorMessage.value = errorHandler(error)
  } finally {
    loading.value = false
  }
}

const nextPage = () => {
  if (page.value < totalPages.value) {
    page.value++
    loadOrders()
  }
}

const prevPage = () => {
  if (page.value > 1) {
    page.value--
    loadOrders()
  }
}

const productValue = (order: any) => {
  if (!order.quantity || order.quantity <= 0) return order.value
  return order.value / order.quantity
}

const formatPrice = (n: number) => {
  return `${n.toFixed(2)} €`
}

const formatDate = (iso: string) => {
  return new Date(iso).toLocaleString()
}

onMounted(() => {
  loadOrders()
})
</script>

<style scoped>
.page {
  padding: 1.5rem 1rem;
  max-width: 520px;
  margin: 0 auto;
}

.title {
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 1rem;
  text-align: center;
}

.error {
  color: #b91c1c;
  margin-bottom: 0.75rem;
  text-align: center;
}

.info {
  color: #4b5563;
  margin-bottom: 0.75rem;
  text-align: center;
}

/* lista kartica */
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

/* jedna kartica */
.order-card {
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  padding: 0.6rem 0.8rem;
  box-shadow: 0 4px 10px rgba(15, 23, 42, 0.05);
}

/* header kartice */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.3rem;
}

.order-header-left {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.order-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: #111827;
}

/* ID manje upadljiv */
.order-id {
  font-size: 0.75rem;
  color: #9ca3af;         /* svetlo siva */
  word-break: break-all;  /* da ne pravi širok red */
}

.order-date {
  font-size: 0.8rem;
  color: #6b7280;
}

/* telo kartice */
.order-body {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
}

.label {
  color: #4b5563;
}

.value {
  font-weight: 500;
}

.value-total {
  color: #16a34a;
}

/* paginacija – centrirana */
.pagination {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: center;
}

.pagination button {
  padding: 0.25rem 0.7rem;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
  background: #f3f4f6;
  cursor: pointer;
  font-size: 0.85rem;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: default;
}
</style>
