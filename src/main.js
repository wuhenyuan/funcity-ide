/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2023-11-13 16:36:24
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\main.js
 */
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
// import { post, get } from '@/utils/http';
import commonComponents from '@/components/common';
import components from '@/components/ft-element';
import router from './router/index';
import store from './store/index';
import App from './App.vue';

import 'element-plus/theme-chalk/index.css';
// 引入公共文件
import './assets/scss/style.scss';

// const app = createApp(App);
// app.config.globalProperties.$axiosGet = get;
// app.config.globalProperties.$axiosPost = post;

createApp(App)
  .use(commonComponents)
  .use(components)
  .use(router)
  .use(store)
  .use(ElementPlus)
  .mount('#app');
