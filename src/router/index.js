/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: su
 * @LastEditTime: 2023-10-12 17:16:43
 */
import { createRouter, createWebHashHistory } from 'vue-router';
// eslint-disable-next-line import/no-unresolved
// import Home from '@/views/Home.vue';
import testRoute from './testRoute';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: import('@/views/display/index.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login.vue')
  },
  {
    path: '/display',
    name: 'Display',
    component: () => import('@/views/display/index.vue')
  },
  {
    path: '/build/:id',
    name: 'Build',
    component: () => import('@/views/build/index.vue')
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
// router.beforeEach((to, from, next) => {
//   // 获取userName
//   const userName = sessionStorage.getItem('userName');
//   if (to.name !== 'Login' && !userName) {
//     next('/login');
//   }
//   next();
// });
export default router;
