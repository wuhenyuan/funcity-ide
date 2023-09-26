/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-09-26 17:26:18
 */
import { createRouter, createWebHashHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import testRoute from './testRoute';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/test',
    name: 'Test',
    component: () => import('@/views/Test.vue'),
    children: testRoute
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;
