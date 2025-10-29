/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @LastEditTime: 2025-07-07 15:31:31
 */
import { createRouter, createWebHistory } from 'vue-router';
import { whiteList } from '@/option/config';
import { setSession } from '@/utils/auth';

const { VITE_APP_WEBSITE_HOME, VITE_APP_PUBLIC_PATH, VITE_NODE_ENV } = getAllEnv();

const routes = [
  {
    path: '/',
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
    component: () => import('@/views/testPage.vue')
  },
  {
    path: '/ctest',
    name: 'ctest',
    component: () => import('@/views/cytest/Test.vue')
  },
  {
    path: '/v3Debug',
    name: 'v3Debug',
    component: () => import('@/views/v3Debug.vue')
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0 }),
  // base: VITE_APP_PUBLIC_PATH,
  routes
});
router.onError((error, to) => {
  const token = localStorage.getItem('bi_token');
  console.error('[路由错误]', error, '目标:', to?.fullPath);
  if ((to.name === 'cityBuild' || to.name === 'cityView') && token) {
    router.replace({ name: 'Display' });
  } else {
    router.replace({ name: 'notfound' });
  }
});
// eslint-disable-next-line sonarjs/cognitive-complexity
router.beforeEach((to, from, next) => {
  const userName = localStorage.getItem('userInfo');
  const token = localStorage.getItem('bi_token');
  // 兼容用户习惯 当前跳转为/login 直接跳转到登录页
  if (to.path === '/login' && to.name === 'Login') {
    next('/');
    return;
  }
  if (to.name === 'test' && VITE_NODE_ENV !== 'development') {
    next('/404');
  }
  // 当前to.name 包含whiteList时，不校验
  const isWhitelisted = whiteList?.includes(to.name);
  // 是否未知页面
  const isUnknownPage = routes.every((route) => route.name !== to.name);
  // 绕过白名单
  if (isWhitelisted || (to.path === '/' && to.name === 'Login')) {
    next();
  } else if ((to.name?.includes('Login') || to.path === '/') && userName && token) {
    // 已有登录信息，直接进入首页
    next('/display');
  } else if (isUnknownPage) {
    // 未知页面，跳转到登录
    localStorage.clear();
    next('/');
    // eslint-disable-next-line sonarjs/no-collapsible-if
  } else if (to.path === '/' && !userName && !token) {
    setSession('routePath', `${VITE_APP_PUBLIC_PATH}`);
    if (VITE_APP_WEBSITE_HOME) {
      window.open(`${VITE_APP_WEBSITE_HOME}`, '_self');
      return;
    }
  }
  next();
});
export default router;
