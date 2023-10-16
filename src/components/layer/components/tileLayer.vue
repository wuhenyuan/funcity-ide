<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2023-10-16 22:17:51
 * @LastEditors: su
 * @Description: 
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
    <el-form-item label="瓦片矩阵ID" :rules="rules.isRequired">
      <el-input v-model="tileLayer.tileMatrixSetID" placeholder="请输入瓦片矩阵ID"></el-input>
    </el-form-item>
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
// import { useRouter } from 'vue-router';
// import { cloneDeep } from 'lodash';

const store = useStore();
// const router = useRouter();
const tileLayerForm = ref(null);
const rules = {
  isRequired: [
    {
      required: true,
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('不能为空'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};
const state = reactive({
  formatData: [
    { id: 1, label: 'image/png', value: 'image/png' },
    { id: 2, label: 'image/jpeg', value: 'image/jpeg' },
    { id: 3, label: 'image/gif', value: 'image/gif' }
  ],
  selectData: [
    { id: 1, label: 'wmts', value: 'wmts' },
    { id: 2, label: 'wms', value: 'wms' },
    { id: 3, label: 'arcgis', value: 'arcgis' }
  ]
});
// 瓦片图层
const tileLayer = reactive({
  type: 'wmts',
  url: '//server.mars3d.cn/geoserver/gwc/service/wmts', // 数据源地址
  layer: 'mars:hfgh', // 图层名称
  format: 'image/png', // 数据格式
  tileMatrixSetID: 'EPSG:4326', // 瓦片矩阵ID
  crs: 'EPSG:4326', // 坐标系 (输入框)
  token: ''
});
const handleSubmit = () => {
  // const list = cloneDeep(store.state.active.displayList);
  // const buildId = Number(list.pop().id) + 1;
  tileLayerForm.value.validate((flag) => {
    if (!flag) return;
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '瓦片图层', data: tileLayer }]
    });
    // router.push({ path: `/build/${buildId}` });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
