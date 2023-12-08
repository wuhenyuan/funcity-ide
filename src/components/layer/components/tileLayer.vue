<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2023-12-07 17:05:53
 * @LastEditors: su
 * @Description: 瓦片图层
 * @FilePath: \funcity-ide\src\components\layer\components\tileLayer.vue
-->
<template>
  <el-form ref="tileLayerForm" class="layerForm" :model="tileLayer" :rules="rules">
    <el-form-item label="类型选择" :rules="rules.isRequired">
      <el-select v-model="tileLayer.type" placeholder="">
        <el-option
          v-for="item in state.selectData"
          :key="item.id"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="图层名称" :rules="rules.isRequired">
      <el-input v-model="tileLayer.layer" placeholder="请输入图层名称"></el-input>
    </el-form-item>
    <el-form-item label="数据源地址" :rules="rules.isRequired">
      <el-input v-model="tileLayer.url" placeholder="请输入数据源地址"></el-input>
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
    <!-- <el-form-item label="瓦片矩阵ID" :rules="rules.isRequired">
      <el-input v-model="tileLayer.tileMatrixSetID" placeholder="请输入瓦片矩阵ID"></el-input>
    </el-form-item> -->
    <el-form-item label="坐标系" :rules="rules.isRequired">
      <el-input v-model="tileLayer.crs" placeholder="请输入坐标系"></el-input>
    </el-form-item>
    <el-form-item label="token">
      <el-input v-model="tileLayer.token" placeholder="请输入token"></el-input>
    </el-form-item>
  </el-form>
  <div class="form-footer">
    <el-button type="primary" @click="handleSubmit">确认</el-button>
  </div>
</template>

<script setup>
import { useStore } from 'vuex';
import { reactive, ref } from 'vue';
import DataGenerator from '@/funcity/utils/DataGenerator';
import { tileType, imageType, rules } from '@/option/layerConfig';

const store = useStore();
const tileLayerForm = ref(null);
const state = reactive({
  formatData: imageType,
  selectData: tileType
});
// 瓦片图层
const tileLayer = reactive({
  type: 'wmts',
  url: 'http://t0.tianditu.gov.cn/img_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=img&STYLE=default&TILEMATRIXSET=w&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&tk=0e018e8c8af00c9073d72c6e4def7729', // 数据源地址
  layer: 'mars:hfgh', // 图层名称
  format: 'png', // 数据格式
  tileMatrixSetID: 'EPSG:4326', // 瓦片矩阵ID
  crs: 'EPSG:4326', // 坐标系 (输入框)
  token: ''
});
const handleSubmit = () => {
  tileLayerForm.value.validate((flag) => {
    if (!flag) return;
    console.log(DataGenerator.generateTileDefault(tileLayer));
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '瓦片图层', data: DataGenerator.generateTileDefault(tileLayer) }]
    });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
