/*
 * @Description:
 * @Autor: xjh
 * @Date: 2021-04-22 16:25:54
 * @LastEditors: su
 * @LastEditTime: 2023-12-20 15:57:50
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
// eslint-disable-next-line sonarjs/cognitive-complexity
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
    const isCityBuild = /cityBuild/.test(to.path);
    const isCityView = /cityView/.test(to.path);

    console.log(
      '%c [  ]-75',
      'font-size:13px; background:#0ac613; color:#4eff57;',
      !isCityBuild || !isCityView
    );
    const baseurl = process.env.VITE_APP_FUNCITY_BASE_URL;
    // 获取大屏id
    const path = isCityBuild ? to.path.split('/cityBuild/')[1] : null;

    // // 从BI进入-未登录-回到登录页
    if (!userName) {
      window.open(`${baseurl}/login`, '_self');
    } else if (path && !to.name) {
      localStorage.setItem('sceneId', path);
      const name = isCityBuild ? 'cityBuild' : 'cityView';
      next({ path: `${process.env.VITE_APP_PUBLIC_PATH}${name}/${path}` });
    } else if (to.name === 'cityBuild' || to.name === 'cityView') {
      next({ path: `${process.env.VITE_APP_PUBLIC_PATH}${to.name}/${path}` });
    } else if (to.name !== 'notfound' && (!isCityBuild || !isCityView)) {
      next('/404');
    } else next();
  }
});
export default router;
