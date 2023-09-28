import { onMounted, onBeforeUnmount, ref } from 'vue';

import { GUI } from 'dat.gui';

export default () => {
  const gui = ref();
  onMounted(() => {
    gui.value = new GUI();
  });
  onBeforeUnmount(() => {
    gui.value.destroy();
  });

  return { gui };
};
