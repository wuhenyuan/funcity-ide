/*
 * @Author: Su
 * @Date: 2023-11-13 15:36:42
 * @LastEditTime: 2024-03-06 21:10:48
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\index.js
 */
import { upperFirst, camelCase } from 'lodash';
import { createApp } from 'vue';
import loading from './loading.vue';

// const components = import.meta.glob('./*.vue');
const components = { loading };
const $app = createApp(loading);
const $Loading = $app.mount(document.createElement('div'));

setTimeout(() => {
  // 监听页面加载完成
  window.addEventListener('load', () => {
    document.body.appendChild($Loading.$el);
  });
}, 0);

// 循环注册组件
export default {
  install(app) {
    Object.keys(components).forEach((key) => {
      // loading单独处理 注册到window
      if (key.includes('loading')) {
        window.loading = {
          showLoading: (params) => {
            if (!document.getElementById('funCity-loading-mask'))
              document.body.appendChild($Loading.$el);
            Object.keys(params).forEach((item) => {
              $Loading.$data[item] = params[item];
            });
            $Loading.$data.visable = true;
          },
          hideLoading: () => {
            setTimeout(() => {
              $Loading.$data.visable = false;
            }, 500);
          }
        };
      } else {
        const name = key;
        app.component(`ft${upperFirst(camelCase(name))}`, components[key]);
      }
    });
  }
};
