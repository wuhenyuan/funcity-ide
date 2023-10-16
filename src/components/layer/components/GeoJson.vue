<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2023-10-16 11:23:14
 * @LastEditors: su
 * @Description: 
 * @FilePath: \funcity-ide\src\components\layer\components\GeoJson.vue
-->
<template>
  <el-form class="layerForm" :model="formInfo" :rules="rules">
    <!-- <el-form-item label="图层ID" :rules="rules.isRequired">
      <el-input v-model="GeoJson.id" placeholder="请输入图层名称"></el-input>
    </el-form-item> -->
    <el-form-item label="数据源模式" :rules="rules.isRequired">
      <el-select v-model="GeoJson.format" placeholder="请选择数据源模式">
        <el-option
          v-for="item in state.dataSourceToGeoJson"
          :key="item.id"
          :label="item.label"
          :value="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item
      label="GeoJson文件"
      :rules="rules.isRequired"
      v-if="GeoJson.format === '本地文件'"
    >
      <el-upload
        id="file"
        class="filepath"
        drag
        multiple
        accept="text/csv,application/vnd.geo+json,application/json"
        :http-request="uploadFile"
      >
        <i class="iconfont iconfont-daoru1"></i>
        <div class="el-upload__text">
          将文件拖拽至此处或点击上传<br />支持的文件格式：CSV、GeoJson/JSON
        </div>
      </el-upload>
    </el-form-item>
    <template v-else>
      <el-form-item label="URL地址" :rules="rules.isRequired">
        <el-input v-model="GeoJson.urlTemplate" placeholder="请输入URL地址"></el-input>
      </el-form-item>
      <el-form-item label="请求方式" :rules="rules.isRequired">
        <el-input v-model="GeoJson.method" placeholder="请输入URL地址"></el-input>
      </el-form-item>
      <el-form-item label="Headers">
        <el-input v-model="GeoJson.Headers" type="textarea" placeholder="可选项{}"></el-input>
      </el-form-item>
      <el-form-item label="转换函数" :rules="rules.isRequired">
        <el-tabs type="card">
          <el-tab-pane label="代码">
            <el-input
              v-model="GeoJson.transferFunction"
              type="textarea"
              :placeholder="state.codePlaceholder"
            ></el-input>
          </el-tab-pane>
        </el-tabs>
      </el-form-item>
      <el-form-item label="连接测试" :rules="rules.isRequired">
        <el-button>测试</el-button>
        <el-button>跨域解决方案</el-button>
      </el-form-item>
    </template>
  </el-form>
  <div class="form-footer">
    <el-button type="primary" @click="handleStep">下一步</el-button>
    <el-button type="primary">确认</el-button>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

const formInfo = ref(null);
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
  // geojson 数据源选择
  dataSourceToGeoJson: [
    { id: 1, label: '本地文件', value: '本地文件', disabled: false },
    { id: 2, label: 'URL地址', value: 'URL地址', disabled: false }
  ],
  methodData: [
    { id: 1, label: 'GET', value: 'GET', disabled: false },
    { id: 2, label: 'POST', value: 'POST', disabled: false }
  ],
  codePlaceholder: `转换函数用于将结果转换成标准GeoJson格式，函数名必须是convert
  示例:
  function convert(data){
    return {
        type:"FeatureCollection",
        features:data.map(
            v=>({type:"Feature",geometry:v.geo.properties:v.props})
        )
    };
  }
  `
});
// GeoJson
const GeoJson = reactive({
  id: 'geojson0',
  format: '本地文件',
  urlTemplate: null, // GeoJson文件/ URL地址
  method: 'GET', // 请求方式
  Headers: '',
  transferFunction: ''
});
const uploadFile = (options) => {
  const { file } = options;
  const formData = new FormData();
  formData.append('file', file);
  // TODO: 发送请求到后端，处理上传的文件
  //   console.log(file, formData);
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
</style>
