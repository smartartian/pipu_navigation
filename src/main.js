import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/theme-chalk/src/index.scss'
import './assets/styles/element/index.scss'
createApp(App).use(ElementPlus).mount('#app')
