/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: xjh
 * @LastEditTime: 2021-04-23 14:47:53
 */
import { createRouter, createWebHashHistory } from 'vue-router';
// eslint-disable-next-line import/no-unresolved
import Home from '@/views/home.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;
