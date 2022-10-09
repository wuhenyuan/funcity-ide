/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2022-10-09 11:38:54
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\main.js
 */
import 'amfe-flexible/index';
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import { post, get } from '@/utils/http';
import router from './router/index';
import store from './store/index';
import App from './App.vue';
import ftBorderBox1 from './components/BorderBox/ftBorderBox-1';
import ftBorderBox2 from './components/BorderBox/ftBorderBox-2';
import ftBorderBox3 from './components/BorderBox/ftBorderBox-3';

import 'element-plus/theme-chalk/index.css';
// 引入公共文件
import './assets/scss/style.scss';

const app = createApp(App);
app.config.globalProperties.$axiosGet = get;
app.config.globalProperties.$axiosPost = post;

createApp(App)
  .use(router)
  .use(store)
  .use(ElementPlus)
  .use(ftBorderBox1)
  .use(ftBorderBox2)
  .use(ftBorderBox3)
  .mount('#app');
