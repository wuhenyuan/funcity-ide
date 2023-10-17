<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2023-10-17 16:33:37
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\layer\components\vectorSlice.vue
-->
<template>
  <el-form ref="formData" class="layerForm" :model="vectorSlice" :rules="rules">
    <template v-if="state.step === '下一步'">
      <el-form-item label="数据源" :rules="rules.isRequired">
        <el-select v-model="vectorSlice.dataSource" placeholder="">
          <el-option
            v-for="item in state.formatData"
            :key="item.id"
            :label="item.label"
            :value="item.value"
            :disabled="item.disabled"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="数据源地址" :rules="rules.isRequired">
        <el-input
          type="textarea"
          v-model="vectorSlice.urlTemplate"
          placeholder="请输入数据源地址"
          :disabled="vectorSlice.dataSource != '自定义矢量底图服务'"
        ></el-input>
      </el-form-item>
      <el-form-item
        label="token"
        :rules="rules.isRequired"
        v-if="vectorSlice.dataSource === 'mapbox矢量底图服务'"
      >
        <el-input v-model="vectorSlice.token" placeholder="请输入token"></el-input>
      </el-form-item>
    </template>
    <div class="checkData" v-else>
      请选择数据
      <el-button @click="handleCheckAll">全选</el-button>
      <el-checkbox-group v-model="vectorSlice.checkData" :indeterminate="state.isIndeterminate">
        <el-checkbox v-for="item in state.checkData" :key="item" :label="item" />
      </el-checkbox-group>
    </div>
  </el-form>
  <div class="form-footer">
    <el-button type="purpole" @click="handleStep">{{ state.step }}</el-button>
    <el-button type="primary" v-if="state.step === '上一步'" @click="handleSubmit">确认</el-button>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';
import { ElMessage } from 'element-plus';
import { useStore } from 'vuex';

const formData = ref(null);
const store = useStore();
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
  isIndeterminate: true,
  step: '下一步',
  formatData: [
    { id: 1, label: 'maptalks矢量地图测试服务', value: 'maptalks矢量地图测试服务' },
    { id: 2, label: 'mapbox矢量底图服务', value: 'mapbox矢量底图服务' },
    { id: 3, label: '自定义矢量底图服务', value: '自定义矢量底图服务', disabled: true }
  ],
  checkData: [
    '水系',
    '草地',
    '沙漠',
    '学校',
    '医院',
    '娱乐场所',
    '超市',
    '停车场',
    '操场',
    '地铁站',
    '火车站',
    '客运站',
    '机场',
    '建筑',
    '水路',
    '外国边界',
    '中国边界',
    '省边界',
    '城市边界',
    '区域边界',
    '高速公路',
    '铁路',
    '在修铁路',
    '城市环线',
    '国道',
    '高铁',
    '省道',
    '地铁',
    '二级道路',
    '三级道路',
    '四级道路',
    '内部道路',
    '其他道路',
    '桥'
  ]
});
// 矢量切片
const vectorSlice = reactive({
  dataSource: `maptalks矢量地图测试服务`, // 数据源
  urlTemplate: 'http://tile.maptalks.com/test/planet-single/{z}/{x}/{y}.mvt', // 数据源地址
  token: 'pk.eyJ1IjoiemhlbmZ1IiwiYSI6ImNqamY2OXF0azA1M3kzdnF0enRoZm83aXQifQ.WpJebxPjCnmszaxHDRBrtw',
  // elementSelection: [], // 要素选择
  checkData: []
});
const handleStep = () => {
  state.step = state.step === '下一步' ? '上一步' : '下一步';
};
// 全选
const handleCheckAll = () => {
  vectorSlice.checkData =
    vectorSlice.checkData.length === state.checkData.length ? [] : state.checkData;
};
const handleSubmit = () => {
  formData.value.validate((flag) => {
    if (!flag) return;
    if (!vectorSlice.checkData.length) {
      ElMessage.error('请至少选择一个数据');
      return;
    }
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: '矢量切片', data: vectorSlice }]
    });
  });
};
watch(
  () => vectorSlice.dataSource,
  (n) => {
    if (n === `自定义矢量地图测试服务`) {
      vectorSlice.urlTemplate = `http://tile.maptalks.com/test/planet-single/{z}/{x}/{y}.mvt`;
    } else if (n === `mapbox矢量底图服务`) {
      vectorSlice.urlTemplate = `https://api.mapbox.com/v4/mapbox.mapbox-streets-v7/{z}/{x}/{y}.vector.pbf`;
      vectorSlice.token = `pk.eyJ1IjoiemhlbmZ1IiwiYSI6ImNqamY2OXF0azA1M3kzdnF0enRoZm83aXQifQ.WpJebxPjCnmszaxHDRBrtw`;
    } else if (n === `自定义矢量底图服务`) {
      vectorSlice.urlTemplate = '';
    }
  }
);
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
