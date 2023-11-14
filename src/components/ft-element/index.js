/*
 * @Author: Su
 * @Date: 2023-11-13 15:36:42
 * @LastEditTime: 2023-11-13 17:27:19
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\index.js
 */
// import { App } from 'vue';
import frInput from './input.vue';
import ftSlicerInput from './slider-input.vue';

const components = [
  { title: 'frInput', componentName: frInput },
  { title: 'ftSlicerInput', componentName: ftSlicerInput }
];

export default {
  install(app) {
    components.forEach((item) => {
      // 通过循环遍历数据批量注册组件
      app.component(item.title, item.componentName);
    });
  }
};
