import { createApp } from 'vue';
import Loading from './loading.vue';

const $app = createApp(Loading);
const $Loading = $app.mount(document.createElement('div'));

setTimeout(() => {
  document.body.appendChild($Loading.$el);
}, 0);

export default {
  install(app) {
    // eslint-disable-next-line no-param-reassign
    app.config.globalProperties.$Loading = {
      showLoading: (params) => {
        Object.keys(params).forEach((key) => {
          $Loading.$data[key] = params[key];
        });
        $Loading.$data.visable = true;
        // if (params.progress === 100) {
        //   $Loading.$data.visable = false;
        // }
      },
      hideLoading: () => {
        $Loading.$data.visable = false;
      }
    };
  }
};
