/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2021-04-22 18:08:08
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\src\main.js
 */
import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import router from './router/index'
import store from './store/index'
import App from './App.vue'

import 'element-plus/lib/theme-chalk/index.css'

createApp(App).use(router).use(store).use(ElementPlus).mount('#app')
