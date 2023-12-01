<template>
  <main class="wrap">
    <div class="test" ref="container"></div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import GeoPolygonLayer from '../../funcity/core/LayerHandler/GeoPolygonLayer';

const testdata = {
  rightSideOptions: {
    altitude: 0,
    maxZoom: 22,
    minZoom: 0,
    markerFillOpacity: 1,
    style: {
      outline: {
        enable: false,
        renderType: '普通线',
        config: {
          bloom: false,
          linePatternFile: '',
          lineColor: '#f00',
          lineOpacity: 1,
          lineWidth: 14,
          linePatternAnimSpeed: 0
        }
      },
      ssr: {
        enable: false,
        config: {
          metallicFactor: 0.2,
          roughnessFactor: 0.2,
          metallicRoughnessTexture: '',
          normalTexture: '',
          normalMapFactor: 1
        }
      },
      fillEffect: {
        enable: true,
        config: {
          polygonFill: '#f60',
          verticalLight: false,
          opacity: 1,
          polygonPatternFile: ''
        }
      },
      window: {
        enable: false,
        config: {
          baseColorTexture: '',
          emitColorFactor: 1,
          metallicFactor: 0.2,
          roughnessFactor: 0.4,
          uvOffset: [0, 0],
          bloom: false,
          hsv: [0, 0, 0],
          baseColorFactor: [1, 1, 1, 1],
          uvScale: [1, 1],
          emissiveFactor: [1, 1, 1],
          emitMultiplicative: 0
        }
      },
      aoEffect: {
        enable: false,
        config: {
          clearCoatThickness: 5,
          clearCoatIor: 1.4,
          occlusionTexture: '',
          clearCoatRoughnessFactor: 0.04,
          clearCoatFactor: 0
        }
      }
    },
    renderType: '区域面',
    heightKey: ['无'],
    heightVal: 0
  },
  enable: true,
  dataType: 'polygon',
  name: 'mian.geojson',
  id: 612,
  type: 'geojson',
  url: 'version-test/a3449976-c848-4e9f-84e5-a1b2f34e8a02.geojson'
};
const { gui } = useGUI();

const container = ref();
onMounted(() => {
  const map = useMap(container.value);
  if (map.isLoaded()) {
    const geopolygonManager = new GeoPolygonLayer(map);
    window.geopolygonManager = geopolygonManager;
    geopolygonManager.initLayerByConfig(testdata).then((layer) => {
      layer.addTo(map.getLayer('group'));
      layer.on('dataload', (e) => {
        map.fitExtent(e.extent);
      });
    });
    const f1 = gui.value.addFolder('基础设置');
    f1.open();
    // f1.add({ layerType: 'fill' }, 'layerType', {
    //   区域面: 'fill',
    //   建筑效果: 'lit',
    //   水体效果: 'water'
    // }).onChange((val) => {
    //   geopolygonManager.controler.setRenderPlugin('polygon', val);
    //   console.log('>>>', geopolygonManager.controler.style);
    // });
    // f1.addColor({ color: 'rgb(233,233,233)' }, 'color').onChange((val) => {
    //   geopolygonManager.controler.setFillColor(val);
    // });

    // f1.add({ isBloom: false }, 'isBloom').onChange((val) => {
    //   geopolygonManager.controler.setBloom(val);
    //   console.log('controler', geopolygonManager.controler);
    // });

    // f1.add({ addOutline: false }, 'addOutline').onChange((val) => {
    //   // eslint-disable-next-line no-unused-expressions
    //   val
    //     ? geopolygonManager.controler.addOutline(val)
    //     : geopolygonManager.controler.removeOutline();
    //   console.log('val', val);
    // });

    // f1.add({ outlineWidth: 3 }, 'outlineWidth', 1, 10, 1).onChange((val) => {
    //   geopolygonManager.controler.setOutlineWidth(val);
    // });

    // f1.addColor({ outlineColor: '#fffb0d' }, 'outlineColor').onChange((val) => {
    //   geopolygonManager.controler.setOutlineColor(val);
    // });

    // f1.add({ altitudeProperty: null }, 'altitudeProperty', [null, 'Floor']).onChange((val) => {
    //   geopolygonManager.controler.setDataConfig('altitudeProperty', val);
    //   console.log(geopolygonManager.controler.style);
    // });

    // f1.add({ altitudeScale: 1 }, 'altitudeScale', 1, 10, 1).onChange((val) => {
    //   geopolygonManager.controler.setDataConfig('altitudeScale', val);
    // });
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
</style>
