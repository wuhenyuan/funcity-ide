/*
 * @Author: wzbin
 * @Date: 2021-11-09
 * @LastEditTime: 2024-02-21 10:23:32
 * @LastEditors: su
 * @Description: Please set Description
 * @FilePath: \funcity-ide\src\store\modules\active.js
 */
const handleStateChange = {
  updateActiveField(state, { fields, values }) {
    fields.forEach((field, i) => {
      // eslint-disable-next-line no-param-reassign
      state[field] = Array.isArray(values) ? values[i] : values;
    });
  },
  updateHdrImageMap(state, { hdrUrl, imageUrl }) {
    if (!hdrUrl) {
      state.hdrToImageMap.clear();
    } else {
      state.hdrToImageMap.set(hdrUrl, imageUrl);
    }
  },
  updateVideoToImageMap(state, { videoUrl, imageUrl }) {
    if (!videoUrl) {
      state.videoToImageMap.clear();
    } else {
      state.videoToImageMap.set(videoUrl, imageUrl);
    }
  }
};

export default {
  state: {
    userInfo: {},
    layerInfo: {},
    displayList: [],
    menu: null,
    sceneId: null, // 当前场景ID
    hdrToImageMap: new Map(),
    videoToImageMap: new Map(),
    autoSavePic: null, // 自动保存图片
    viewSaving: null, // 视角保存方式（随保存更新true、固定false）
    waterMark: {}, // 水印配置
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
