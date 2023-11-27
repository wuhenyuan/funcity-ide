<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import EnvThree from '@/funcity/core/EnvThree';

const { gui } = useGUI();
const container = ref();

// eslint-disable-next-line sonarjs/cognitive-complexity
onMounted(() => {
  if (container.value) {
    const { maptalks, THREE } = window;

    const map = useMap(container.value);
    window.map = map;
    // const gltfMarker = new maptalks.GLTFMarker([113.33565432, 23.14565], {
    //   symbol: {
    //     url: `${window.location.origin}/model/building.glb`,
    //     shadow: true,
    //     modelHeight: 20 // model height,Unit is meters
    //   }
    // });

    const group = map.getLayer('group');
    group.getLayer('three').remove();

    const threeLayer = new maptalks.ThreeLayer('three1', {
      forceRenderOnZooming: true,
      forceRenderOnRotating: true,
      forceRenderOnMoving: true
    });
    threeLayer.prepareToDraw = () => {
      const scene = threeLayer.getScene();

      const center = map.getCenter();
      const pos = threeLayer.coordinateToVector3(center, 0);
      const axes = new THREE.AxesHelper(100);
      axes.position.set(pos.x, pos.y, pos.z);
      scene.add(axes);

      const geometry = new THREE.BoxGeometry(10, 10, 10);
      const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(pos.x, pos.y, pos.z);
      scene.add(cube);
    };
    threeLayer.addTo(group);

    const envThreeControl = new EnvThree(threeLayer);
    console.log('envThreeControl', envThreeControl);
    const f1 = gui.value.addFolder('有向光');
    f1.open();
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
