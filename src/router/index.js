/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: su
 * @LastEditTime: 2023-12-05 18:01:16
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
  const userName = localStorage.getItem('userInfo');
  // // 从BI进入-未登录-回到登录页
  if (!userName) {
    const { origin } = window.location;
    window.open(`${origin}/login`, '_self');
    // window.open(`http://10.0.9.138:8089/login`, '_self');
  } else if (to.name !== 'notfound' && to.name !== 'cityBuild') {
    next('/404');
  } else {
    next();
  }
  // 测试用-非BI环境下
  // // 获取userName
  // if (to.name !== 'Login' && !userName) {
  //   next('/login');
  // }
  // next();
});
export default router;
