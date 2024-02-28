/*
 * @Author: Su
 * @Date: 2023-11-13 15:36:42
 * @LastEditTime: 2024-02-27 16:40:39
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\index.js
 */
import ftInput from './input.vue';
import ftSliderInput from './slider-input.vue';
import ftCollapseItem from './collapse.vue';
import ftSeriesTabs from './series-tabs.vue';
import ftSelect from './select.vue';
import ftUpload from './upload.vue';
import ftFillList from './fillList.vue';
import ftColorPicker from './single-color-picker.vue';
import ftDialog from './dialog.vue';

const components = [
  { title: 'ftInput', componentName: ftInput },
  { title: 'ftSliderInput', componentName: ftSliderInput },
  { title: 'ftCollapseItem', componentName: ftCollapseItem },
  { title: 'ftSeriesTabs', componentName: ftSeriesTabs },
  { title: 'ftSelect', componentName: ftSelect },
  { title: 'ftUpload', componentName: ftUpload },
  { title: 'ftFillList', componentName: ftFillList },
  { title: 'ftColorPicker', componentName: ftColorPicker },
  { title: 'ftDialog', componentName: ftDialog }
];

export default {
  install(app) {
    components.forEach((item) => {
      // 通过循环遍历数据批量注册组件
      app.component(item.title, item.componentName);
    });
  }
};
