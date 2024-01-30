export default {
  state: {
    iconStatus: false,
    file: ''
  },
  mutations: {
    updateIconStatus(state, val) {
      state.iconStatus = val;
    },
    updateFile(state, val) {
      console.log(state, 'state');
      state.file = val;
    }
  }
};
