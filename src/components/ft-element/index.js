/*
 * @Author: Su
 * @Date: 2023-11-13 15:36:42
 * @LastEditTime: 2023-11-20 09:39:59
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\index.js
 */
import ftInput from './input.vue';
import ftSliderInput from './slider-input.vue';
import ftCollapseItem from './collapse.vue';
import ftSeriesTabs from './series-tabs.vue';
import ftSelect from './select.vue';
import ftColorPicker from './single-color-picker.vue';

const components = [
  { title: 'ftInput', componentName: ftInput },
  { title: 'ftSliderInput', componentName: ftSliderInput },
  { title: 'ftCollapseItem', componentName: ftCollapseItem },
  { title: 'ftSeriesTabs', componentName: ftSeriesTabs },
  { title: 'ftSelect', componentName: ftSelect },
  { title: 'ftColorPicker', componentName: ftColorPicker }
];

export default {
  install(app) {
    components.forEach((item) => {
      // 通过循环遍历数据批量注册组件
      app.component(item.title, item.componentName);
    });
  }
};
