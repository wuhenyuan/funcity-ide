/*
 * @Author: wzbin
 * @Date: 2021-11-09
 * @LastEditTime: 2021-12-15 16:15:10
 * @LastEditors: su
 * @Description: Please set Description
 * @FilePath: \vite_mars3d_template\src\store\modules\active.js
 */
const handleStateChange = {
  updateActiveField(state, { fields, values }) {
    fields.forEach((field, i) => {
      state[field] = values[i];
    });
  }
};

export default {
  state: {
    menu: '1', // 1:综合态势  2:生态文明  3:城市发展  4:虚拟城市
    menuInfo: {},
    legend: [], // [{...,children:[...]}]
    step: {}
  },
  mutations: {
    ...handleStateChange
  }
};
