/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2022-05-16 15:46:59
 * @LastEditors: xjh
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\src\main.js
 */
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import router from './router/index';
import store from './store/index';
import App from './App.vue';

import 'element-plus/theme-chalk/index.css';
// 引入公共文件
import './assets/scss/style.scss';

createApp(App).use(router).use(store).use(ElementPlus).mount('#app');
