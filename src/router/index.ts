import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import MyProfileView from '@/views/MyProfileView.vue'
import RegisterView from '@/views/RegisterView.vue'
import ProductView from '@/views/ProductView.vue'
import ProductsView from '@/views/ProductsView.vue'
import CreateProductView from '@/views/CreateProductView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    { path: '/', name: 'home', component: HomeView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/profile', name: 'my-profile', component: MyProfileView },
    { path: '/products/:id', name: 'product', component: ProductView },
    { path: '/products', name: 'products', component: ProductsView },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/create', name: 'create-product', component: CreateProductView },
    
  ],
})

export default router
