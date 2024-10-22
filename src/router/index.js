/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: aoyaZY 3284002331@qq.com
 * @LastEditTime: 2024-03-14 16:02:11
 */
import { createRouter, createWebHistory } from 'vue-router';
import { whiteList } from '@/option/config';

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('@/views/login/login.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/login.vue')
  },
  {
    path: '/cytest',
    name: 'cytest',
    component: () => import('@/views/cytest/index.vue')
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
    path: '/cityView/:id',
    name: 'cityView',
    component: () => import('@/views/view/index.vue')
  },
  {
    path: '/shareScreen/:id',
    name: 'shareScreen',
    component: () => import(/* webpackChunkName: "shareScreen" */ '@/views/view/shareScreen.vue')
  },
  {
    path: '/linkLoseEfficacy',
    name: 'linkLoseEfficacy',
    component: () =>
      import(/* webpackChunkName: "linkLoseEfficacy" */ '@/views/login/linkLoseEfficacy.vue')
  },
  {
    path: '/404',
    name: 'notfound',
    component: () => import(/* webpackChunkName: "404" */ '@/views/login/404.vue')
  },
  {
    path: '/expired',
    name: 'expired',
    component: () => import(/* webpackChunkName: "expired" */ '@/views/login/expired.vue')
  },
  {
    path: '/test',
    name: 'test',
    component: import('@/views/testPage.vue')
  }
];

const router = createRouter({
  history: createWebHistory(process.env.VITE_APP_PUBLIC_PATH),
  scrollBehavior: () => ({ top: 0 }),
  base: process.env.VITE_APP_PUBLIC_PATH,
  routes
});
// eslint-disable-next-line sonarjs/cognitive-complexity
router.beforeEach((to, from, next) => {
  const userName = localStorage.getItem('userInfo');
  // const token = localStorage.getItem('bi_token');
  // if (userName && token) {
  //   next('/display');
  // }
  // 绕过校验路由
  if (to.name === 'Login') {
    localStorage.clear();
  } else if (to.name === 'test' && process.env.NODE_ENV !== 'development') {
    next('/404');
  }
  // 当前to.name 包含whiteList时，不校验
  if (whiteList.includes(to.name)) {
    next();
  } else if ((to.name !== 'Login' && !userName) || !to.name) {
    // 未知页面 返回登录并清空缓存
    localStorage.clear();
    next('/login');
  } else if (to.name === 'Login' && userName) {
    next('/display');
  }
  next();
});
export default router;
