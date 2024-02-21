export default {
  state: {
    iconStatus: false,
    file: ''
  },
  mutations: {
    updateIconStatus(state, val) {
      // eslint-disable-next-line no-param-reassign
      state.iconStatus = val;
    },
    updateFile(state, val) {
      // eslint-disable-next-line no-param-reassign
      state.file = val;
    }
  }
};
