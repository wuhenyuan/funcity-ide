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
    <el-form-item label="数据源" :rules="rules.isRequired">
      <el-input v-model="vectorData.name"></el-input>
    </el-form-item>
    <el-form-item label="数据源地址" :rules="rules.isRequired">
      <el-input
        type="textarea"
        v-model="vectorData.urlTemplate"
        placeholder="请输入数据源地址"
      ></el-input>
    </el-form-item>
    <el-form-item
      label="token"
      :rules="rules.isRequired"
      v-if="vectorData.dataSource === 'mapbox矢量底图服务'"
    >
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

const formData = ref(null);
const store = useStore();

// 矢量切片
const vectorData = reactive({
  name: '基础地形', // 数据源
  urlTemplate: '' // 数据源地址
});

const handleSubmit = () => {
  formData.value.validate((flag) => {
    if (!flag) return;
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '地形服务', data: vectorData }]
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
  color: var(--white-color);
}
</style>
