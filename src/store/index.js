/*
 * @Author: your name
 * @Date: 2021-04-22 17:30:10
 * @LastEditTime: 2021-04-22 18:11:32
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \vite_harp_template\src\store\index.js
 */
import { createStore } from 'vuex';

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
  }
});
