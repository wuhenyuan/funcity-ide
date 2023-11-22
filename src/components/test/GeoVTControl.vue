<template>
  <main class="wrap">
    <div class="test" ref="container"></div>
    <div class="extend-ui">
      <ul>
        <li>
          <label for="height">建组高度</label>
          <input id="height" type="text" v-model="cacheHeight" />

          <label for="textureSide">侧边贴图url</label>
          <input id="textureSide" type="text" v-model="textureRight" />

          <label for="textureTop">顶面贴图url</label>
          <input id="textureTop" type="text" v-model="textureTop" />
          <button @click="handleSave">保存</button>
        </li>
        <li v-for="(item, index) in renderList" :key="index">
          <p>{{ item.height }}</p>
          <p>{{ item.textureRight }}</p>
          <p>{{ item.textureTop }}</p>
        </li>
      </ul>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue';
import LayerManager from '@/funcity/core/LayerManager/index';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';

const { gui } = useGUI();

const cacheHeight = ref(0);
const textureRight = ref('');
const textureTop = ref('');

const renderList = ref([]);
const container = ref();
let geojsonData;
const handleSave = () => {
  renderList.value.push({
    height: Number(cacheHeight.value),
    textureRight: textureRight.value,
    textureTop: textureTop.value
  });
  geojsonData.setTextureByHeight(Number(cacheHeight.value), textureRight.value, textureTop.value);
};
onMounted(() => {
  const map = useMap(container.value);
  if (map.isLoaded) {
    const layerManager = new LayerManager(map);
    window.layerManager = layerManager;
    const { loader: layerLoader } = layerManager;
    if (!layerLoader) return;
    layerLoader.loadGeoJson(
      `${window.location.origin}/data/beijing_floor.geojson`,
      'polygon',
      'beijing'
    );

    const layerData = layerManager.findById('beijing');

    // eslint-disable-next-line prefer-destructuring
    geojsonData = layerData.content[0];
    console.log('geojsonData', geojsonData);
    const f1 = gui.value.addFolder('基础设置');
    f1.open();
    f1.add({ layerType: 'fill' }, 'layerType', {
      区域面: 'fill',
      建筑效果: 'lit',
      水体效果: 'water'
    }).onChange((val) => {
      geojsonData.setRenderPlugin('polygon', val);
      console.log('>>>', geojsonData.style);
    });
    f1.addColor({ color: 'rgb(233,233,233)' }, 'color').onChange((val) => {
      geojsonData.setFillColor(val);
    });

    f1.add({ isBloom: false }, 'isBloom').onChange((val) => {
      geojsonData.setBloom(val);
      console.log('val', val);
    });

    f1.add({ addOutline: false }, 'addOutline').onChange((val) => {
      // eslint-disable-next-line no-unused-expressions
      val ? geojsonData.addOutline(val) : geojsonData.removeOutline();
      console.log('val', val);
    });

    f1.add({ outlineWidth: 3 }, 'outlineWidth', 1, 10, 1).onChange((val) => {
      geojsonData.setOutlineWidth(val);
    });

    f1.addColor({ outlineColor: '#fffb0d' }, 'outlineColor').onChange((val) => {
      geojsonData.setOutlineColor(val);
    });

    f1.add({ altitudeProperty: null }, 'altitudeProperty', [null, 'Floor']).onChange((val) => {
      geojsonData.setDataConfig('altitudeProperty', val);
      console.log(geojsonData.style);
    });

    f1.add({ altitudeScale: 1 }, 'altitudeScale', 1, 10, 1).onChange((val) => {
      geojsonData.setDataConfig('altitudeScale', val);
    });

    map.animateTo(
      {
        center: [116.39106692, 39.90892705],
        zoom: 16.36752140064314,
        pitch: 63.05000000000003,
        bearing: -46.628049506194316
      },
      { duration: 1000 }
    );
    window.map = map;
  }
});

onUnmounted(() => {
  try {
    gui.value.remove();
  } catch (error) {
    console.log('error', error);
  }
});
</script>

<style lang="scss" scoped>
.wrap {
  width: 100%;
  height: 100%;
}
.test {
  position: relative;
  width: 100%;
  height: 100%;
}
.extend-ui {
  width: 500px;
  height: 220px;
  position: absolute;
  bottom: 0;
  right: 0;
  ul {
    width: 100%;
    height: 100%;
    font-size: 13px;
    li {
      display: flex;
      justify-content: space-between;
      background: #fff;
      label: {
        margin-right: 10px;
      }
      input {
        width: 50px;
        background: #fff;
        margin-right: 30px;
        border: 0;
      }
      p {
        background-color: #fff;
        color: #000;
      }
    }
  }
}
</style>
