<template>
  <el-dialog
    class="layer-dialog"
    title="新建图层"
    width="50%"
    destroy-on-close
    center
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
      <div
        @click="handleClickMenu(item)"
        class="menu-list"
        v-for="item in state.menuList"
        :key="item.id"
      >
        <el-menu-item :index="item.id" v-if="item.disabled">
          <span>{{ item.label }}</span>
        </el-menu-item>
      </div>
    </el-menu>
    <div class="container">
      <component
        :is="state.activeTemplate"
        :type="state.active.type"
        :active="state.active"
        :accept="acceptList['0']"
      />
    </div>
  </el-dialog>
</template>

<script setup>
import { onMounted, reactive, defineProps, watch } from 'vue';
import tileLayerCom from '@/components/layer/components/tileLayer.vue';
// import vectorSlice from '@/components/layer/components/vectorSlice.vue';
import GeoJsonCom from '@/components/layer/components/GeoJson.vue';
// import TerrainService from '@/components/layer/components/TerrainService.vue';
import resource from '@/components/layer/components/resource.vue';
import { acceptList } from '@/option/config';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});
const state = reactive({
  layerVisible: false,
  menuActive: 1,
  activeTemplate: tileLayerCom,
  active: {},
  menuList: [
    { id: 1, label: '瓦片图层', name: 'tilelayer', template: tileLayerCom, disabled: true },
    { id: 3, label: 'GeoJson', name: 'GeoJson', template: GeoJsonCom, disabled: true },
    // 地形有且仅有一份 判断已有地形前提下 禁止再次上传地形数据
    // { id: 4, label: '地形服务', name: '地形服务', template: TerrainService, disabled: true },
    {
      id: 5,
      label: '模型',
      name: '模型',
      type: 'model',
      resourceType: 0,
      mode: 'systemModelGroups',
      base: '/scene',
      template: resource,
      disabled: true,
      accept: acceptList[0],
      typeList: [{ id: 1, label: '模型', value: 0 }]
    }
    // {
    //   id: 6,
    //   label: '矢量',
    //   name: '矢量',
    //   type: 0,
    //   resourceType: 4,
    //   mode: 'systemCityGroups',
    //   base: '/city',
    //   template: resource,
    //   disabled: true,
    //   accept: acceptList[4],
    //   typeList: [{ id: 1, label: '矢量', value: 4 }]
    // }
  ]
});
watch(
  () => props.visible,
  (n) => {
    if (n) {
      // initConfig();
    }
  }
);
// 菜单选择
const handleSelectMenu = (params) => {
  state.menuActive = params;
};
const handleClickMenu = (res) => {
  state.activeTemplate = res.template || '';
  state.active = res;
};
onMounted(() => {});
</script>

<style lang="scss">
.layer-dialog {
  border: 1px solid #3e4049 !important;
  background: #232630;
  height: 550px;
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
        background-image: var(--system-linear-color);
      }
    }
    .container {
      width: calc(100% - 150px);
      height: 100%;
      overflow: auto;
      color: #ffffff;
      padding: 5px 0px;
      // background-color: #181a24;
      box-sizing: border-box;
    }
  }
}
</style>
