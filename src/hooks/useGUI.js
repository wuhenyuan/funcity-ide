/*
 * @Description:
 * @Autor: cy
 * @Date: 2023-10-31 11:56:25
 * @LastEditors: cy
 * @LastEditTime: 2023-12-19 21:16:54
 */
import { onBeforeUnmount, ref } from 'vue';

import { GUI } from 'dat.gui';

export default () => {
  const gui = ref();
  gui.value = new GUI();
  onBeforeUnmount(() => {
    gui.value.destroy();
  });

  return { gui };
};
