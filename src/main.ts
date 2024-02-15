import 'reflect-metadata'
import './ui/assets/styles/main.sass'

import { i18n } from './application/i18n/index'

import { createApp } from 'vue'
import App from './ui/app/App.vue'
import router from './ui/router'

import { MotionPlugin } from '@vueuse/motion'

createApp(App).use(i18n).use(MotionPlugin).use(router).mount('#app')
