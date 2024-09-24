/*
 * @Author: your name
 * @Date: 2021-04-22 16:14:10
 * @LastEditTime: 2024-01-04 15:22:03
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \funcity-ide\src\main.js
 */
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
// import { post, get } from '@/utils/http';
import components from '@/components/ft-element';
// 系统公告
// import { systemNotice } from '@/utils/websocket';
import router from './router/index';
import store from './store/index';
import App from './App.vue';

import 'element-plus/theme-chalk/index.css';
// 引入公共文件
import './assets/scss/style.scss';

// systemNotice(true);

const app = createApp(App);
// app.config.globalProperties.$axiosGet = get;
// app.config.globalProperties.$axiosPost = post;

app.use(components).use(router).use(store).use(ElementPlus, { locale: zhCn }).mount('#app');
