<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2025-04-24 17:07:14
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: 瓦片图层
 * @FilePath: \funcity-ide\src\components\layer\components\tileLayer.vue
-->
<template>
  <el-form ref="tileLayerForm" class="layerForm" :model="tileLayer" :rules="rules">
    <el-form-item label="类型选择" :rules="rules.isRequired">
      <el-select v-model="tileLayerType" placeholder="">
        <el-option
          v-for="item in state.selectData"
          :key="item.id"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <template v-if="tileLayerType === 'wmts'">
      <el-form-item label="url" :rules="rules.isRequired" prop="url">
        <el-input v-model="tileLayer.url" placeholder="请输入url"></el-input>
      </el-form-item>
      <el-form-item label="图层名称" :rules="rules.isRequired" prop="layer">
        <el-input v-model="tileLayer.layer" placeholder="请输入图层名称"></el-input>
      </el-form-item>
      <el-form-item label="数据格式" :rules="rules.isRequired">
        <el-select v-model="tileLayer.format" placeholder="">
          <el-option
            v-for="item in state.formatData"
            :key="item.id"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="坐标系" :rules="rules.isRequired" prop="crs">
        <el-input v-model="tileLayer.crs" placeholder="请输入坐标系"></el-input>
      </el-form-item>
      <!-- <el-form-item label="token">
        <el-input v-model="tileLayer.token" placeholder="请输入token"></el-input>
      </el-form-item> -->
    </template>
    <template v-if="tileLayerType === 'wms'">
      <el-form-item label="url" :rules="rules.isRequired" prop="urlTemplate">
        <el-input v-model="wmsTileLayer.urlTemplate" placeholder="请输入url"></el-input>
      </el-form-item>
      <el-form-item label="图层名称" :rules="rules.isRequired" prop="layers">
        <el-input v-model="wmsTileLayer.layers" placeholder="请输入图层名称"></el-input>
      </el-form-item>
      <el-form-item label="坐标系" :rules="rules.isRequired" prop="crs">
        <el-input v-model="wmsTileLayer.crs" placeholder="请输入坐标系"></el-input>
      </el-form-item>
      <el-form-item label="样式" :rules="rules.isRequired" prop="style">
        <el-input v-model="wmsTileLayer.style" placeholder="请输入样式"></el-input>
      </el-form-item>
      <el-form-item label="版本" :rules="rules.isRequired">
        <el-select v-model="wmsTileLayer.version" placeholder="">
          <el-option
            v-for="item in state.versionData"
            :key="item.id"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="数据格式" :rules="rules.isRequired">
        <el-select v-model="wmsTileLayer.format" placeholder="">
          <el-option
            v-for="item in state.wmsFormatData"
            :key="item.id"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="是否透明" :rules="rules.isRequired">
        <el-select v-model="wmsTileLayer.transparent" placeholder="">
          <el-option
            v-for="item in state.isTransparent"
            :key="item"
            :label="item + ''"
            :value="item"
          ></el-option>
        </el-select>
      </el-form-item>
    </template>
    <template v-if="tileLayerType === 'arcgis'">
      <el-form-item label="url" :rules="rules.isRequired" prop="url">
        <el-input v-model="arcgisTileLayer.url" placeholder="请输入url"></el-input>
      </el-form-item>
    </template>
  </el-form>
  <div class="form-footer">
    <el-button type="primary" @click="handleSubmit(tileLayerType)">确认</el-button>
  </div>
</template>

<script setup>
import { useStore } from 'vuex';
import { onMounted, reactive, ref } from 'vue';
import DataGenerator from '@/funcity/utils/DataGenerator';
// eslint-disable-next-line import/named
import { tileType, imageType, rules, versionType, wmsFormatType } from '@/option/layerConfig';

const store = useStore();
const tileLayerForm = ref(null);
const state = reactive({
  formatData: imageType,
  selectData: tileType,
  versionData: versionType,
  wmsFormatData: wmsFormatType,
  isTransparent: [true, false]
});
const tileLayerType = ref('wmts');
// 瓦片图层--wmts
const tileLayer = reactive({
  type: 'wmts',
  url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729', // 数据源地址
  layer: 'mars:hfgh', // 图层名称
  format: 'png', // 数据格式
  tileMatrixSetID: 'EPSG:3857', // 瓦片矩阵ID
  crs: 'EPSG:3857', // 坐标系 (输入框)
  token: ''
});
const wmsTileLayer = reactive({
  type: 'wms',
  urlTemplate: 'https://ows.terrestris.de/osm/service',
  layers: 'OSM-WMS',
  style: '',
  format: 'image/png',
  version: '1.1.0',
  crs: 'EPSG:3857',
  transparent: true
});
const arcgisTileLayer = reactive({
  type: 'arcgis',
  url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer'
});
const currentLevel = ref(0);
onMounted(() => {
  const VITE_APP_CITY_VERSION = getEnv('VITE_APP_CITY_VERSION');
  let layers;
  if (VITE_APP_CITY_VERSION === '3.0') {
    layers = window.engine.root.children.filter(
      (item) => item.tileLayer && item.tileLayer._zIndex > 1
    );
  } else {
    layers = window.viewer.groupLayer.layers.filter(
      (item) => item.type !== 'ThreeLayer' && item._zIndex > 1
    );
  }
  currentLevel.value = layers.length + 2;
});
const handleSubmit = (type) => {
  tileLayerForm.value.validate((flag) => {
    if (!flag) return;
    // console.log(DataGenerator.generateTileDefault(tileLayer));
    switch (type) {
      case 'wmts':
        store.commit('updateActiveField', {
          fields: ['layerInfo'],
          values: [
            {
              name: '瓦片图层',
              data: DataGenerator.generateTileDefault({ ...tileLayer, zIndex: currentLevel })
            }
          ]
        });
        break;
      case 'wms':
        store.commit('updateActiveField', {
          fields: ['layerInfo'],
          values: [
            {
              name: '瓦片图层',
              data: DataGenerator.generateTileDefault({ ...wmsTileLayer, zIndex: currentLevel })
            }
          ]
        });
        break;
      case 'arcgis':
        store.commit('updateActiveField', {
          fields: ['layerInfo'],
          values: [
            {
              name: '瓦片图层',
              data: DataGenerator.generateTileDefault({ ...arcgisTileLayer, zIndex: currentLevel })
            }
          ]
        });
        break;
      default:
        break;
    }
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
