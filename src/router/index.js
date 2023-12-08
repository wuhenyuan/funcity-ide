/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: sudongpeng denny@frontop.cn
 * @LastEditTime: 2023-12-07 17:03:40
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
  history: createWebHashHistory(),
  routes
});
router.beforeEach((to, from, next) => {
  console.log('%c [ to ]-57', 'font-size:13px; background:#5509ea; color:#994dff;', to);
  const userName = localStorage.getItem('userInfo');
  // 测试用-非BI环境下
  if (process.env.VITE_APP_PUBLIC_PATH === '/') {
    if ((to.name !== 'Login' && !userName) || !to.name) {
      next('/login');
    }
    next();
  } else {
    const isCityBuild = to.path.indexOf('cityBuild') >= 0;
    const baseurl = process.env.VITE_APP_FUNCITY_BASE_URL;
    const path = isCityBuild ? to.path.split('/cityBuild/')[1] : null;

    // // 从BI进入-未登录-回到登录页
    if (!userName) {
      window.open(`${baseurl}/login`, '_self');
    } else if (to.name !== 'notfound' && !isCityBuild) {
      next('/404');
    } else if (path && !to.name) {
      localStorage.setItem('sceneId', path);
      next({ path: `${process.env.VITE_APP_PUBLIC_PATH}cityBuild/${path}` });
    } else next();
  }
});
// 测试用-非BI环境下
// router.beforeEach((to, form, next) => {
//   const userName = localStorage.getItem('userInfo');
//   const isCityBuild = to.path.indexOf('cityBuild') >= 0;
//   const baseurl = process.env.VITE_APP_FUNCITY_BASE_URL;
//   const path = isCityBuild ? to.path.split('/cityBuild/')[1] : null;

//   // // 从BI进入-未登录-回到登录页
//   if (!userName) {
//     window.open(`${baseurl}/login`, '_self');
//   } else if (to.name !== 'notfound' && !isCityBuild) {
//     next('/404');
//   } else if (path && !to.name) {
//     localStorage.setItem('sceneId', path);
//     next({ path: `/cityBuild/${path}` });
//   } else next();
// });
// 测试用-非BI环境下
router.beforeEach((to, form, next) => {
  const userName = localStorage.getItem('userInfo');
  if (to.name !== 'Login' && !userName) {
    next('/login');
  }
  next();
});
export default router;
