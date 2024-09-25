/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: aoyaZY 3284002331@qq.com
 * @LastEditTime: 2024-03-14 16:02:11
 */
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/test',
    name: 'test',
    component: import('@/views/cytest/index.vue')
  },
  {
    path: '/',
    name: 'Login',
    component: () => import('@/views/login.vue')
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
    component: () => import(/* webpackChunkName: "fail-1" */ '@/views/linkLoseEfficacy.vue')
  },
  {
    path: '/404',
    name: 'notfound',
    component: () => import(/* webpackChunkName: "fail-1" */ '@/views/404.vue')
  }
];

const router = createRouter({
  // history: createWebHashHistory(),
  history: createWebHistory(process.env.VITE_APP_PUBLIC_PATH),
  scrollBehavior: () => ({ top: 0 }),
  base: process.env.VITE_APP_PUBLIC_PATH,
  routes
});
// eslint-disable-next-line sonarjs/cognitive-complexity
router.beforeEach((to, from, next) => {
  const userName = localStorage.getItem('userInfo');

  // 绕过校验路由
  const whiteList = ['login', '404', 'test', 'shareScreen', 'linkLoseEfficacy'];
  // 测试用-非BI环境下
  if (
    process.env.VITE_APP_PUBLIC_PATH === '/' ||
    !process.env.VITE_APP_PUBLIC_PATH === '/funCity/'
  ) {
    // 当前to.name 包含whiteList时，不校验
    if (whiteList.includes(to.name)) {
      next();
    } else if ((to.name !== 'Login' && !userName) || !to.name) {
      next('/login');
    }
    next();
  } else {
    // 区分BI环境以及citylink环境
    const baseurl = process.env.VITE_APP_FUNCITY_BASE_URL;
    // // 从BI进入-未登录-回到登录页
    if (!userName && !window.location.href.includes('login')) {
      window.open(`${baseurl}/login`, '_self');
    }
    next();
  }
});
export default router;
