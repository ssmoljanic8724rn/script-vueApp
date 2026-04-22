import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import axios from 'axios'

import App from './App.vue'
import router from './router'

axios.defaults.baseURL = 'https://temufromtemu-86jb.onrender.com'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')