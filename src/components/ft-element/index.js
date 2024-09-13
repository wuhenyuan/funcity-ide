/*
 * @Author: Su
 * @Date: 2023-11-13 15:36:42
 * @LastEditTime: 2024-03-06 21:10:48
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\index.js
 */
import { upperFirst, camelCase } from 'lodash';
import { defineAsyncComponent, createApp } from 'vue';
import Loading from './loading.vue';

const components = import.meta.glob('./*.vue');
const $app = createApp(Loading);
const $Loading = $app.mount(document.createElement('div'));

setTimeout(() => {
  document.body.appendChild($Loading.$el);
}, 0);

export default {
  install(app) {
    Object.keys(components).forEach((key) => {
      // 判断当前key中是否包含loading.vue 包含则特殊处理
      if (key.includes('loading.vue')) {
        // eslint-disable-next-line no-param-reassign
        window.loading = {
          showLoading: (params) => {
            Object.keys(params).forEach((item) => {
              $Loading.$data[item] = params[item];
            });
            $Loading.$data.visable = true;
          },
          hideLoading: () => {
            setTimeout(() => {
              if ($Loading.$data.progress < 100 && $Loading.$data.visable) {
                window.loading.showLoading({ progress: 100 });
              }
              setTimeout(() => {
                $Loading.$data.visable = false;
              }, 1000);
            }, 500);
          }
        };
      } else {
        const name = key.match(/\/([^/]*)\.\w+$/)[1];
        app.component(
          `ft${upperFirst(camelCase(name))}`,
          defineAsyncComponent({ loader: components[key] })
        );
      }
    });
  }
};
