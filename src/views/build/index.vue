<!--
 * @Author: Su
 * @Date: 2023-10-11 14:27:48
 * @LastEditTime: 2025-11-26 11:14:03
 * @LastEditors: hebaodan 2936408361@qq.com
 * @Description:
 * @FilePath: \funcity-ide\src\views\build\index.vue
-->
<template>
  <div class="fun-container">
    <mapTop
      v-if="state.cloudData"
      ref="mapTopRef"
      :data="state.cloudData"
      @click="handleMenu"
      @start-driver="state.beginnerGuide = true"
      @proj-setting="state.showProjectSetting = true"
    />
    <div id="build-container" class="build-container flex">
      <layerDrawer
        v-model="state.stateList"
        :class="`layerDrawer vivify ${state.layerDrawer ? 'fadeInLeft' : 'fadeOutLeft'}`"
        :data="state.layers"
        :state-list="state.stateList"
        :module-id="state.id"
        @handleSort="buildMethod.getLayersRelationList()"
        @handleBtn="layerDrawerFun"
        @to-pay="state.showPayment = true"
      />
      <div id="map-container" ref="dom" class="map-container"></div>
      <rangeSelect
        v-show="!state.isSceneStatus"
        :style="{ left: state.layerDrawer ? '320px' : '20px' }"
        @click="handleRangeClick"
      />
      <mapControl :bearing="bearing" :is-show-right="state.propertyDrawer" />
      <div v-if="state.mapCenter" class="mapInfo flex flex-center">
        <div class="lot">经度：{{ state.mapCenter.center[0] }}</div>
        <div class="lat">纬度：{{ state.mapCenter.center[1] }}</div>
        <div class="pitch">俯仰角：{{ state.mapCenter.pitch.toFixed(2) }}</div>
        <div class="bearing">指北针角度：{{ round(state.mapCenter.bearing, 2) }}</div>
        <div class="bearing">层级：{{ ceil(state.mapCenter.zoom, 1) }}</div>
      </div>
      <div
        :class="`menu params manage-property vivify ${
          state.propertyDrawer ? 'fadeInRight' : 'fadeOutRight'
        }`"
      >
        <!-- 效果模板 -->
        <effectTemplate
          v-if="state.activeMenu === 'effect'"
          :state="state.cityTemplate"
          @handleEffect="handleEffect"
        />
        <!-- 全局场景设置 -->
        <el-tabs
          v-else-if="state.activeMenu === 'scene'"
          v-model="state.activeName"
          type="card"
          class="demo-tabs"
        >
          <el-tab-pane v-for="item in state.tabsData" :key="item.id" :name="item.name">
            <template #label>
              <div class="tabs-label">
                <i :class="`iconfont ${item.icon}`"></i>
                {{ item.label }}
              </div>
            </template>
            <!-- 场景效果 -->
            <EnvironmentThreeV3
              v-if="state.activeName === 'EnvironmentThree' && state.envData && isv3"
              :module-id="state.id"
              :env-data="state.envData"
              :data="state.environment"
            />
            <!-- 全局设置 -->
            <EnvironmentThree
              v-if="state.activeName === 'EnvironmentThree' && state.envData && !isv3"
              :module-id="state.id"
              :env-data="state.envData"
              :data="state.environment"
            />
            <!-- 图层设置 -->
            <environmentCom
              v-if="state.activeName === 'Environment' && state.envData && !isv3"
              :module-id="state.id"
              :env-data="state.envData"
              :data="state.maptalksMap"
            />
            <template v-if="state.activeName === 'Rendering' && state.layerConfig">
              <div class="layer-name fs-14">
                {{ state.layerConfig.name }}<br />
                <div class="sub-label">
                  v1.0.0 | {{ state.layerConfig.name }} | {{ state.layerConfig.id }}
                </div>
              </div>
              <layerConfig
                :polygon-key="state.polygonKey"
                :point-key="state.pointKey"
                :disabled="state.isSceneStatus"
                :name="state.layerConfig.name"
                @changeTemplate="handleFreeEffect"
              />
            </template>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
  <layerDialog v-if="state.showLayerDialog" v-model="state.showLayerDialog" />
  <beginnerGuide
    v-if="state.beginnerGuide"
    v-model="state.beginnerGuide"
    :steps-city-guide="state.stepsCityGuide"
    :steps-editor-guide="state.stepsEditorGuide"
    @start-driver="handleStartDriver"
    @close-driver="state.beginnerGuide = false"
  />
  <projectSetting
    v-if="state.showProjectSetting"
    v-model="state.showProjectSetting"
    :data="state.maptalksMap"
    @save-viewer="(res) => handleSaveViewer(res)"
    @save-project="(res) => buildMethod.saveProjectSetting(res)"
  />
  <paymentDialog
    v-if="state.showPayment"
    v-model="state.showPayment"
    @closeDialog="state.showPayment = false"
  />
  <interfaceDebugger
    v-model="state.showInterfaceDebugger"
    :drawer-show="state.showInterfaceDebugger"
    @closeDrawer="handleCloseDebugger"
  />
</template>

<script setup>
import { onMounted, reactive, watch, ref, onBeforeUnmount, nextTick, computed, provide } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useStore } from 'vuex';
import html2canvas from 'html2canvas';
import { snapdom } from '@zumer/snapdom';
import { ElMessage, ElMessageBox } from 'element-plus';
import layerDrawer from '@/views/build/components/layerDrawer.vue';
import layerDialog from '@/components/layer/layerDialog.vue';
import beginnerGuide from '@/components/layer/beginnerGuide.vue';
// import environmentCom from '@/views/build/components/environment.vue';
// import EnvironmentThree from '@/views/build/components/EnvironmentThree.vue';
import EnvironmentThreeV3 from '@/views/build/components/EnvironmentThreeV3.vue';
import mapTop from '@/views/build/components/mapTop.vue';
import rangeSelect from '@/views/build/components/rangeSelect.vue';
import layerConfig from '@/views/build/components/layerConfig.vue';
import mapControl from '@/views/build/components/mapControl.vue';
import effectTemplate from '@/views/build/components/effectTemplate.vue';
// eslint-disable-next-line import/no-cycle
import {
  cityScenesSave,
  getAllCityLayers,
  getLayersAdd,
  getLayersDelete,
  getAllCityLayersCopy,
  vectorUploadFile,
  getAllCityLayersEdit,
  cityScenesQueryById,
  getCityLayersRelationList,
  getCopyLayers2StateTable
} from '@/api/build';
import { cityScenePublish } from '@/api/visual';
import { cityStyleList, cityStyleChat } from '@/api/style';
import { formatDate, uuid, mergeData } from '@/utils/util';
import { downloadBase64Image, base64ToFile, exportFileJSON, registerJs } from '@/utils/file';
import { getActive, setActive } from '@/utils/auth';
import useFrontToMap from '@/hooks/useFrontToMap';
import { ceil, cloneDeep, debounce, round } from 'lodash';
import { addEventListener } from '@/funcity/core/eventHandle/eventHandle';
import {
  PointGeojsonRightOptions,
  LineGeojsonRightOptions,
  PolygonGeojsonRightOptions
} from '@/funcity/config/default';
import { getLayerDataType } from '@/funcity/config';
import { stepsEditorGuide, stepsCityGuide } from '@/option/guide';
import { layerMenu, layerList, defaultCityLayer } from '@/option/layerConfig';
import projectSetting from '@/components/layer/projectSetting.vue';
import { getRoleRight } from '@/api/login';
import { roleEquitiesMessage } from '@/option/applicationConfig';
import paymentDialog from '@/components/layer/paymentDialog.vue';
import interfaceDebugger from '@/views/build/components/interfaceDebugger/interfaceDebugger.vue';
// import * as funcityIde from '../../funcity';
import * as funcityIde from '../../v3';
import defaultStyle from '../../v3/defaultStyle';

// 全局代理的数据
const dom = ref();
const router = useRouter();
const route = useRoute();
const store = useStore();
const list = layerList;
const menu = layerMenu;
let fteApp = null;
const fte = ref(null);

const isv3 = getEnv('VITE_APP_CITY_VERSION') === '3.0';

provide('fteEditor', fte);

const state = reactive({
  isSceneStatus: false,
  layerConfig: null,
  // 当前是否新增为城市数据
  isAddCity: false,
  isAddCustom: false,
  // 添加的fun城市父级id
  addCityLayerIds: [],
  // 当前场景id
  id: null,
  // 当前场景状态ID
  activeState: null,
  // 状态数组
  stateList: [],
  // 帮助菜单状态
  dropVisible: false,
  loadingProcess: 0,
  activeOption: null,
  layerActive: '地面',
  layerDrawer: true,
  propertyDrawer: true,
  styleType: null,
  data: [],
  cloudData: null,
  activeMenu: 'scene',
  activeName: 'Environment',
  globalTabs: [
    { id: 1, label: '场景效果', name: 'EnvironmentThree', icon: 'iconfont-overseas' },
    { id: 2, label: '全局设置', name: 'Environment', icon: 'iconfont-yemianshezhi' }
  ],
  layerTabs: [{ id: 1, label: '图层设置', name: 'Rendering', icon: 'iconfont-interactive_btn' }],
  polygonKey: null,
  pointKey: null,
  tabsData: [],
  isPostProcessing: true,
  layerInfo: {},
  // 新建图层显隐
  showLayerDialog: false,
  // 新手指南显隐
  beginnerGuide: false,
  // 项目设置显隐
  showProjectSetting: false,
  // 接口调试器显隐
  showInterfaceDebugger: false,
  // 支付弹窗显隐
  showPayment: false,
  // 地图相关
  targetMap: undefined,
  envData: undefined,
  maptalksMap: {},
  environment: {},
  earthMap: {},
  layers: [],
  cityTemplate: {
    template: [
      { name: '当前选中', type: 'current', list: [] },
      {
        name: '模板库',
        type: 'system',
        list: []
      }
    ]
  },
  cityResult: undefined,
  cityStart: true,
  layersCity: defaultCityLayer,
  mapCenter: null,
  stepsEditorGuide,
  stepsCityGuide
});
// 指北针角度
const bearing = computed(() => {
  const val = state.mapCenter?.bearing || 0;
  return round(val, 2);
});
useFrontToMap();

// 新手指南
const handleStartDriver = () => {
  state.beginnerGuide = false;
};

const handleSaveViewer = (val) => {
  let mapCenter;
  window.fteEditor.communication('getMapViewer', {}, (view) => {
    if (view.log) return;
    // eslint-disable-next-line no-prototype-builtins
    if (val && val.hasOwnProperty('longitude')) {
      mapCenter = {
        center: [val.longitude, val.latitude],
        bearing: val.rotation,
        zoom: val.scalingLevels,
        pitch: Number(val.pitch)
      };
    } else {
      mapCenter = view;
    }
    state.maptalksMap.options.viewpoint.roams[0] = {
      ...state.maptalksMap.options.viewpoint.roams[0],
      ...mapCenter
    };
    const params = {
      name: 'options',
      type: 'maptalksMap',
      moduleId: state.id ?? store.state.active.sceneId,
      config: JSON.stringify({
        ...state.maptalksMap.options,
        updatedTime: formatDate()
      }),
      updatedTime: formatDate(),
      historyName: '保存默认视角',
      stateId: store.state.active.updateActiveState.tableId || 0
    };
    getAllCityLayersEdit(params);
  });
};

// funcity方法
const funcityMethod = {
  // eslint-disable-next-line sonarjs/cognitive-complexity
  init: (params) => {
    // eslint-disable-next-line no-use-before-define
    fteApp.initService({
      container: dom.value,
      jsonData: {
        params,
        baseUrl: getEnv('VITE_APP_MINIO_BASE_URL'),
        // cityResult: state.cityResult,
        cityResult: isv3 ? defaultStyle : state.cityResult,
        config: {
          // eslint-disable-next-line sonarjs/cognitive-complexity
          onloadprocess: (num) => {
            console.log(num);

            if (state.loadingProcess !== num) {
              state.loadingProcess = num;
              if (num === 1) {
                if (!isv3) {
                  const config = window.cityMgr.viewer.funcity.layersConfig;

                  if (window.earth?.earth?.effects) {
                    const nameMapping = {
                      lineArea: '流动线',
                      cloud: '云层',
                      pointArea: '点阵',
                      vec: '矢量面',
                      plane: '地球面'
                    };
                    const effectsArray = Object.entries(window.earth.earth.effects).map(
                      ([id, effect]) => {
                        const layerType = effect.type;
                        return {
                          id: parseInt(id, 10),
                          layerType,
                          rightSideOptions: effect.object?.config || effect.object?.options,
                          enable: true,
                          name: nameMapping[layerType],
                          type: 'EarthEffect',
                          tileType: 'earthEffect'
                        };
                      }
                    );
                    const funEarthLayer = config.find(
                      (item) => item.dataType === 'base' && item.name === 'fun地球'
                    );
                    if (funEarthLayer && funEarthLayer.layers) {
                      funEarthLayer.layers.push(...effectsArray);
                    }
                  }
                  const customData = state.layers.find((item) => item.dataType === 'custom');
                  if (customData && !config.find((item) => item.dataType === 'custom')) {
                    state.layers = [customData, ...config];
                  } else {
                    state.layers = config;
                  }
                  state.isAddCity = false;
                } else {
                  const { layers } = window.engine.getService('layerhandler');
                  const customLayer = layers.find((layer) => layer.dataType === 'custom');
                  const baseLayer = layers.find((layer) => layer.dataType === 'base');
                  const cityLayer = layers.find((layer) => layer.dataType === 'system');

                  if (customLayer && baseLayer && customLayer.layers) {
                    const earthLayersToMove = customLayer.layers.filter(
                      (layer) => layer.layerType === 'earthLayer'
                    );
                    if (earthLayersToMove.length > 0) {
                      if (!baseLayer.layers) {
                        baseLayer.layers = [];
                      }
                      baseLayer.layers.push(...earthLayersToMove);
                      customLayer.layers = customLayer.layers.filter(
                        (layer) => layer.layerType !== 'earthLayer'
                      );
                    }
                  }
                  state.layers = [customLayer, baseLayer, cityLayer].filter(
                    (item) => item !== undefined
                  );
                }

                window.loading.hideLoading();
                state.loadingProcess = 0;
                return;
              }
              window.loading.showLoading({ progress: round(num * 100) });
            }
          },
          showType: 'edit'
        }
      }
    });

    if (isv3) {
      state.envData = cloneDeep(params.environment);
      window.engine.onReadySignal.add(() => {
        console.log('加载完成');
        window.loading.hideLoading();
        state.loadingProcess = 0;
      });
      return window.engine;
    }
    const { funcity } = window.cityMgr.viewer;
    const { map, envManager } = funcity;
    state.envData = envManager;
    map.on('zooming zoomend', (e) => {
      state.mapCenter.zoom = e.to !== undefined ? e.to : funcity.map.getZoom();
    });
    window.cityMgr.viewer.app = funcity;
    return funcity;
  },
  resetLayerThree: (params) => {
    if (!window.cityMgr.viewer.app) return;
    const curCityLayer = params.layers.filter((item) => {
      return item.name === 'fun城市';
    })[0];
    window.cityMgr.viewer.app.resetLayerThree(curCityLayer);
  }
  // switchScene: (params) => {
  //   window.cityMgr.viewer.app.eventHandle.switchScene({
  //     environment: state.environment,
  //     maptalksMap: state.maptalksMap,
  //     layers: params.layers || state.layers
  //   });
  // }
};
const buildMethod = {
  saveScenePic: (scale = 1) => {
    const el = document.getElementById(`map-container`);
    const captureWithHtml2Canvas = () => {
      const html2canvasOptions = {
        width: 1920,
        height: document.getElementById('map-container').clientHeight,
        useCORS: true,
        allowTaint: false,
        imageTimeout: 5000,
        scale
      };
      return html2canvas(el, html2canvasOptions).then((canvas) => canvas.toDataURL('image/png'));
    };
    const options = {
      scale,
      embedFonts: true,
      captureArea: el.getBoundingClientRect(),
      quality: 1.0
    };
    try {
      return snapdom(el, options)
        .then((canvas) => canvas.toDataURL('image/png'))
        .catch(() => {
          console.warn('snapdom截图失败，回退到html2canvas');
          return captureWithHtml2Canvas();
        });
    } catch (error) {
      console.warn('snapdom不可用，使用html2canvas');
      return captureWithHtml2Canvas();
    }
  },
  saveProjectSetting: (val) => {
    cityScenesSave(
      {
        id: state.id,
        updatedTime: formatDate(),
        name: state.cloudData.name,
        autoSavePic: val.autoSavePic,
        viewSaving: val.viewSaving,
        waterMark: JSON.stringify(val.waterMark),
        stateId: store.state.active.updateActiveState.tableId || 0
      },
      false
    );
  },
  // 保存封面
  saveSceneImage: (scale) => {
    buildMethod.saveScenePic(scale).then((dataURL) => {
      const file = base64ToFile(dataURL);
      const formdata = new FormData();
      const fileParams = {
        file,
        id: state.id,
        resourceType: '1'
      };
      Object.keys(fileParams).forEach((item) => {
        formdata.append(item, fileParams[item]);
      });
      vectorUploadFile(formdata).then(async (res) => {
        const { code, result } = res.data;
        if (code !== 200) return;
        // 封面地址缓存
        await setActive('thumbnail_url', result.url);
        await cityScenesSave({
          id: state.id ?? store.state.active.sceneId,
          updatedTime: formatDate(),
          name: state.cloudData.name,
          imgUrl: result.url,
          thumbnailUrl: result.url,
          stateId: store.state.active.updateActiveState.tableId || 0
        }).then((save) => {
          if (!store.state.active.autoSavePic) {
            if (save.data.code === 200) {
              ElMessage.success('封面保存成功');
            } else {
              ElMessage.error('封面保存失败');
            }
          }
          if (store.state.active.autoSavePic) {
            buildMethod.callbackScene();
          }
        });
      });
    });
  },
  // 获取geojson图层配置数据
  getLayerConfig: (layerInfo) => {
    const { map, layerHandler } = window.cityMgr.viewer.app;
    const type = layerInfo?.data?.type || layerInfo?.type || layerInfo?.name;
    if (!map) return '地图未初始化';
    const handle = {
      TileLayer: () => {
        layerHandler.loadTiles(layerInfo);
      },
      '3DTilesLayer': () => {
        layerHandler.load3DTiles(layerInfo);
      },
      pointcloudlayer: () => {
        layerHandler.load3DTiles(layerInfo);
      },
      BimLayer: () => {
        layerHandler.load3DTiles(layerInfo);
      },
      矢量切片: () => {
        layerHandler.loadVectorTileLayer(layerInfo);
      },
      geojson: () => {
        layerHandler.loadGeojson(JSON.parse(JSON.stringify(layerInfo)), { isinit: false });
      },
      TerrainService: () => {
        layerHandler.loadTerrain(layerInfo);
      },
      ModelLayer: () => {
        layerHandler.loadModel(layerInfo);
      },
      GaussianSplatsLayer: () => {
        layerHandler.loadGussain(layerInfo);
      },
      Weather: () => {
        layerHandler.loadWeatherLayer(layerInfo);
      },
      spaceEffects: () => {
        layerHandler.loadSpaceEffectsLayer(layerInfo);
      }
    };
    if (type !== 'earthEffects') {
      handle[type]();
    }
    return type;
  },
  // 获取获取所有树列表
  initScene: (params) => {
    const funcity = funcityMethod.init(params);
    // funcity.eventEmit = eventEmitter;
    // addEventListener('sendInfo', (res) => {
    //   const labels = [...document.getElementsByClassName('node-label')];
    //   if (labels) {
    //     labels.forEach((tag) => {
    //       if (
    //         tag.innerText === res.name &&
    //         tag.id === `${res.layerId}` &&
    //         store.state.active.layerActive.id !== res.layerId
    //       ) {
    //         tag.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    //       }
    //     });
    //   }
    // });
    // 开发环境挂载
    if (import.meta.env.DEV) {
      window.map = funcity.map;
    }
    funcity.command.getMapView.execute().then((view) => {
      state.mapCenter = view;
    });

    const mapDom = document.getElementById('map-container');
    // 实时更新经纬度以及指北针角度
    mapDom.addEventListener(
      'mousemove',
      debounce(() => {
        funcity.command.getMapView.execute().then((view) => {
          state.mapCenter = view;
        });
      }, 0)
    );
  },
  // 重置fun城市效果数据
  initFuncityStyle: (data, dataType) => {
    data.forEach((item) => {
      (() => {
        if (item.layers && item.layers.length) {
          buildMethod.initFuncityStyle(item.layers);
        } else if (item.rightSideOptions) {
          // 当前为新增图层且当前不是新增图层id
          if (state.isAddCity && !state.addCityLayerIds.includes(item.id)) return;
          const result = {
            id: item.id,
            historyName: '修改图层',
            moduleId: store.state.active.sceneId,
            config: JSON.stringify({ ...item, updatedTime: formatDate() }),
            activeStatus: true,
            dataType,
            enable: item.enable,
            stateId: store.state.active.updateActiveState.tableId || 0
          };
          // 更新后台数据
          getAllCityLayersEdit(result);
        }
      })();
    });
  },
  initFuncityStyleOld: () => {
    const geoConfig = {
      polygon: PolygonGeojsonRightOptions,
      line: LineGeojsonRightOptions,
      point: PointGeojsonRightOptions
    };
    // eslint-disable-next-line sonarjs/cognitive-complexity
    state.layers.forEach((layer, index) => {
      // 我的数据
      if (layer.layers && layer.dataType === 'custom') {
        layer.layers.forEach((subLayer, subIndex) => {
          const parsedSubLayer = typeof subLayer === 'string' ? JSON.parse(subLayer) : subLayer;

          if (parsedSubLayer.dataType && geoConfig[parsedSubLayer.dataType]) {
            const newData = {
              ...parsedSubLayer,
              rightSideOptions: mergeData(
                geoConfig[parsedSubLayer.dataType],
                parsedSubLayer.rightSideOptions
              )
            };
            state.layers[index].layers[subIndex] = JSON.stringify(newData);
          }
        });
      } else if (layer.layers && layer.dataType === 'system') {
        layer.layers.forEach((subLayer, subIndex) => {
          if (subLayer.layers) {
            subLayer.layers.forEach((nestedLayer, nestedIndex) => {
              const layerType = getLayerDataType(nestedLayer);
              const updatedOptions = mergeData(
                geoConfig[layerType],
                typeof nestedLayer.rightSideOptions === 'string'
                  ? JSON.parse(nestedLayer.rightSideOptions)
                  : nestedLayer.rightSideOptions
              );
              state.layers[index].layers[subIndex].layers[nestedIndex] = {
                ...state.layers[index].layers[subIndex].layers[nestedIndex],
                rightSideOptions: updatedOptions
                  ? JSON.stringify(updatedOptions)
                  : nestedLayer.rightSideOptions
              };
            });
          }
        });
      }
    });
  },
  // 重置layers数据
  resetLayers: (res, showLoading = false) => {
    const typeMapping = {
      system: 'geojson',
      building: 'polygon',
      greenspace: 'polygon',
      water: 'polygon',
      motorway: 'line',
      nationalroad: 'line',
      provincialroad: 'line'
    };
    // eslint-disable-next-line sonarjs/cognitive-complexity
    const layers = res.map((item) => {
      const layerItem = item;
      if (item.name === 'fun城市') {
        layerItem.layers = item.layers.map((layer) => {
          if (layer.layers) {
            const layerData = layer.layers.filter((data) => state.layersCity.includes(data.name));
            return {
              ...layer,
              layers: layerData.map((key) => {
                return {
                  ...key,
                  type: showLoading ? typeMapping[key.dataType] || key.type : key.type,
                  dataType: showLoading ? typeMapping[key.type] || key.type : key.dataType
                };
              })
            };
          }
          return layer;
        });
      }
      return { ...layerItem, code: list[item.name] };
    });

    buildMethod.initFuncityStyleOld();
    console.log('重置fun城市效果数据', layers);
    return layers;
  },
  /**
   * @method 处理状态新增
   * @param sourceId Array 被复制的图层ID集合
   * @param sourceTableId 被复制的状态ID
   * @param targetTableId Array 粘贴的状态ID集合
   * */
  initStateLayers: () => {
    if (state.stateList.length > 1) {
      state.isAddCity = false;
      state.isAddCustom = false;
      const targetTableId = state.stateList
        .map((item) => item.tableId)
        .filter((item) => item !== 0);
      getCopyLayers2StateTable({
        sourceId: state.addCityLayerIds,
        sourceTableId: 0,
        targetTableId
      }).then((res) => {
        const { code } = res.data;
        if (code === 200) {
          state.addCityLayerIds = [];
        } else {
          ElMessage.error('复制状态失败, 请联系管理员!');
        }
      });
    }
    // 避免初次进入状态时多复制一次图层
    // state.isAddCustom = false;
  },
  // 保存新增数据id
  addCityLayerIds: (layers) => {
    const newLayerIds = new Set(); // 使用Set避免重复id
    layers.forEach((item) => {
      item?.layers?.forEach((subItem) => {
        // 判断数据类型，如果是字符串转换为对象
        if (typeof subItem === 'string') {
          try {
            // eslint-disable-next-line no-param-reassign
            subItem = JSON.parse(subItem);
          } catch (error) {
            console.error('解析失败:', error);
            return; // 如果解析失败，跳过当前subItem
          }
        }
        if (state.addCityLayerIds.includes(subItem.id)) {
          newLayerIds.add(subItem.id); // 使用Set存储id
          subItem.layers?.forEach((nestedItem) => {
            if (state.layersCity.includes(nestedItem.name)) {
              newLayerIds.add(nestedItem.id);
            }
          });
        }
      });
    });
    state.addCityLayerIds = Array.from(newLayerIds); // 将Set转换回数组
  },
  /**
   * @method 初始化左侧树数据
   * @param moduleId 场景id
   * @param callback 回调函数
   * @param assignment 是否赋值layers数据
   * */
  // eslint-disable-next-line sonarjs/cognitive-complexity
  initLeftTree: (moduleId, callback, assignment = false, showLoading = false) => {
    if (!moduleId) return;
    let layers = [];
    getAllCityLayers(moduleId, state.activeState, showLoading)
      .then((res) => {
        const { code, result } = res.data;
        if (code !== 200) return;
        if (!result.environment || !result.maptalksMap) {
          window.loading.hideLoading();
          ElMessage.error('获取场景数据失败, 请联系管理员!');
          router.push('/404');
          return;
        }
        if (result.layers.length === 0) window.loading.hideLoading();
        const params = result;
        if (!result.environment && !result.maptalksMap) return;
        const { options } = params.maptalksMap;
        const curoptions = options ? JSON.parse(options) : {};
        if (state.isAddCity || state.isAddCustom) {
          // 单独处理图层新增
          // 1.提取新增图层的ID,用于同步状态
          // 2.更新state.layers
          layers = buildMethod.resetLayers(params.layers);
          buildMethod.addCityLayerIds(layers);
        } else {
          Object.keys(params).forEach((item) => {
            if (item === 'environment' && !params[item].ambient) {
              const updateLayers = [
                {
                  name: 'ambient',
                  type: 'environment',
                  historyName: '更新environment-ambient',
                  config: { HDR: curoptions.ambient.HDR }
                },
                {
                  name: 'skyBox',
                  type: 'environment',
                  historyName: '更新environment-skyBox',
                  config: curoptions.skyBox
                }
              ];
              updateLayers.forEach((updateItem) => {
                buildMethod.cityLayersEdit(updateItem);
              });
              params[item].ambient = JSON.stringify({
                HDR: curoptions.ambient.HDR
              });
            }
            if (item === 'layers' && state?.layers.length === 0) {
              layers = buildMethod.resetLayers(params[item], showLoading);
            } else state[item] = params[item];
            try {
              Object.keys(params[item]).forEach((subItem) => {
                params[item][subItem] = JSON.parse(params[item][subItem]);
              });
            } catch (err) {
              params[item] = [];
            }
          });
        }
      })
      .then(() => {
        if (assignment) state.layers = layers;
        if (callback) {
          callback({
            environment: state.environment,
            maptalksMap: state.maptalksMap,
            layers
          });
        }

        // 更新场景状态图层
        if (state.isAddCity) buildMethod.initStateLayers();
      });
  },
  // eslint-disable-next-line sonarjs/cognitive-complexity
  layersAdd: (config, type = 'custom') => {
    const userInfo = getActive('userInfo');
    // 清空状态复制id
    state.addCityLayerIds = [];
    const custom = {
      name: menu[config.name],
      historyName: '新增图层',
      type: 'layers',
      userId: userInfo.id,
      moduleId: state.id,
      config: JSON.stringify({ ...config.data, id: uuid() }),
      versionCode: 1,
      activeStatus: true,
      dataType: 'custom'
    };
    const params = type === 'custom' ? custom : config;
    // 新增图层
    getLayersAdd({ ...params, stateId: store.state.active.updateActiveState.tableId || 0 })
      .then((res) => {
        const { code, result } = res.data;
        if (code !== 200) {
          ElMessage.error('此区域暂无数据');
          return false;
        }
        state.layerInfo = JSON.parse(result.config);
        // 当前为新增fun城市图层，保存当前新增图层父级id，方便下一步收集集合在状态复制中使用
        state.addCityLayerIds = state.isAddCity ? result.layerIds : [result.id];
        // 区分我的数据以及fun城市数据 我的数据直接插入到树中 fun城市由于仅返回当前新增区域id不包含配置，需要重新更新左侧树接口获取配置
        if (state.isAddCity) buildMethod.initLeftTree(state.id, buildMethod.addCityLayers);
        else {
          if (!state.layers.find((item) => item.name === '我的数据')) {
            // 往首位插入我的数据
            state.layers.unshift({
              name: '我的数据',
              code: 1,
              layers: [],
              enable: true,
              dataType: 'custom'
            });
          }
          const customLayerConfig = {
            ...JSON.parse(result.config),
            index: `0-${state.layers[0].layers.length}`
          };
          state.layers[0].layers.push(customLayerConfig);
          store.commit('updateActiveField', {
            fields: ['layersAdd'],
            values: [customLayerConfig.id]
          });
          buildMethod.initStateLayers();
        }
        // 通知更新历史记录
        store.commit('updateActiveField', {
          fields: ['change'],
          values: [new Date().getTime()]
        });
        return code;
      })
      .then((code) => {
        if (code !== 200) return;
        if (!state.layerInfo) return;
        buildMethod.getLayerConfig(state.layerInfo);
        state.showLayerDialog = false;
      });
  },
  // 删除图层
  removeLayer: async (selected) => {
    if (selected.tileType === 'baseMap' && selected.name === '底图') {
      ElMessage.error('底图图层不能删除');
      return;
    }
    try {
      await ElMessageBox.confirm(`确认删除【${selected.name}】图层？`, '提示', {
        cancelButtonText: '返回',
        confirmButtonText: '删除',
        type: 'warning'
      });

      const res = await getLayersDelete({
        id: selected.id,
        historyName: '删除图层',
        moduleId: state.id,
        stateId: store.state.active.updateActiveState.tableId || 0
      });

      if (res.data.code !== 200) {
        ElMessage.error('删除图层失败');
        return;
      }

      // 重置清空当前选中图层
      store.commit('updateActiveField', {
        fields: ['layerActive', 'layerRemove'],
        values: ['', selected]
      });

      window.cityMgr.viewer.app.removeLayer(selected);

      state.layers = state.layers.reduce((acc, item) => {
        // eslint-disable-next-line no-param-reassign
        item.layers = item.layers.filter((subItem) => {
          if (typeof subItem === 'string') {
            // eslint-disable-next-line no-param-reassign
            subItem = JSON.parse(subItem);
          }
          return subItem.id !== selected.id;
        });

        if (item.layers.length > 0) {
          acc.push(item);
        }
        return acc;
      }, []);
    } catch (error) {
      console.error('删除图层出现错误:', error);
    }
  },

  cityLayersEdit: (params) => {
    const { updateActiveState } = store.state.active;
    getAllCityLayersEdit({
      name: params.name,
      type: params.type,
      moduleId: store.state.active.sceneId,
      config: JSON.stringify(params.config),
      updatedTime: formatDate(),
      historyName: params.historyName,
      stateId: updateActiveState?.tableId || 0
    });
  },
  // 获取效果模板列表
  getEffectList: (callback) => {
    const params = { size: 100, current: 1 };

    return cityStyleList(params)
      .then((res) => {
        const { code, result } = res.data;
        if (code !== 200) {
          ElMessage.error('获取效果模板列表失败');
          return Promise.reject(new Error('获取效果模板列表失败'));
        }

        const styleList = result.records.map((v) => ({
          ...v,
          isDefault: String(v.id) === store.state.active.styleType
        }));

        state.cityTemplate.template[0].list = styleList.filter((item) => item.isDefault);
        state.cityTemplate.template[1].list = styleList;

        if (state.cityStart && state.cityTemplate.template[0].list.length > 0) {
          return callback(state.cityTemplate.template[0].list[0]);
        }

        return Promise.resolve();
      })
      .catch((error) => {
        console.error('Error in getEffectList:', error);
        return Promise.reject(error);
      });
  },
  // 新增城市图层
  addCityLayers: (params) => {
    try {
      if (!window.cityMgr.viewer.app) {
        console.error('Funcity未初始化');
        return;
      }
      // 判断当前params是对象还是数组，直接获取fun城市图层
      const curCityLayer = params?.layers.find((item) => item.name === 'fun城市');
      if (!curCityLayer) {
        console.warn('未找到fun城市图层');
        return;
      }
      const layers = window.cityMgr.viewer.app.addCityLayers(curCityLayer);
      // 更新layers数据
      buildMethod.initFuncityStyle(layers, 'system');
      store.commit('updateActiveField', {
        fields: ['layersAdd'],
        values: [state.addCityLayerIds[1]]
      });
    } catch (error) {
      console.error('添加城市图层出现错误:', error);
    }
  },
  // 获取城市效果模板数据、更新图层配置数据
  getCityStyle: (val, type) => {
    // eslint-disable-next-line sonarjs/cognitive-complexity
    return new Promise((resolve) => {
      cityStyleChat(val?.id || 1).then((res) => {
        const { code, result } = res.data;
        if (code !== 200 || !result) return;
        state.cityResult = JSON.parse(result.mapJson);
        store.commit('updateActiveField', {
          fields: ['needRole'],
          values: [result.needRole]
        });
        if (window.cityMgr.viewer.app && window.cityMgr.viewer.app.map) {
          window.cityMgr.viewer.app.switchStyle(state, state.layers, state.cityResult, () => {
            state.layers.forEach((item) => {
              if (item.name !== '我的数据' && item.layers.length > 0) {
                // 更新layers数据
                buildMethod.initFuncityStyle(
                  item.layers,
                  item.name === 'fun地球' ? 'base' : 'system'
                );
              }
            });
            // TODO 更新 全局设置
            buildMethod.cityLayersEdit({
              name: 'options',
              type: 'maptalksMap',
              config: state.maptalksMap.options,
              historyName: '更新maptalksMap'
            });
            Object.keys(state.environment).forEach((item) => {
              buildMethod.cityLayersEdit({
                name: item,
                type: 'environment',
                config: state.environment[item],
                historyName: '更新environment'
              });
            });
            // 更新后台模板选中id
            cityScenesSave({
              id: state.id,
              updatedTime: formatDate(),
              name: state.cloudData.name,
              styleType: Number(store.state.active.styleType),
              stateId: store.state.active.updateActiveState.tableId
            }).then(() => {
              buildMethod.getLayersRelationList(type);
            });
          });
        }
        resolve();
        state.cityStart = false;
      });
    });
  },
  // 查询场景表
  getSceneInfo() {
    cityScenesQueryById(state.id)
      .then((res) => {
        const { code, result } = res.data;
        if (code !== 200) return;
        state.cloudData = result;
        window.localStorage.setItem('historyCreatTime', result.createdTime);
        store.commit('updateActiveField', {
          fields: ['styleType'],
          values: [result.styleType]
        });
        store.commit('updateActiveField', {
          fields: ['autoSavePic'],
          values: result.autoSavePic ?? true
        });
        store.commit('updateActiveField', {
          fields: ['viewSaving'],
          values: result.viewSaving ?? true
        });
        store.commit('updateActiveField', {
          fields: ['waterMark'],
          values: JSON.parse(result.waterMark) ?? {
            show: true,
            fontStyle: 'normal', // 斜体
            fontWeight: 'normal', // 加粗
            width: 400,
            height: 200,
            rotate: -30,
            contentType: 'text',
            content: 'Frontop凡拓数创',
            globalAlpha: 0.2, // 透明度
            textType: 'fill',
            lineHeight: 30,
            fontSize: '30px',
            fontFamily: 'sans-serif',
            fontColor: '#646464',
            textAlign: 'center'
          }
        });
      })
      .then(() => {
        // 获取效果模板列表
        buildMethod.getEffectList(buildMethod.getCityStyle).then(() => {
          buildMethod.initLeftTree(state.id, buildMethod.initScene);
        });
      });
  },
  // 获取状态列表
  getLayersRelationList(type = true) {
    if (!type) return;
    getCityLayersRelationList(state.id).then((res) => {
      try {
        const { code, result } = res.data;

        if (code !== 200) return;
        store.commit('updateActiveField', {
          fields: ['updateActiveState'],
          values: [result[0]]
        });

        state.stateList = result;
        state.activeState = result.length > 0 ? result[0].tableId : 0;
        if (type && state.id) {
          buildMethod.getSceneInfo(type);
        }
      } catch {
        console.log('获取状态列表失败');
      }
    });
  },
  // 退出场景
  callbackScene() {
    // 如果通过BI页面进入 限制仅能访问编辑页
    store.commit('updateActiveField', {
      fields: ['layerActive'],
      values: ['']
    });
    // 退出场景时更新时间
    cityScenesSave({
      id: state.id,
      updatedTime: formatDate(),
      name: state.cloudData.name,
      styleType: Number(store.state.active.styleType),
      stateId: store.state.active.updateActiveState.tableId
    }).then((res) => {
      if (res.data.code === 200) {
        // 2024/02/22 修改 默认跳转回city列表页
        router.push({ path: '/display' });
        sessionStorage.removeItem('routePath');
      }
    });
  },
  // 导至大屏
  exportToScrene() {
    const { status, id } = state.cloudData;
    if (status) {
      window.open(`${getEnv('VITE_APP_BI_BASE_URL')}/display`, '_blank');
    } else {
      cityScenePublish(id, true).then((res) => {
        const { code } = res.data;
        if (code === 200) {
          window.open(`${getEnv('VITE_APP_BI_BASE_URL')}/display`, '_blank');
        } else {
          ElMessage.error(res.data.message);
        }
      });
    }
  }
};
// 切换免费效果模板
const handleFreeEffect = () => {
  store.commit('updateActiveField', {
    fields: ['styleType'],
    values: [1]
  });
  buildMethod.getCityStyle({ id: 1 }, false);
  state.cityTemplate.template[0].list = [
    {
      createdBy: null,
      createdTime: null,
      updatedBy: null,
      updatedTime: null,
      id: 1,
      userId: null,
      name: '写实',
      code: null,
      picPath: 'version-test/cityScene/1407969133/d549fa45-4f4c-402e-866b-18466b6ec6c9.png',
      version: null,
      sortNo: null,
      mapJson: null,
      mapBundleJson: null,
      needRole: 'free',
      level: null,
      isPersonal: null,
      isDefault: true,
      orderNum: null
    }
  ];
};

// eslint-disable-next-line sonarjs/cognitive-complexity
const handleMenu = async (params) => {
  if (state.isSceneStatus) state.isSceneStatus = false;
  let userRole = null;
  let notPurchaseArea = null;
  switch (params.label) {
    case '左侧栏':
      state.layerDrawer = params.active;
      break;
    case '右侧栏':
      state.propertyDrawer = params.active;
      break;
    case '导出图片':
      buildMethod.saveScenePic().then((res) => {
        downloadBase64Image(res, `${state.id}.png`);
      });
      break;
    case '保存缩略图':
      buildMethod.saveSceneImage(0.2);
      break;
    case '导入场景':
      break;
    case '返回场景':
      break;
    case '退出场景':
      // 1.自动保存缩略图退出 2.自动保存视角退出 3.直接退出
      if (store.state.active.viewSaving) handleSaveViewer();
      if (store.state.active.autoSavePic) {
        buildMethod.saveSceneImage(0.2);
      } else {
        buildMethod.callbackScene();
      }
      break;
    case '预览':
      if (store.state.active.viewSaving) handleSaveViewer();
      window.open(`${getEnv('VITE_APP_PUBLIC_PATH')}cityView/${state.id}`, '_blank');
      break;
    case '导至大屏':
      notPurchaseArea = state.layers.filter((item) => item.name === 'fun城市');
      if (notPurchaseArea.length !== 0 && notPurchaseArea[0].notPurchaseCityArea.length > 0) {
        state.showPayment = true;
      } else {
        getRoleRight().then((res) => {
          const { result, code, message } = res.data;
          if (code === 200) {
            store.commit('updateActiveField', {
              fields: ['infoByApplication'],
              values: [result]
            });
          } else {
            ElMessage.error(message);
          }
        });
        userRole = store.state.active.infoByApplication.userInfo.roleAuthorizationList.find(
          (item) => item.applicationCode === 'City'
        );
        if (userRole && userRole.roleName === '免费版' && store.state.active.needRole === 'vip') {
          roleEquitiesMessage(
            {
              msg: '场景中应用了VIP效果模版，该功能无法使用',
              btn: '获取VIP权限',
              cancelBtn: '切换免费效果模版'
            },
            () => {
              handleFreeEffect();
            }
          );
        } else {
          if (store.state.active.viewSaving) handleSaveViewer();
          buildMethod.exportToScrene();
        }
      }
      break;
    case '效果模板':
      state.activeMenu = state.activeMenu === 'effect' ? 'scene' : 'effect';
      break;
    case '接口调试器':
      state.showInterfaceDebugger = !state.showInterfaceDebugger;
      break;
    case '导出场景':
      exportFileJSON(
        {
          environment: state.environment,
          layers: state.layers,
          maptalksMap: state.maptalksMap
        },
        `${state.id}.json`
      );
      break;
    // case '场景状态':
    //   state.isSceneStatus = params.active;
    //   state.activeMenu = 'scene';
    //   break;
    case '帮助':
      state.activeMenu = 'scene';
      break;
    default:
      ElMessage.warning('正在开发中...');
      break;
  }
};

// 切换城市模板
const handleEffect = (params) => {
  ElMessageBox.confirm('当前城市场景中，部分图层效果、全局效果将被替换，是否继续？', '提示', {
    confirmButtonText: '确认应用模板',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      buildMethod.getCityStyle(params, false);
      store.commit('updateActiveField', {
        fields: ['styleType'],
        values: [params.id]
      });
      state.cityTemplate.template[0].list = [params];
    })
    .catch((e) => {
      console.log('%c [ e ]-354', 'font-size:13px; background:#3113aa; color:#7557ee;', e);
    });
};

const layerDrawerFun = (params) => {
  const { layerActive } = store.state.active;
  // if (!selected && params.title === '删除图层') return;
  switch (params.title) {
    case '复制':
      if (!layerActive) {
        ElMessage.warning('请选中需要复制的图层!');
      } else if (layerActive.type === 'TileLayer') {
        ElMessage.warning('当前图层不可复制!');
      } else {
        const { tableId } = store.state.active.updateActiveState;
        // 过滤掉tableId
        const tableIdArr = state.stateList.map((item) => item.tableId);
        tableIdArr.splice(tableIdArr.indexOf(tableId), 1);
        getAllCityLayersCopy(layerActive.id, tableIdArr || [], tableId).then((res) => {
          const { code, result } = res.data;
          if (code !== 200) return;
          const customLayerConfig = {
            ...JSON.parse(result.config),
            index: `0-${state.layers[0].layers.length}`
          };
          state.layers[0].layers.push(customLayerConfig);
          store.commit('updateActiveField', {
            fields: ['layersAdd'],
            values: [customLayerConfig.id]
          });
          // 重设数据类型
          buildMethod.getLayerConfig(customLayerConfig);
        });
      }
      break;
    case '添加':
      state.showLayerDialog = true;
      break;
    case '置顶':
    case '置底':
      if (!layerActive) {
        ElMessage.warning('请选择需要操作的图层!');
        return;
      }
      store.commit('updateActiveField', {
        fields: ['layerPosition'],
        values: [{ ...params, tiem: new Date().getTime() }]
      });
      // setLayerPosition(params);
      break;
    case '删除图层':
      if (!layerActive) {
        ElMessage.warning('请选中需要删除的图层!');
        return;
      }
      buildMethod.removeLayer(layerActive);
      break;
    default:
      break;
  }
};
// fun城市弹窗点击事件--添加图层
const handleRangeClick = (params) => {
  const userInfo = getActive('userInfo');
  const result = {
    name: 'fun城市',
    historyName: '新增区域数据',
    userId: userInfo.id,
    moduleId: state.id,
    versionCode: 1,
    activeStatus: true,
    dataType: 'system',
    // 风格类型 后续使用动态参数
    styleCode: Number(store.state.active.styleType),
    ...params
  };
  state.isAddCity = true;
  state.isAddCustom = false;
  buildMethod.layersAdd(result, 'system');
};
/**
 * 监听获取新建图层数据
 */
watch(
  () => store.state.active.layerInfo,
  (n) => {
    state.layerInfo = n;
    state.isAddCity = false;
    state.isAddCustom = true;
    if (n.data.type === 'earthEffects') {
      const data = {
        name: n.data.effectsType,
        historyName: '新增图层',
        type: 'layers',
        userId: getActive('userInfo').id,
        moduleId: state.id,
        config: JSON.stringify({ ...n.data, id: uuid() }),
        versionCode: 1,
        activeStatus: true,
        dataType: 'base'
      };
      buildMethod.layersAdd(data, 'base');
    } else buildMethod.layersAdd(n);
  },
  { deep: true }
);
// 监听状态切换
// watch(
//   () => store.state.active.updateActiveState,
//   (n) => {
//     // 避免初始化状态时触发
//     if (n.tableId === state.activeState) return;
//     state.activeState = n.tableId;
//     // 切换状态 初始化场景tabs
//     state.tabsData = state.globalTabs;
//     state.activeName = state.tabsData[0].name;
//     state.layers = [];
//     buildMethod.initLeftTree(state.id, funcityMethod.switchScene, true, true);
//   },
//   { deep: true }
// );

// 监听当前图层选中
watch(
  () => store.state.active.layerActive,
  (n) => {
    state.layerConfig = n || null;
    state.tabsData = n ? state.layerTabs : state.globalTabs;
    state.activeName = state.tabsData[0].name;
    if (n) {
      state.activeMenu = 'scene';
    }
  },
  { immediate: true, deep: true }
);
// watch(
//   () => state.envData?.skyType,
//   (n) => {
//     if (n) state.environment.skyType = n;
//   }
// );

const mapTopRef = ref(null);

onMounted(() => {
  window.loading.showLoading({ progress: round(0.1) });
  window.funcityIde = funcityIde;
  window.ftthree = funcityIde.ftthree;
  // eslint-disable-next-line no-undef
  registerJs(`${getEnv('VITE_APP_PUBLIC_PATH')}cdn/map/fteApp.js`)
    .then(() => {
      fteApp = new window.fteApp.App('city');
      fte.value = fteApp;
      window.fteEditor = fteApp;
      // eslint-disable-next-line sonarjs/no-identical-functions
      nextTick(async () => {
        // 保存当前场景id
        state.id = Number(route.params.id);
        buildMethod.getLayersRelationList();
        store.commit('updateActiveField', {
          fields: ['sceneId'],
          values: state.id
        });

        // eslint-disable-next-line sonarjs/no-identical-functions
        addEventListener('sendDataProps', (res) => {
          if (!res.dataType) return;
          state[`${res.dataType}Key`] = Object.values(res.dataProps).map((item) => ({
            label: item,
            value: item
          }));
        });
        // eslint-disable-next-line sonarjs/no-identical-functions
        addEventListener('openGuide', (payload) => {
          switch (payload) {
            case 'cityGuide':
              state.beginnerGuide = true;
              break;
            case 'editorGuide':
              localStorage.setItem(
                'showGuide',
                JSON.stringify({ addCityGuide: true, editorGuide: true })
              );
              window.cityGuideDriver?.setSteps(state.stepsEditorGuide);
              window.cityGuideDriver?.drive();
              break;
            default:
              console.log('Unknown payload value:', payload);
              break;
          }
        });
      });
    })
    .catch((err) => {
      console.log(err);
      // this.$message.error('js注册失败');
    });
});
onBeforeUnmount(() => {
  state.id = null;
  if (window.cityMgr.viewer.app) {
    // window.cityMgr.viewer.app.remove();
    localStorage.removeItem('thumbnail_url');
  }
  window.loading.hideLoading();
});

const handleCloseDebugger = ({ closeMenu }) => {
  state.showInterfaceDebugger = false;
  if (closeMenu && mapTopRef.value) {
    mapTopRef.value.resetActiveHead();
    mapTopRef.value.updateRightMenuActive();
    state.propertyDrawer = true;
  }
  // 重载FunCity
  window.fteEditor.communication('reloadCity');
};
</script>

<style lang="scss" scoped>
.fun-container {
  background-color: #181a24;
  width: 100%;
  height: 100%;
  .layer-name {
    margin-bottom: 14px;
    text-align: left;
    padding-left: 16px;
    font-size: 12px;
    color: var(--ft-color-white);
    .sub-label {
      color: #666666;
      margin-top: 8px;
      white-space: nowrap;
      font-size: 12px;
    }
  }
}
.build-container {
  width: 100%;
  height: calc(100% - 60px);
  position: relative;
  .layerDrawer {
    position: fixed;
    top: 60px;
    left: 0px;
    width: 300px;
    height: calc(100% - 60px);
    background: #232630;
  }
  .map-container {
    width: 100%;
    height: 100%;
  }
  .manage-property {
    width: 340px;
    height: 100%;
    overflow: hidden;
    color: #b4b7c1;
    background: #232630;
    border-left: 1px solid var(--ft-color-black);
    position: absolute;
    right: 0;
    :deep(.el-tabs) {
      border: none;
      width: 100%;
      height: 100%;
      .el-tabs__header {
        width: 100%;
        display: flex;
        border: none;
        .el-tabs__nav {
          border: none !important;
        }
        .el-tabs__item {
          flex-grow: 1;
          border: none !important;
          color: var(--ft-color-white);
          background-color: #383b47;
          &.is-active {
            background: var(--system-linear-color);
          }
        }
        .el-tabs__nav,
        .el-tabs__nav-wrap {
          width: 100%;
        }
      }
      .tabs-label {
        i {
          margin-right: 5px;
        }
      }
    }
    .collapse-item {
      padding: 0 10px;
      font-size: 14px;
      justify-content: space-between;
    }
  }
  :deep(.el-tabs) {
    .el-tabs__content {
      height: calc(100% - 55px);
      .el-tab-pane {
        height: 100%;
      }
      .el-collapse-item {
        position: relative;
      }
    }
  }
  #pane-Rendering {
    :deep(.el-collapse) {
      overflow: auto;
      height: calc(100% - 21px);
      min-height: 40px;
    }
  }
}
.mapInfo {
  position: fixed;
  bottom: 0;
  padding: 5px 10px;
  color: #fbfbfb;
  font-size: 12px;
  overflow: visible;
  left: 50%;
  transform: translateX(-50%);
  background: #101314;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  div {
    padding-right: 20px;
  }
}
.follow-text {
  position: fixed;
  pointer-events: none;
  user-select: none;
  z-index: 9999;
  padding: 2px 4px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 4px;
  font-size: 14px;
  transition: opacity 0.3s;
  opacity: 1;
}
</style>
