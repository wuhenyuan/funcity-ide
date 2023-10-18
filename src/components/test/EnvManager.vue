<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import EnvManager from '@/funcity/class/EnvManager';
import LayerManager from '@/funcity/class/LayerManager';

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

    const { dirctionLight } = envManager;
    const f1 = gui.value.addFolder('有向光');
    ['x', 'y', 'z'].forEach((dir) => {
      f1.add(dirctionLight.direction, dir, -1, 1).onChange((val) => {
        dirctionLight.direction[dir] = val;
      });
    });
    f1.addColor({ 颜色: [...dirctionLight.color] }, '颜色').onFinishChange((val) => {
      envManager.updateColor(val);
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
    // TODO HDR 需要上传文件 gui实现不了 后续对接
    // f3.add({ HDR: envManager.shadow.opacity }, 'HDR').onFinishChange((val) => {
    //   console.log('val', val);
    // });
    if (envManager.ambient) {
      f3.add({ 色相: envManager.ambient.hsv[0] }, '色相', -1, 1).onFinishChange((val) => {
        envManager.updateHSV(0, val);
      });
      f3.add({ 饱和度: envManager.ambient.hsv[1] }, '饱和度', -1, 1).onFinishChange((val) => {
        envManager.updateHSV(1, val);
      });
      f3.add({ 明度: envManager.ambient.hsv[2] }, '明度', -1, 1).onFinishChange((val) => {
        envManager.updateHSV(2, val);
      });
      f3.add({ 曝光: envManager.ambient.exposure }, '曝光', 0, 5).onFinishChange((val) => {
        envManager.ambient.exposure = val;
      });
      f3.add({ 方向: envManager.ambient.orientation }, '方向', 0, 360).onChange((val) => {
        envManager.ambient.orientation = val;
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
