<!--
 * @Author: Su
 * @Date: 2023-10-12 16:53:13
 * @LastEditTime: 2024-03-26 10:38:14
 * @LastEditors: su
 * @Description:
 * @FilePath: \funcity-ide\src\components\layer\components\GeoJson.vue
-->
<template>
  <el-form ref="GeoJsonForm" class="layerForm" :model="GeoJson" :rules="rules">
    <el-form-item label="数据源模式" :rules="rules.isRequired">
      <el-select v-model="GeoJson.format" placeholder="请选择数据源模式">
        <el-option
          v-for="item in state.dataSourceToGeoJson"
          :key="item.id"
          :label="item.label"
          :value="item.value"
          :disabled="item.disabled"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item
      label="GeoJson文件"
      :rules="rules.isRequired"
      v-if="GeoJson.format === '本地文件'"
    >
      <el-upload
        ref="fileInput"
        id="file"
        class="filepath"
        drag
        accept=".geojson"
        :http-request="uploadFile"
        :show-file-list="false"
        :before-upload="beforeUpload"
      >
        <template v-if="state.localFileName">
          <i class="iconfont iconfont-folder-close"></i>
          {{ state.localFileName }}
        </template>
        <template v-else>
          <i class="iconfont iconfont-daoru1"></i>
          <div class="el-upload__text">将文件拖拽至此处或点击上传<br />支持的文件格式：GeoJson</div>
        </template>
      </el-upload>
    </el-form-item>
    <template v-else>
      <el-form-item label="URL地址" :rules="rules.isRequired" prop="urlTemplate">
        <el-input v-model="GeoJson.urlTemplate" placeholder="请输入URL地址"></el-input>
      </el-form-item>
      <el-form-item label="请求方式" :rules="rules.isRequired" prop="method">
        <el-input v-model="GeoJson.method" placeholder="请输入URL地址"></el-input>
      </el-form-item>
      <el-form-item label="Headers">
        <el-input v-model="GeoJson.Headers" type="textarea" placeholder="可选项{}"></el-input>
      </el-form-item>
      <el-form-item label="转换函数" :rules="rules.isRequired" prop="transferFunction">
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
  <!-- <div class="viewData" v-if="GeoJson.localFile">
    <el-tabs v-model="state.viewActiveName" @tab-click="handleClickView">
      <el-tab-pane label="数据预览" name="数据预览"></el-tab-pane>
      <el-tab-pane label="警告" name="警告"></el-tab-pane>
    </el-tabs>
    <div class="form-footer">
      <el-button type="primary" @click="handleRemoveData">上一步</el-button>
      <el-button type="primary">确认</el-button>
    </div>
  </div> -->
  <div class="form-footer">
    <el-button :data-control="state.submitControl" type="primary" @click="handleSubmit">
      确认
    </el-button>
  </div>
</template>

<script setup>
import { useStore } from 'vuex';
import { reactive, ref } from 'vue';
import { ElMessage } from 'element-plus';
import DataGenerator from '@/funcity/utils/DataGenerator';
import { dataSourceToGeoJson, methodData, rules } from '@/option/layerConfig';
import { vectorUploadFile } from '@/api/build';
// import { setMinioUrl } from '@/config';

const store = useStore();
const GeoJsonForm = ref(null);
const fileInput = ref(null);
const state = reactive({
  // geojson 数据源选择
  dataSourceToGeoJson,
  methodData,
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
  `,
  localFileName: '',
  viewActiveName: '数据预览',
  formData: null,
  submitControl: false
});
// GeoJson
const GeoJson = reactive({
  format: '本地文件',
  localFile: '',
  localFileType: '',
  urlTemplate: null, // GeoJson文件/ URL地址
  method: 'GET', // 请求方式
  Headers: '',
  transferFunction: ''
});
const uploadFile = (options) => {
  const { file } = options;
  const formdata = new FormData();
  const params = {
    file,
    id: store.state.active.sceneId,
    resourceType: '4'
  };
  Object.keys(params).forEach((item) => {
    formdata.append(item, params[item]);
  });
  state.formData = formdata;
  GeoJson.localFileType = file.name.split('.').pop();
  state.localFileName = file.name;
  // 创建一个FileReader对象
  const render = new FileReader();
  render.readAsText(file, 'UTF-8');
  render.onload = (evt) => {
    // 读取完文件之后会回来这里
    const fileString = evt.target.result; // 读取文件内容
    GeoJson.localFile = fileString;
    console.log(
      '%c [ fileString ]-154',
      'font-size:13px; background:#2bda69; color:#6fffad;',
      fileString
    );
    state.submitControl = true;
  };
};
// 上一步
// const handleRemoveData = () => {
//   GeoJson.localFile = null;
// };
const handleSubmit = () => {
  if (!state.submitControl) return;
  GeoJsonForm.value.validate((flag) => {
    if (!flag) return;
    if (!GeoJson.localFile) {
      ElMessage.error('请上传GeoJson文件');
      return;
    }
    vectorUploadFile(state.formData)
      .then((res) => {
        const { code, result } = res.data;
        if (code !== 200) return false;
        return result;
      })
      .then((res) => {
        const data = {
          ...DataGenerator.generateGeojson(GeoJson.localFile),
          fileName: res.name,
          name: res.originalName,
          url: res.url,
          dropList: res.dropList,
          fileType: res.type
        };
        store.commit('updateActiveField', {
          fields: ['layerInfo'],
          values: [{ name: 'geojson', data, localFile: GeoJson.localFile }]
        });
      });
  });
};
</script>

<style lang="scss" scoped>
@import '../scss/index.scss';
.viewData {
  padding: 10px 30px;
  box-sizing: border-box;
}
:deep(.el-button[data-control='false']) {
  cursor: no-drop;
  background: #4e4e4e;
}
</style>
