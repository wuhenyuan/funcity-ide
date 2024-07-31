import * as maptalks from 'maptalks';
import { Geo3DTilesLayer, GroupGLLayer } from '@maptalks/gl-layers';
import '@maptalks/transcoders.draco';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@maptalks/transcoders.crn';
// eslint-disable-next-line import/no-extraneous-dependencies
import '@maptalks/transcoders.ktx2';
import { ThreeLayer } from 'maptalks.three';
import FTHeatmap from '../../funcity/core/entity/point/ftHeatmap';
// import { get } from '../../utils/http';
import points from '../data/points.json';

export default class TestMap {
  constructor(containerId) {
    this.map = this.createMap(containerId);
    this.threeLayer = new ThreeLayer('threeLayer', {
      forceRenderOnMoving: true,
      forceRenderOnRotating: true,
      animation: true,
      // geometryEvents: false,
      // hitDetect: false,
      fps: 60,
      zIndex: 1000
    });
    this.threeLayer.prepareToDraw = () => {
      this.addHeatmap();
    };
    window.testmap = this;
    const groupLayer = new GroupGLLayer('group', [this.threeLayer], {
      onlyWebGL1: false
    });
    // groupLayer.on('postprocessstart', () => {
    //   console.log('开始后处理。。。。。。。。。');
    // });
    groupLayer.addTo(this.map);
    // this.add3dtiles();
  }

  createMap(containerId) {
    return new maptalks.Map(containerId, {
      center: [113.52073883, 22.81696465],
      zoom: 13,
      baseLayer: this.createBaseLayer()
    });
  }

  createBaseLayer() {
    return new maptalks.TileLayer('base', {
      urlTemplate: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
      subdomains: ['a', 'b', 'c', 'd'],
      attribution:
        '&copy; <a href="http://osm.org">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/">CARTO</a>'
    });
  }

  addHeatmap() {
    const config =
      '{"fileName":"南沙摄像头.geojson","rightSideOptions":{"maxZoom":22,"minZoom":0,"renderType":"热力图","markerFillOpacity":1,"altitude":0,"ftMarkerType":0,"style":{"0":{"markerType":"ellipse","markerFill":[0.53,0.77,0.94,1],"markerWidth":20,"markerHeight":20,"markerLineWidth":1,"markerLineColor":[0.2,0.29,0.39,1],"markerBloom":false,"fitView":false,"bringToTop":false},"1":{"markerFile":"","markerWidth":20,"markerHeight":20,"markerFill":[0.53,0.77,0.94,1],"markerBloom":false,"fitView":false,"bringToTop":false}},"normalStyle":{"markerFile":"version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png","markerWidth":40,"markerHeight":40,"collision":false,"fitView":false},"clusterStyle":{"baseMarkerFile":"version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png","baseMarkerWidth":40,"baseMarkerHeight":40,"maxClusterZoom":18,"markerFile":"version-test/assets/publicResource/publicCity/material/20/8a985656-a1f3-41c4-9ab8-7a456b720a73.png","markerWidth":40,"markerHeight":40,"textDx":0,"textDy":0,"textSize":12,"textWeight":500,"textFill":"#fff"},"heatmapStyle":{"radius":100,"colors":{"1":"red","0.4":"blue","0.6":"cyan","0.7":"lime","0.8":"yellow"},"valuefield":"","blur":0.9,"opacity":1,"gridPattern":false},"modelStyle":{"url":"","size":100,"rotation":[0,0,0],"scale":[1,1,1],"translation":[0,0,0],"shadow":true,"bloom":false,"isAnimationPlay":true,"isAnimationLoop":true},"heatmap3DStyle":{"size":5,"gridScale":10,"opacity":0.5,"height":1,"countProperty":"","gradient":{"1":"rgb(255,0,0)","0.25":"rgb(0,1,200)","0.55":"rgb(0,255,0)","0.85":"yellow"},"wireframe":false}},"enable":true,"dataType":"point","name":"南沙摄像头.geojson","dropList":[""],"id":86253,"type":"geojson","url":"version-test/cityScene/1407969437/c2139f8c-96e2-445f-8308-dec71321cf8e.geojson","fileType":"geojson","index":"0-1","updatedTime":"2024-07-26 17:23:09"}';
    const configjson = JSON.parse(config);
    console.log(configjson);
    const heatmap = new FTHeatmap({ threeLayer: this.threeLayer }, points, { config: configjson });
    this.threeLayer.addMesh([heatmap]);
  }

  add3dtiles() {
    const layer = new Geo3DTilesLayer('3dtiles', {
      maxGPUMemory: 512, //最大缓存数，单位 M bytes
      // loadingLimitOnInteracting : 1, //地图交互过程中瓦片请求最大数量
      // loadingLimit : 0, //瓦片请求最大数量
      services: [
        {
          url: 'http://10.7.11.123:9003/model/tZsQ70K3I/tileset.json',
          // maximumScreenSpaceError值越小，加载的模型越清晰，但加载的数据量会变大
          // 清晰度可以接受的情况下，推荐把这个值设得越大越好，性能会越好
          maximumScreenSpaceError: 68.0,
          // 数据请求的额外参数
          // urlParams: 'v=0.0',
          // fetch请求的额外参数
          // fetchOptions : { credentials : 'include' },
          // 把模型降低指定高度，单位米
          heightOffset: 0
          // 环境光照值，倾斜摄影可以设为[1.0, 1.0, 1.0]获得最清晰的效果，非倾斜摄影可以适当降低，例如设为 [0.2, 0.2, 0.2]
          // 如果不设置，则采用地图上的默认光照值
          //   ambientLight: [1.0, 1.0, 0.3]
          // maxExtent: maxExtent
        }
        // 其他的3dtiles数据源
      ]
    });
    // 添加到GroupGLLayer中
    // GroupGLLayer能实现抗锯齿等后处理，也能加入其他三维图层，让子图层都融合到同一个三维空间中
    console.log(layer);
    const groupLayer = new GroupGLLayer('group', [layer]);
    groupLayer.addTo(this.map);

    layer.once('loadtileset', (e) => {
      console.log(e);
      const extent = layer.getExtent(e.index);
      this.map.fitExtent(extent, 0, { animation: false });
    });
    layer.on('mouseup', (e) => {
      console.log(e);
    });
  }
}
