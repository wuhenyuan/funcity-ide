/*
 * @Author: your name
 * @Date: 2021-04-22 17:30:10
 * @LastEditTime: 2022-08-03 15:38:05
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\store\index.js
 */
import { createStore } from 'vuex';
import active from './modules/active';
import mutual from './modules/mutual';

const defaultState = {
  initLoading: false, // 初始化地图加载
  homeActive: 1
};

// Create a new store instance.
export default createStore({
  state() {
    return defaultState;
  },
  mutations: {
    setInitLoading(res, value) {
      res.initLoading = value;
    },
    setHomeActive(res, value) {
      const state = res;
      state.homeActive = value;
    }
  },
  // 异步操作监听
  actions: {},
  getters: {
    getInitLoading: (state) => state.initLoading,
    getHomeActive: (state) => {
      return state.homeActive;
    }
  },
  modules: {
    active,
    mutual
  }
});
