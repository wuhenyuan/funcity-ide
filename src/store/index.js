/*
 * @Author: your name
 * @Date: 2021-04-22 17:30:10
 * @LastEditTime: 2022-05-26 10:41:56
 * @LastEditors: su
 * @Description: In User Settings Edit
 * @FilePath: \vue3_vite_template\src\store\index.js
 */
import { createStore } from 'vuex';
import active from './modules/active';

const defaultState = {
  count: 0
};

// Create a new store instance.
export default createStore({
  state() {
    return defaultState;
  },
  mutations: {},
  actions: {
    increment(context) {
      context.commit('increment');
    }
  },
  getters: {
    double(state) {
      return 2 * state.count;
    }
  },
  modules: {
    active
  }
});
