<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import EnvManager from '@/funcity/core/EnvManager';
import LayerManager from '@/funcity/core/LayerManager';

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
        shadow: true,
        modelHeight: 20 // model height,Unit is meters
      }
    });
    const cube = new maptalks.GLTFMarker(
      new maptalks.Coordinate([map.getCenter().x, map.getCenter().y, 150]),
      {
        symbol: {
          url: 'cube',
          shadow: true,
          scaleX: 1,
          scaleY: 1,
          scaleZ: 1
        }
      }
    );
    gltfLayer.addGeometry(gltfMarker);
    gltfLayer.addGeometry(cube);

    const envManager = new EnvManager(map);
    window.envManager = envManager;
    const { dirctionLight } = envManager;
    const f1 = gui.value.addFolder('有向光');

    Object.keys(dirctionLight).forEach((key) => {
      if (key !== 'color') {
        f1.add(dirctionLight, key, -1, 1);
      } else {
        f1.addColor(dirctionLight, key);
      }
    });

    const f2 = gui.value.addFolder('阴影');
    f2.add({ 开关: envManager.shadow.enable }, '开关').onFinishChange((val) => {
      envManager.shadow.enable = val;
    });
    f2.addColor({ 颜色: envManager.shadow.color }, '颜色').onFinishChange((val) => {
      envManager.shadow.color = val;
    });
    f2.add({ 透明度: envManager.shadow.opacity }, '透明度', 0, 1).onFinishChange((val) => {
      envManager.shadow.opacity = val;
    });
    f2.add({ 模糊偏移: envManager.shadow.blurOffset }, '模糊偏移', [1, 2, 3]).onFinishChange(
      (val) => {
        envManager.shadow.blurOffset = val;
      }
    );
    f2.add({ 质量: envManager.shadow.quality }, '质量', {
      高: 'high',
      中: 'medium',
      低: 'low'
    }).onFinishChange((val) => {
      console.log('val', val);
      envManager.shadow.quality = val;
    });

    const f3 = gui.value.addFolder('环境光');
    if (envManager.ambient) {
      Object.keys(envManager.ambient).forEach((key) => {
        if (['hue', 'saturability', 'brightness'].includes(key)) {
          f3.add(envManager.ambient, key, -1, 1, 0.1);
        }
        if (key === 'quality') {
          f3.add(envManager.ambient, key, 0, 2048, 256).onFinishChange((val) => {
            envManager.ambient.quality = Number(val);
          });
        }
        if (key === 'orientation') {
          f3.add(envManager.ambient, key, 0, 360);
        }
        if (key === 'exposure') {
          f3.add(envManager.ambient, key, 0, 5);
        }
      });
    }

    const f4 = gui.value.addFolder('天空盒');
    f4.add({ 开关: envManager.skybox.enable }, '开关').onChange((val) => {
      envManager.skybox.enable = val;
    });
    f4.add({ 实景模式: envManager.skybox.mode }, '实景模式', {
      实景: 0,
      氛围: 1
    }).onChange((val) => {
      envManager.skybox.mode = Number(val);
    });
    f4.add({ 模糊背景: envManager.skybox.level }, '模糊背景', [0, 1, 2, 3]).onChange((val) => {
      envManager.skybox.level = val;
    });
    f4.add({ 明度: envManager.skybox.brightness }, '明度', -1, 1).onChange((val) => {
      envManager.skybox.brightness = val;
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
