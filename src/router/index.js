/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-07-07 15:31:31
 */
import { createRouter, createWebHistory } from 'vue-router';
import { whiteList } from '@/option/config';
import { setActive } from '@/utils/auth';

const { VITE_APP_WEBSITE_HOME, VITE_APP_PUBLIC_PATH } = process.env;

const routes = [
  {
    path: '/',
    name: 'LoginPath',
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
    component: () => import(/* webpackChunkName: "404" */ '@/views/userAgree/index.vue')
  },
  {
    path: '/agree',
    name: 'agree',
    component: () => import(/* webpackChunkName: "404" */ '@/views/userAgree/index.vue')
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
  },
  {
    path: '/ctest',
    name: 'ctest',
    component: import('@/views/cytest/Test.vue')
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
  const token = localStorage.getItem('bi_token');

  if (to.name === 'test' && process.env.NODE_ENV !== 'development') {
    next('/404');
  }
  // 当前to.name 包含whiteList时，不校验
  const isWhitelisted = whiteList?.includes(to.name);
  const isUnknownPage = !to.name && !to.path;

  if (isWhitelisted || (to.path === '/' && to.name === 'Login')) {
    next();
  } else if ((to.name?.includes('Login') || to.path === '/') && userName && token) {
    next('/display');
  } else if (isUnknownPage) {
    localStorage.clear();
    next('/login');
    // eslint-disable-next-line sonarjs/no-collapsible-if
  } else if (to.path === '/' && !userName && !token) {
    setActive('routePath', `${VITE_APP_PUBLIC_PATH}`);
    if (VITE_APP_WEBSITE_HOME) {
      window.open(`${VITE_APP_WEBSITE_HOME}`, '_self');
      return;
    }
  } else if (!to.name) {
    next('/login');
  }
  next();
});
export default router;
