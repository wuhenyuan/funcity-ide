/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: su
 * @LastEditTime: 2023-12-05 16:32:01
 */
import { createRouter, createWebHistory } from 'vue-router';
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
    path: '/cityBuild/:id',
    name: 'cityBuild',
    component: () => import('@/views/build/index.vue')
  },
  {
    path: '/test',
    name: 'Test',
    component: () => import('@/views/Test.vue'),
    children: testRoute
  },
  {
    path: '/init',
    name: 'init',
    component: () => import('@/components/test/initMap.vue')
  },
  {
    path: '/404',
    name: 'notfound',
    component: () => import(/* webpackChunkName: "fail-1" */ '@/views/404.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});
router.beforeEach((to, from, next) => {
  const isBI = localStorage.getItem('cityBuildId');
  const userName = localStorage.getItem('userInfo');
  if (isBI) {
    next({ path: `/cityBuild/${isBI}` });
  } else {
    // 获取userName
    if (to.name !== 'Login' && !userName) {
      next('/login');
    }
    next();
  }

  // next();
});
export default router;
