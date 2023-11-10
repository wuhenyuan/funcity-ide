<template>
  <div id="ViewControl" ref="container"></div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import ViewContorl from '../../funcity/core/ViewControl';
import useMap from '../../hooks/useMap';
import useGUI from '../../hooks/useGUI';

const { gui } = useGUI();

const container = ref();

onMounted(() => {
  const map = useMap(container.value);

  const viewContorl = new ViewContorl(map);
  console.log('viewContorl', viewContorl);

  const f1 = gui.value.addFolder('视角控制');

  f1.add(viewContorl, 'isAutoRotate').onChange((val) => {
    viewContorl.autoRotate(val);
  });
});
</script>

<style lang="scss" scoped>
#ViewControl {
  width: 100%;
  height: 100%;
}
</style>
