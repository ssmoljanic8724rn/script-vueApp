<template>
    <nav class="navbar">
        <router-link to="/">Home </router-link>
        <router-link to="/create">New</router-link>
        <router-link to="/products">Products</router-link>
        <router-link to="/profile" v-if="authStore.isAuthenticated">My Profile</router-link>
        <router-link to="/Login" v-if="!authStore.isAuthenticated" >Login</router-link>
        <router-link to="/Register" v-if="!authStore.isAuthenticated">Register</router-link>
        <button class="btn" v-if="authStore.isAuthenticated" @click="onLogout">
          Logout
        </button>

    </nav>

</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()


const onLogout = () => {
  authStore.logout()
  router.push('/login')
}


</script>

<style scoped>
.navbar {
  width: 100%;
  background-color: #111;
  border-bottom: 1px solid #444;
  padding: 1rem 2rem;

  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}


.navbar a,
.navbar a:visited {
  color: #fff2f2;
  text-decoration: none;
  font-weight: 1000;
  font-size: 0.98rem;
}

.navbar a.router-link-active,
.navbar a.router-link-exact-active {
  color: #fff2f2;
  text-decoration: underline; 
}

.navbar a:hover,
.nav-btn:hover {
  text-decoration: underline;
}


.btn {
  background: none;
  border: none;
  color: #fff2f2;
  font-weight: 1000;
  font-size: 0.98rem;
  cursor: pointer;
  padding: 0;
}

</style>
