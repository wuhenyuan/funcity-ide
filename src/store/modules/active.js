/*
 * @Author: wzbin
 * @Date: 2021-11-09
 * @LastEditTime: 2023-10-27 10:29:12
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
    displayList: [],
    // 当前访问场景数据
    activeOption: {
      id: 1,
      name: '',
      size: '',
      createdBy: 'su',
      status: 0, // 0 未发布 1 已发布
      createdTime: '',
      updatedTime: '',
      lastTime: '',
      useTime: '',
      detail: ''
    }
  },
  mutations: {
    ...handleStateChange
  }
};
