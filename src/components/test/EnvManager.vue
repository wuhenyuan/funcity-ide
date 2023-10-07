<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import EnvManager from '@/class/EnvManager';
import LayerManager from '@/class/LayerManager';

const { gui } = useGUI();
const container = ref();

// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  if (container.value) {
    const map = useMap(container.value);
    const layerManager = new LayerManager(map);
    const { maptalks } = window;
    const gltfLayer = new maptalks.GLTFLayer('gltfLayer');
    layerManager.unshift(gltfLayer);
    const gltfMarker = new maptalks.GLTFMarker([113.33565432, 23.14565], {
      symbol: {
        url: `${window.location.origin}/model/building.glb`,
        modelHeight: 20 // model height,Unit is meters
      }
    });
    gltfLayer.addGeometry(gltfMarker);
    const envManager = new EnvManager(map);
    const { dirctionLight } = envManager;
    const dirLightFolder = gui.value.addFolder('有向光');
    ['x', 'y', 'z'].forEach((dir) => {
      dirLightFolder.add(dirctionLight.direction, dir, -1, 1).onChange((val) => {
        dirctionLight.direction[dir] = val;
      });
    });

    dirLightFolder.addColor({ 颜色: [...dirctionLight.color] }, '颜色').onFinishChange((val) => {
      val.forEach((item, index) => {
        if (dirctionLight.color[index] !== undefined) {
          dirctionLight.color[index] = item;
        }
      });
      console.log('dirctionLight', dirctionLight);
    });
  }
});
</script>

<style lang="scss" scoped>
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
