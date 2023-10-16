<template>
  <el-dialog
    class="layer-dialog"
    title="新建图层"
    width="50%"
    destroy-on-close
    center
    @close="handleClose"
    :close-on-click-modal="false"
    :draggable="true"
  >
    <el-menu
      active-text-color="#bfbfbf"
      background-color="#333333"
      class="el-menu-vertical-demo"
      :default-active="state.menuActive"
      text-color="#bfbfbf"
      @select="handleSelectMenu"
    >
      <el-menu-item :index="item.id" v-for="item in state.menuList" :key="item.id">
        <span>{{ item.label }}</span>
      </el-menu-item>
    </el-menu>
    <div class="container">
      <tileLayerCom v-if="state.menuActive === 1"></tileLayerCom>
      <!-- <el-form
        ref="baseInfo"
        :model="styleFormData"
        v-if="styleFormData && state.menuActive === 2"
        :rules="rules"
      >
        <customForm
          :config="layerConfigData"
          :formData="styleFormData"
          ref="baseForm"
          type="collapse"
        >
        </customForm>
      </el-form> -->
      <vectorSlice v-if="state.menuActive === 2" />
      <GeoJsonCom v-if="state.menuActive === 3" />
    </div>
  </el-dialog>
</template>

<script setup>
import { onMounted, reactive, ref, defineProps, watch } from 'vue';
import { cloneDeep } from 'lodash';
import tileLayerCom from '@/components/layer/components/tileLayer.vue';
import vectorSlice from '@/components/layer/components/vectorSlice.vue';
import GeoJsonCom from '@/components/layer/components/GeoJson.vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});
const state = reactive({
  layerVisible: false,
  menuActive: 1,
  menuList: [
    { id: 1, label: '瓦片图层' },
    { id: 2, label: '矢量切片' },
    { id: 3, label: 'GeoJson' }
  ]
});
const styleFormData = ref(null);
const layerConfigData = ref(null);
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

// 矢量切片
// const vectorSlice = reactive({
//   urlTemplate: null, // 数据源地址
//   elementSelection: null // 要素选择
// });

const initConfig = (index = 1) => {
  const idx = String(index);
  layerConfigData.value = [];
  styleFormData.value = null;
  switch (idx) {
    case '1':
      break;
    case '2':
      layerConfigData.value = [
        { name: '数据源地址', type: 'input', model: 'urlTemplate', rule: rules.isRequired },
        { name: '要素选择', type: 'input', model: 'elementSelection', rule: rules.isRequired }
      ];
      styleFormData.value = cloneDeep(vectorSlice);
      break;
    case '3':
      break;
    default:
      break;
  }
};
watch(
  () => props.visible,
  (n) => {
    if (n) {
      initConfig();
    }
  }
);
// 菜单选择
const handleSelectMenu = (params) => {
  state.menuActive = params;
  initConfig(params);
};
onMounted(() => {});
</script>

<style lang="scss">
.layer-dialog {
  border: 1px solid #3e4049 !important;
  background: #232630;
  height: 500px;
  .el-dialog__headerbtn {
    height: 38px;
    &:hover .el-dialog__close {
      color: #642cff;
    }
  }
  .el-dialog__header {
    width: 100%;
    box-sizing: border-box;
    border-bottom: 1px solid #3e4049;
    text-align: left;
    padding: 10px !important;
    .el-dialog__title {
      color: #fff !important;
    }
  }
  .el-dialog__body {
    padding: 0;
    height: calc(100% - 45px);
    display: flex;
    .el-menu {
      width: 150px;
      border-right: 1px solid #000;
      .el-menu-item {
        height: 36px;
        line-height: 36px;
      }
      .el-menu-item.is-active {
        background-image: linear-gradient(180deg, #8b58e7 0%, #642cff 100%);
      }
    }
    .container {
      width: calc(100% - 150px);
      height: 100%;
      overflow: auto;
      color: #ffffff;
      padding: 5px 0px;
      background-color: #181a24;
      box-sizing: border-box;
    }
  }
}
</style>
