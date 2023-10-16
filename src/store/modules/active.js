/*
 * @Author: wzbin
 * @Date: 2021-11-09
 * @LastEditTime: 2023-10-16 10:39:49
 * @LastEditors: su
 * @Description: Please set Description
 * @FilePath: \funcity-ide\src\store\modules\active.js
 */
const handleStateChange = {
  updateActiveField(state, { fields, values }) {
    fields.forEach((field, i) => {
      // eslint-disable-next-line no-param-reassign
      state[field] = Array.isArray(values) ? values[i] : null;
    });
  }
};

export default {
  state: {
    userInfo: {},
    layerInfo: {},
    displayList: []
  },
  mutations: {
    ...handleStateChange
  }
};
