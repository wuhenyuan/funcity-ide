<!--
 * @Author: Liu
 * @Date: 2024-05-12 16:53:13
 * @LastEditTime: 2024-05-13 17:49:18
 * @LastEditors: Liu
 * @Description: 倾斜摄影
 * @FilePath: \funcity-ide\src\components\layer\components\Geo3DTilesLayer.vue
-->
<template>
  <el-form ref="Geo3DTilesLayerForm" class="layerForm" :model="tilesLayerForm" :rules="rules">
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
const Geo3DTilesLayerForm = ref(null);
const tilesLayerForm = reactive({
  url: 'http://10.0.3.10/huanong_university/3dtile/final/01/tileset.json'
});

// 倾斜摄影图层
const handleSubmit = () => {
  Geo3DTilesLayerForm.value.validate((flag) => {
    if (!flag) return;
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '倾斜摄影', data: DataGenerator.generate3DTilesDefault(tilesLayerForm) }]
    });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
