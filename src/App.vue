<template>
  <div class="app-wrapper">
    <div
      v-if="flashStore.message"
      class="flash"
    >
      {{ flashStore.message }}
    </div>
    <Navbar />
    <main class="page-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import { RouterView } from 'vue-router'
import { useFlashStore } from '@/stores/msg'

const flashStore = useFlashStore()
</script>

<style>
.app-wrapper {
  min-height: 100vh;
  width: 100%;          
  display: flex;
  flex-direction: column;
  background-color: #c7c7c7;
  color: #000000;
  margin: 0;           
  padding: 0;           
}

.page-content {
  flex: 1;
  width: 100%;          
  padding: 2rem;        
  box-sizing: border-box;
}
.flash {
  position: fixed;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  background: #16a34a;
  color: white;
  padding: 8px 16px;
  border-radius: 999px;
  box-shadow: 0 8px 20px rgba(22, 163, 74, 0.4);
  z-index: 1000;
  font-size: 0.9rem;
}
</style>
