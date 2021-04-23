/*
 * @Author: your name
 * @Date: 2021-04-22 16:25:54
 * @LastEditTime: 2021-04-22 18:04:48
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\src\router\index.js
 */
import { createRouter, createWebHashHistory } from 'vue-router'
// eslint-disable-next-line import/no-unresolved
import Home from '@/views/home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
