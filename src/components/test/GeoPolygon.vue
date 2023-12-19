<template>
  <main class="wrap">
    <div class="test" ref="container"></div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import useMap from '@/hooks/useMap';
import useGUI from '@/hooks/useGUI';
import GeoPolygonLayer from '../../funcity/core/vtLayer/GeoPolygonLayer';
import { PolygonGeojsonRightOptions } from '../../funcity/config/default';

const testdata = {
  rightSideOptions: PolygonGeojsonRightOptions,
  enable: true,
  dataType: 'polygon',
  // eslint-disable-next-line sonarjs/no-duplicate-string
  name: 'mian.geojson',
  id: 612,
  type: 'geojson',
  url: 'json/maonan.geojson'
};
const { gui } = useGUI();

const container = ref();
onMounted(() => {
  const map = useMap(container.value);
  if (map.isLoaded()) {
    const viewer = {
      groupLayer: map.groupLayer,
      map,
      threeLayer: map.threeLayer,
      layers: [],
      document: container.value,
      baseUrl: 'http://10.0.3.10/funcity/'
    };
    const geopolygonManager = new GeoPolygonLayer(viewer);
    window.geopolygonManager = geopolygonManager;
    console.log('geopolygonManager', geopolygonManager);
    geopolygonManager.initLayerByConfig(testdata);
    // const { layer } = geopolygonManager.initLayerByConfig(testdata);
    // layer.then((l) => {
    //   l.on('dataload', (e) => {
    //     map.fitExtent(e.extent);
    //   });
    // });

    const f1 = gui.value.addFolder('基础设置');
    f1.open();
    f1.add({ layerType: '区域面' }, 'layerType', {
      区域面: '区域面',
      建筑效果: '建筑效果',
      水体效果: '水体效果'
    }).onChange((val) => {
      geopolygonManager.switchLayerType(612, val);
    });

    f1.addColor({ color: 'rgb(233,233,233)' }, 'color').onChange((val) => {
      geopolygonManager.entities.get(612).setFillColor(val);
      // console.log('geopolygonManager', geopolygonManager.entities.get(612).layer.getStyle());
    });

    f1.add({ opacity: 1 }, 'opacity', 0, 1).onChange((val) => {
      geopolygonManager.setLayerOpacity(612, val);
      // console.log('geopolygonManager', geopolygonManager.entities.get(612)._layer.getStyle());
    });

    f1.add({ heightVal: 1 }, 'heightVal', 0, 10).onChange((val) => {
      geopolygonManager.entities.get(612).setHeight(val);
    });

    f1.add({ altitude: 10 }, 'altitude', 0, 50).onChange((val) => {
      geopolygonManager.entities.get(612).setDefaultHeight(val);
      console.log('geopolygonManager', geopolygonManager.entities.get(612)._layer.getStyle());
    });

    f1.add({ isBloom: false }, 'isBloom').onChange((val) => {
      geopolygonManager.entities.get(612).setBloom('water', val);
    });

    f1.add({ outlineVisible: false }, 'outlineVisible').onChange((val) => {
      geopolygonManager.entities.get(612).setOutlineVisible(val);
    });

    f1.add({ outlineWidth: 3 }, 'outlineWidth', 1, 10, 1).onChange((val) => {
      geopolygonManager.entities.get(612).setOutlineWidth(val);
    });

    f1.addColor({ outlineColor: '#fffb0d' }, 'outlineColor').onChange((val) => {
      geopolygonManager.entities.get(612).setOutlineColor(val);
    });

    f1.add({ ssr: false }, 'ssr').onChange((val) => {
      geopolygonManager.entities.get(612).setSSR('topPolygon', val);
    });
    f1.add({ useLinePattern: false }, 'useLinePattern').onChange((val) => {
      // eslint-disable-next-line no-unused-expressions
      val
        ? geopolygonManager.entities
            .get(612)
            .setOutlinePattern(`${window.location.origin}/images/maps/b_top.png`)
        : geopolygonManager.entities.get(612).setOutlinePattern('');
    });
    f1.add({ lineSpeed: 0 }, 'lineSpeed', 0, 10).onChange((val) => {
      geopolygonManager.entities.get(612).setLineAnimation(val);
    });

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
