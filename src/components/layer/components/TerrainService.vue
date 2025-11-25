<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2023-11-07 17:54:45
 * @LastEditors: su
 * @Description: 地形服务
 * @FilePath: \funcity-ide\src\components\layer\components\TerrainService.vue
-->
<template>
  <el-form ref="formData" class="layerForm" :model="vectorData" :rules="rules">
    <el-form-item label="url" :rules="rules.isRequired" prop="url">
      <el-input v-model="vectorData.url" placeholder="请输入数据源地址"></el-input>
    </el-form-item>
    <el-form-item label="token" :rules="rules.isRequired" prop="token">
      <el-input v-model="vectorData.token" placeholder="请输入token"></el-input>
    </el-form-item>
  </el-form>
  <div class="form-footer">
    <el-button type="primary" @click="handleSubmit">确认</el-button>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useStore } from 'vuex';
import { rules } from '@/option/layerConfig';
import DataGenerator from '../../../funcity/utils/DataGenerator';

const formData = ref(null);
const store = useStore();

// 矢量切片
const vectorData = reactive({
  url: '', // 数据源
  token: ''
});

const handleSubmit = () => {
  formData.value.validate((flag) => {
    if (!flag) return;
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '地形服务', data: DataGenerator.generateTerrainDefault(vectorData) }]
    });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
.checkData {
  padding: 10px 30px;
}
:deep(.el-checkbox) {
  width: 20%;
  color: var(--ft-color-white);
}
</style>
