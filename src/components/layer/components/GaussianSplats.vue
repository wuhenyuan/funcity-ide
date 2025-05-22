<!--
 * @Author: Liu
 * @Date: 2024-08-07 10:31:18
 * @LastEditTime: 2024-08-07 15:39:21
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: 高斯溅射
 * @FilePath: \funcity-ide\src\components\layer\components\GaussianSplats.vue
-->
<template>
  <el-form ref="GaussianSplatsForm" class="layerForm" :model="tilesLayerForm" :rules="rules">
    <el-form-item label="数据源地址" :rules="rules.isRequired" prop="url">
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
const GaussianSplatsForm = ref(null);
const tilesLayerForm = reactive({
  url: 'http://10.7.11.123:8000/f/projectData/gaosi/motianlun.splat'
});

// 高斯溅射图层
const handleSubmit = () => {
  GaussianSplatsForm.value.validate((flag) => {
    if (!flag) return;
    const defaultData = DataGenerator.generateGaussianDefault(tilesLayerForm);
    window.fteEditor.communication('getMapCenter', {}, (center) => {
      defaultData.rightSideOptions.position = [center.x, center.y, 0];
      store.commit('updateActiveField', {
        fields: ['layerInfo'],
        values: [{ name: '高斯溅射', data: defaultData }]
      });
    });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
