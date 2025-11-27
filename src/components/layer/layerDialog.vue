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
    <div class="menu-background">
      <el-menu
        active-text-color="#bfbfbf"
        background-color="#111318"
        class="el-menu-vertical-demo"
        :default-active="state.menuActive"
        text-color="#bfbfbf"
        @select="handleSelectMenu"
      >
        <div
          v-for="item in state.menuList"
          :key="item.id"
          class="menu-list"
          @click.stop="handleClickMenu(item)"
        >
          <el-menu-item
            v-if="item.disabled && state.userTree.includes(item.label)"
            :index="item.id"
          >
            <span>{{ item.label }}</span>
          </el-menu-item>
        </div>
      </el-menu>
      <div class="user-asset">
        <i class="iconfont iconfont-rongliang" />
        <!-- <span>
          {{
            `${store.state.active.userAssetSize?.useSize}/${store.state.active.userAssetSize?.totalSize}`
          }}
        </span> -->
        <span>
          {{ store.state.active.userAssetSize?.useSize }}
          <span class="font-bold fs-16">/</span>
          {{ store.state.active.userAssetSize?.totalSize }}
        </span>
      </div>
    </div>
    <div class="container">
      <component
        :is="state.activeTemplate"
        v-model="state.layerInfo"
        :is-add-layer="true"
        :type="state.active.type"
        :active="state.active"
        :resource-type="state.active?.resourceType || 0"
        :accept="state.active.accept"
        :system-resouce="state.active.systemResouce"
        :effect-list="state.active.effectList"
        @change="handleChange"
      />
    </div>
  </el-dialog>
</template>

<script setup>
import { onMounted, reactive } from 'vue';
import tileLayerCom from '@/components/layer/components/tileLayer.vue';
import Geo3DTilesLayerCom from '@/components/layer/components/Geo3DTilesLayer.vue';
import PointCloudLayerForm from '@/components/layer/components/PointCloudLayer.vue';
import BimLayerForm from '@/components/layer/components/BimLayer.vue';
// import GaussianSplatsCom from '@/components/layer/components/GaussianSplats.vue';
import resouceDialog from '@/components/resouceDialog/index.vue';
import { acceptList, gaussianType } from '@/option/config';
import { getFileUrl, getFileType } from '@/utils/file';
import DataGenerator from '@/funcity/utils/DataGenerator';
import { ModelConfig } from '@/funcity/config/default';
import { useStore } from 'vuex';
import EffectLayer from '@/components/layer/components/effectLayer.vue';
import rain from '@/assets/images/effectImg/rain.png';
import snow from '@/assets/images/effectImg/snow.png';
import risingParticles from '@/assets/images/effectImg/risingParticle.png';
import risingLine from '@/assets/images/effectImg/risingLine.png';
import planEffect from '@/assets/images/effectImg/planEffect.png';
import particleEmitter from '@/assets/images/effectImg/particleEmitter.png';
import { getUsedSize } from '@/option/applicationConfig';
import terrainService from '@/components/layer/components/TerrainService.vue';
import { debounce } from 'lodash';
import EarthEffect from '@/components/layer/components/EarthEffect.vue';
import { get } from '../../utils/http';

const store = useStore();
const state = reactive({
  useSize: '',
  totalSize: '',
  layerInfo: null,
  layerVisible: false,
  menuActive: 1,
  activeTemplate: tileLayerCom,
  active: {},
  userTree: ['天气', '空间特效', '地球特效'],
  menuList: [
    {
      id: 1,
      label: '瓦片图层',
      name: 'tilelayer',
      template: tileLayerCom,
      disabled: true,
      systemResouce: []
    },
    {
      id: 9,
      label: '地形服务',
      name: 'terrainService',
      template: terrainService,
      disabled: true,
      systemResouce: []
    },
    {
      id: 6,
      label: '矢量',
      name: '矢量',
      type: 0,
      resourceType: [4],
      mode: 'systemCityGroups',
      base: '/city',
      template: resouceDialog,
      disabled: true,
      accept: acceptList[4],
      systemResouce: [1],
      typeList: [
        { id: 1, label: 'json/geojson', value: 4 },
        { id: 2, label: 'zip', value: 6 }
      ]
    },
    {
      id: 5,
      label: '模型',
      name: '模型',
      type: 'model',
      resourceType: 0,
      mode: 'systemModelGroups',
      base: '/scene',
      template: resouceDialog,
      disabled: true,
      accept: acceptList[0],
      systemResouce: [4],
      typeList: [{ id: 1, label: '模型', value: 0 }]
    },
    {
      id: 2,
      label: '倾斜摄影',
      name: '3DTilesLayer',
      template: Geo3DTilesLayerCom,
      disabled: true,
      systemResouce: []
    },
    {
      id: 3,
      label: '点云',
      name: '点云',
      template: PointCloudLayerForm,
      disabled: true,
      systemResouce: []
    },
    {
      id: 4,
      label: 'BIM',
      name: 'BIM',
      template: BimLayerForm,
      disabled: true,
      systemResouce: []
    },
    {
      id: 7,
      label: '天气',
      name: 'weatherLayer',
      template: EffectLayer,
      disabled: true,
      systemResouce: [],
      effectList: [
        { id: 1, label: '雨', value: 'Rain', url: rain },
        { id: 2, label: '雪', value: 'Snow', url: snow }
      ]
    },
    {
      id: 8,
      label: '空间特效',
      name: 'spaceEffectLayer',
      template: EffectLayer,
      disabled: true,
      systemResouce: [],
      effectList: [
        { id: 1, label: '上升粒子', value: 'risingParticles', url: risingParticles },
        { id: 2, label: '上升飞线', value: 'risingLine', url: risingLine },
        { id: 3, label: '特效面', value: 'spaceEffects', url: planEffect },
        { id: 4, label: '喷射粒子', value: 'particleEmitter', url: particleEmitter }
      ]
    },
    {
      id: 10,
      label: '地球特效',
      name: 'earthEffect',
      template: EarthEffect,
      disabled: true,
      systemResouce: [],
      effectList: [
        { id: 1, label: '流动线', value: 'lineArea', url: risingParticles },
        { id: 2, label: '云层', value: 'cloud', url: risingLine },
        { id: 3, label: '点阵（全球海洋、陆地）', value: 'pointArea', url: planEffect },
        {
          id: 4,
          label: '矢量面（全球海洋、陆地）',
          value: 'vecPlaneArea',
          url: particleEmitter
        },
        { id: 5, label: '地球面', value: 'plane', url: particleEmitter }
      ]
    }
  ]
});

// 菜单选择
const handleSelectMenu = debounce(
  (params) => {
    state.menuActive = params;
  },
  500,
  { leading: true }
);
const handleClickMenu = debounce(
  (res) => {
    state.activeTemplate = res.template || '';
    state.active = res;
  },
  500,
  { leading: true }
);
const getJsonData = async (result, url) => {
  const geojson = await get(url);
  const config = DataGenerator.generateGeojson(geojson);
  const data = {
    ...config,
    fileName: result.name,
    name: result.coverName,
    url: result.url,
    dropList: result.dropList,
    fileType: result.type,
    layerType: config.rightSideOptions.layerType,
    subType: config.rightSideOptions.subType
  };
  store.commit('updateActiveField', {
    fields: ['layerInfo'],
    values: [{ name: 'geojson', data }]
  });
  // return geojson || {};
};
const handleChange = (result) => {
  if (state.menuActive === 5) {
    // 模型// 更新模型位置-position
    const { engine } = window.cityMgr.viewer.app;
    const mapCenter = engine.getService('earthService').map.getCenter();
    let modelConfigClone;
    const isGaussian = gaussianType.includes(getFileType(result.url));

    // 模型区分高斯溅射和模型
    if (isGaussian) {
      modelConfigClone = DataGenerator.generateGaussianDefault({ url: getFileUrl(result.url) });
      modelConfigClone.name = result.name;
    } else {
      modelConfigClone = JSON.parse(JSON.stringify(ModelConfig));
    }

    modelConfigClone.rightSideOptions.position = [mapCenter.x, mapCenter.y, 0];
    const data = isGaussian
      ? modelConfigClone
      : {
          ...modelConfigClone,
          fileName: result.name,
          name: result.coverName,
          url: result.url,
          fileType: 'model'
        };
    store.commit('updateActiveField', {
      fields: ['layerInfo'],
      values: [{ name: 'model', data }]
    });
  } else if (state.menuActive === 6) {
    // 矢量
    const fullFileUrl = getFileUrl(result.url);
    getJsonData(result, fullFileUrl);
  }
};
onMounted(() => {
  const updateUserAssetSize = async () => {
    try {
      const res = await getUsedSize();
      store.commit('updateActiveField', {
        fields: ['userAssetSize'],
        values: [{ useSize: res.useSize, totalSize: res.totalSize }]
      });
    } catch (error) {
      console.error('获取用户资产大小失败:', error);
      // 可以根据需要在这里处理错误，比如显示提示信息给用户
    }
  };

  updateUserAssetSize();

  const addDialogMenu = store.state.active.userTree.children.find(
    (item) => item.name === 'addScene'
  );
  addDialogMenu?.children.forEach((item) => {
    state.userTree.push(item.name);
  });
});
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
      color: var(--ft-color-white) !important;
    }
  }
  .el-dialog__body {
    padding: 0;
    height: calc(100% - 45px);
    display: flex;
    .menu-background {
      height: 100%;
      background: #111318;
      color: #707174;
      .iconfont-rongliang {
        font-size: 14px;
        margin-right: 2px;
      }
      .user-asset {
        text-align: center;
        font-size: 12px;
        line-height: 2em;
      }
    }
    .el-menu {
      width: 150px;
      height: calc(100% - 2em);
      border-right: 1px solid var(--ft-color-black);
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
      color: var(--ft-color-white);
      //padding: 5px 0px;
      // background-color: #181a24;
      box-sizing: border-box;
    }
  }
}
</style>
