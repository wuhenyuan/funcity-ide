/*
 * @Author: Su
 * @Date: 2023-11-13 15:36:42
 * @LastEditTime: 2024-03-06 21:10:48
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\ft-element\index.js
 */
import { upperFirst, camelCase } from 'lodash';
import { defineAsyncComponent } from 'vue';

const components = import.meta.glob('./*.vue');

export default {
  install(app) {
    Object.keys(components).forEach((key) => {
      const name = key.match(/\/([^/]*)\.\w+$/)[1];
      app.component(
        `ft${upperFirst(camelCase(name))}`,
        defineAsyncComponent({ loader: components[key] })
      );
    });
  }
};
