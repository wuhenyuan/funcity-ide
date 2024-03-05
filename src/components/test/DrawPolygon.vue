<template>
  <div class="test" ref="container"></div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import useMap from '@/hooks/useMap';
import * as maptalks from 'maptalks';
import useGUI from '@/hooks/useGUI';

const { gui } = useGUI();

const defaultStyle = {
  point: {
    markerType: 'ellipse',
    markerFill: '#1bbc9b',
    markerHeight: 21,
    markerWidth: 21
  },
  line: {
    lineColor: '#E2E2E2',
    lineOpacity: 1,
    lineWidth: 2
  },
  polygon: {
    polygonFill: '#577570'
  }
};
const container = ref();
onMounted(() => {
  const map = useMap(container.value);
  if (map.isLoaded) {
    const geoJsonLayer = new maptalks.GeoJSONVectorTileLayer('geojson0', {
      data: `${window.location.origin}/data/mian.geojson`
    });
    geoJsonLayer.setStyle({
      style: {
        filter: true,
        renderPlugin: {
          dataConfig: {
            type: 'fill'
          },
          type: 'fill'
        },
        symbol: defaultStyle.polygon
      }
    });
    geoJsonLayer.addTo(map.getLayer('group'));

    map.animateTo(
      {
        center: [114.38746983, 22.72216629],
        zoom: 16.670813620599482,
        pitch: 50.45000000000001,
        bearing: 123.52857619511597
      },
      { duration: 1000 }
    );
    window.map = map;

    const { style } = geoJsonLayer.getStyle();
    const f1 = gui.value.addFolder('切换面效果');
    f1.add({ '3d': false }, '3d').onChange((val) => {
      if (val) {
        style.renderPlugin = {
          type: 'lit',
          dataConfig: {
            type: '3d-extrusion',
            altitudeProperty: 'height',
            minHeightProperty: 'min_height',
            altitudeScale: 1,
            defaultAltitude: 10,
            topThickness: 0,
            top: true,
            side: true
          },
          sceneConfig: {}
        };

        style.symbol = {
          material: {
            baseColorTexture: `${window.location.origin}/images/maps/b_side.png`,
            normalTexture: `${window.location.origin}/images/maps/b_side.png`,
            baseColorFactor: [1, 1, 1, 1],
            roughnessFactor: 1,
            metallicFactor: 1,
            uvScale: [1, 1],
            uvOffset: [0, 0],
            uvRotation: 0
          }
        };
        geoJsonLayer.setStyle({ style });
      } else {
        style.renderPlugin = {
          dataConfig: {
            type: 'fill'
          },
          type: 'fill'
        };
        style.symbol = defaultStyle.polygon;
        geoJsonLayer.setStyle({ style });
      }
    });

    window.geoJsonLayer = geoJsonLayer;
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
