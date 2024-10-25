<!--
 * @Author: hebaodan
 * @Date: 2024-09-12 16:53:13
 * @LastEditTime: 2024-09-13 17:49:18
 * @LastEditors: hebaodan
 * @Description: 点云图层
 * @FilePath: \funcity-ide\src\components\layer\components\PointCloudLayer.vue
-->
<template>
  <el-form ref="PointCloudLayerForm" class="layerForm" :model="tilesLayerForm" :rules="rules">
    <el-form-item label="数据源地址" :rules="rules.isRequired">
      <el-input v-model="tilesLayerForm.url" placeholder="请输入数据源地址"></el-input>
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
import { rules } from '@/option/layerConfig';

const store = useStore();
const PointCloudLayerForm = ref(null);
const tilesLayerForm = reactive({
  url: ''
  // url: 'http://data.mars3d.cn/3dtiles/max-shihua/tileset.json'
});

// 点云图层
const handleSubmit = () => {
  PointCloudLayerForm.value.validate((flag) => {
    if (!flag) return;
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '点云', data: DataGenerator.generatePointCloudDefault(tilesLayerForm) }]
    });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
