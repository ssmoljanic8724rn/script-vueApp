<template>
  <div class="page">
   
    <p v-if="loading">Loading products...</p>

    
    <p v-if="errorMessage" class="error">
      {{ errorMessage }}
    </p>

    
    <p v-if="!loading && !errorMessage && products.length === 0">
      No products found.
    </p>

    <!-- Lista proizvoda -->
    <ul v-if="!loading && !errorMessage && products.length > 0">
      <li v-for="product in products" :key="product.product_id" class="item">
        
        <router-link
          class="item-link"
          :to="{ name: 'product', params: { id: product.product_id } }"
        >
          <img
            v-if="product.image_url"
            :src="product.image_url"
            alt="Product image"
            class="thumb"
          />
          <div class="info">
            <strong>{{ product.title }}</strong>

            <span class="meta-line">
              Price: {{ product.price }}
            </span>

            <span class="meta-line">
              Quantity: {{ product.quantity }}
            </span>

            <span class="meta-line">
              Created:
              {{ new Date(product.created_at).toLocaleString() }}
            </span>
          </div>
        </router-link>

        
        <div class="creator-line">
          <span>By</span>
          <button
            type="button"
            class="link-button"
            @click="filterByCreator(product.creator.user_id)"
          >
            {{ product.creator.username }}
          </button>
        </div>
      </li>
    </ul>

    <!-- Paginacija -->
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
import { ref, computed, onMounted, watch } from 'vue'
import axios from 'axios'
import { errorHandler } from '@/utils/errorHandler'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const products = ref<any[]>([])
const loading = ref(false)
const errorMessage = ref('')

// paginacija
const page = ref(1)
const limit = ref(5)
const total = ref(0)


const creatorId = computed(() => route.query.creator as string | undefined)

const totalPages = computed(() => {
  if (!total.value || !limit.value) return 1
  return Math.max(1, Math.ceil(total.value / limit.value))
})

const loadProducts = async () => {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await axios.get(
      'https://temufromtemu-86jb.onrender.com/products',
      {
        params: {
          page: page.value,
          limit: limit.value,
          creator: creatorId.value, 
        },
      }
    )

    console.log('GET /products:', response.data)

    products.value = response.data.products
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
    loadProducts()
  }
}

const prevPage = () => {
  if (page.value > 1) {
    page.value--
    loadProducts()
  }
}

// klik na ime kreatora 
const filterByCreator = (id: string) => {
  page.value = 1
  router.push({
    name: 'products',
    query: { creator: id },
  })
}

// ako se promeni query (creator=...), ponovo učitaj proizvode
watch(
  () => route.query.creator,
  () => {
    page.value = 1
    loadProducts()
  }
)

onMounted(() => {
  loadProducts()
})
</script>

<style scoped>
.page {
  padding: 1.5rem 2rem;
}

.error {
  color: #b91c1c;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.item {
  padding: 0.75rem 0;
  border-bottom: 1px solid #e5e7eb;
}


.item-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-decoration: none;
  color: inherit;
}

.thumb {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 6px;
  flex-shrink: 0;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.info strong {
  font-size: 1rem;
  font-weight: 600;
}

.meta-line {
  font-size: 0.9rem;
  color: #4b5563;
}


.creator-line {
  margin-top: 0.25rem;
  margin-left: 136px; 
  font-size: 0.85rem;
  color: #4b5563;
  display: flex;
  gap: 0.25rem;
  align-items: center;
}


.link-button {
  border: none;
  background: none;
  padding: 0;
  margin: 0;
  color: #000000;
  cursor: pointer;
  font-size: 0.85rem;
  text-decoration: underline;
}

/* paginacija */
.pagination {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
  align-items: center;
}

.pagination button {
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
  background: #f3f4f6;
  cursor: pointer;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: default;
}
</style>
