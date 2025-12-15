<!--
 * @Author: Su
 * @Date: 2023-10-31 14:20:50
 * @LastEditTime: 2024-09-05 16:16:28
 * @LastEditors: chris.c Chris.C@frontop.cn
 * @Description: 场景设置
 * @FilePath: \funcity-ide\src\views\build\components\EnvironmentThree.vue
-->
<template>
  <el-tabs v-model="state.sceneActiveTabs">
    <ft-collapse-item
      title="灯光"
      :is-series-tabs="true"
      type="dataSeries"
      @handleSeries="handleLights"
    >
      <ft-series-tabs
        ref="lightSeriesTabs"
        :option="state.lightsTabsName"
        @tabClick="handleLightTabClick"
        @change="state.lightsTabs = $event"
      />
      <template v-if="state.lights.length">
        <div v-for="(item, index) in state.lightsTabsName" :key="index" class="light-list">
          <template v-if="state.lightsTabs === item">
            <el-form-item label="启用">
              <el-checkbox
                v-model="state.lights[index].show"
                @change="handleChange('lights', 'show', state.lights[index], `灯光-启用状态`)"
              ></el-checkbox>
            </el-form-item>
            <el-form-item
              v-if="['spotLight', 'directionalLight'].includes(state.lights[index].type)"
              label="开启辅助"
            >
              <el-checkbox
                v-model="state.lights[index].isHelper"
                @change="handleChange('lights', 'isHelper', state.lights[index], `灯光-开启辅助`)"
              ></el-checkbox>
            </el-form-item>
            <el-form-item label="类型">
              <ft-select
                v-model="state.lights[index].type"
                :dic="lightType"
                @change="handleChange('lights', 'type', state.lights[index], `灯光-类型`)"
              ></ft-select>
            </el-form-item>
            <el-form-item label="强度">
              <ft-slider-input
                v-model="state.lights[index].intensity"
                :min="0"
                :max="state.lights[index].type === 'spotLight' ? 5000000 : 50"
                :step="0.1"
                type="input"
                show-input
                @change="handleChange('lights', 'intensity', state.lights[index], `灯光-强度`)"
              >
              </ft-slider-input>
            </el-form-item>
            <template v-if="state.lights[index].type === 'hemiLight'">
              <el-form-item label="天空颜色">
                <ft-color-picker
                  v-model="state.lights[index].skyColor"
                  format="rgb"
                  show-input
                  @change="handleChange('lights', 'skyColor', state.lights[index], `灯光-天空颜色`)"
                />
              </el-form-item>
              <el-form-item label="地面颜色">
                <ft-color-picker
                  v-model="state.lights[index].groundColor"
                  format="rgb"
                  show-input
                  @change="
                    handleChange('lights', 'groundColor', state.lights[index], `灯光-地面颜色`)
                  "
                />
              </el-form-item>
            </template>
            <el-form-item v-else label="颜色">
              <ft-color-picker
                v-model="state.lights[index].color"
                format="rgb"
                show-input
                @change="handleChange('lights', 'color', state.lights[index], `灯光-颜色`)"
              />
            </el-form-item>
            <template v-if="!['ambientLight', 'hemiLight'].includes(state.lights[index].type)">
              <el-form-item label="距离">
                <ft-input
                  v-model="state.lights[index].distance"
                  type="number"
                  :controls="false"
                  @change="handleChange('lights', 'distance', state.lights[index], `灯光-距离`)"
                ></ft-input>
              </el-form-item>
              <template v-if="state.lights[index].type === 'directionalLight'">
                <el-form-item label="旋转角">
                  <ft-slider-input
                    v-model="state.lights[index].rotateY"
                    :min="-180"
                    :max="180"
                    show-input
                    @change="handleChange('lights', 'rotateY', state.lights[index], `灯光-旋转角`)"
                  >
                  </ft-slider-input>
                </el-form-item>
                <el-form-item label="俯仰角">
                  <ft-slider-input
                    v-model="state.lights[index].rotateX"
                    :min="-90"
                    :max="90"
                    show-input
                    @change="handleChange('lights', 'rotateX', state.lights[index], `灯光-俯仰角`)"
                  >
                  </ft-slider-input>
                </el-form-item>
              </template>
              <template v-if="state.lights[index].type === 'spotLight'">
                <el-form-item label="最大范围">
                  <ft-slider-input
                    v-model="state.lights[index].angle"
                    :min="0"
                    :max="90"
                    show-input
                    @change="handleChange('lights', 'angle', state.lights[index], `灯光-最大范围`)"
                  >
                  </ft-slider-input>
                </el-form-item>
              </template>
              <template v-if="['pointLight', 'spotLight'].includes(state.lights[index].type)">
                <ft-collapse-item name="起点位置" title="起点位置">
                  <el-form-item v-for="(value, i) in state.positionLabel" :key="i" :label="value">
                    <div class="flex flex-center-between">
                      <ft-input
                        v-model="state.lights[index].position[i]"
                        type="number"
                        :controls="false"
                        show-input
                        @change="
                          handleChange(
                            'lights',
                            'position',
                            state.lights[index],
                            `灯光-起点位置${state.positionLabel[i]}`
                          )
                        "
                      />
                    </div>
                  </el-form-item>
                </ft-collapse-item>
              </template>
              <template v-if="state.lights[index].type !== 'pointLight'">
                <ft-collapse-item name="焦点位置" title="焦点位置">
                  <el-form-item v-for="(value, i) in state.positionLabel" :key="i" :label="value">
                    <ft-input
                      v-model="state.lights[index].target[i]"
                      type="number"
                      :controls="false"
                      show-input
                      @change="
                        handleChange(
                          'lights',
                          'target',
                          state.lights[index],
                          `灯光-焦点位置${value}`
                        )
                      "
                    />
                  </el-form-item>
                </ft-collapse-item>
              </template>
              <template v-if="state.lights[index].type === 'pointLight'">
                <el-form-item label="跟随相机">
                  <el-checkbox
                    v-model="state.lights[index].isFllowCamera"
                    @change="
                      handleChange('lights', 'isFllowCamera', state.lights[index], `灯光-跟随相机`)
                    "
                  ></el-checkbox>
                </el-form-item>
              </template>
              <div class="second_collapse">
                <ft-collapse-item
                  v-model:disabled="state.lights[index].isCastShadow"
                  title="阴影"
                  :is-disabled="true"
                  switch-show
                  @change="handleChange('lights', 'isCastShadow', state.lights[index], `灯光-阴影`)"
                >
                  <el-form-item
                    v-if="state.lights[index].type === 'directionalLight'"
                    label="范围尺寸"
                  >
                    <ft-input
                      v-model="state.lights[index].shadowArea"
                      type="number"
                      :controls="false"
                      @change="
                        handleChange('lights', 'shadowArea', state.lights[index], `灯光-范围尺寸`)
                      "
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="偏移">
                    <ft-input
                      v-model="state.lights[index].bias"
                      type="number"
                      :controls="false"
                      @change="handleChange('lights', 'bias', state.lights[index], `灯光-偏移`)"
                    ></ft-input>
                  </el-form-item>
                  <el-form-item label="质量">
                    <ft-select
                      v-model="state.lights[index].mapSize"
                      :dic="mapSize"
                      @change="handleChange('lights', 'mapSize', state.lights[index], `灯光-质量`)"
                    />
                  </el-form-item>
                  <template v-if="state.lights[index].type === 'spotLight'">
                    <el-form-item label="聚焦">
                      <ft-input
                        v-model="state.lights[index].focus"
                        type="number"
                        :controls="false"
                        @change="handleChange('lights', 'focus', state.lights[index], `灯光-聚焦`)"
                      ></ft-input>
                    </el-form-item>
                  </template>
                  <el-form-item label="半径">
                    <ft-input
                      v-model="state.lights[index].radius"
                      type="number"
                      :controls="false"
                      @change="handleChange('lights', 'radius', state.lights[index], `灯光-半径`)"
                    ></ft-input>
                  </el-form-item>
                </ft-collapse-item>
              </div>
            </template>
          </template>
        </div>
      </template>
    </ft-collapse-item>
    <div v-for="subItem in sceneForm" :key="subItem.name">
      <ft-collapse-item
        v-if="subItem.type === 'collapse'"
        v-model:disabled="state[subItem.model].enable"
        :title="subItem.name"
        :is-disabled="subItem.disabled"
        switch-show
        @handleVisible="handleSceneChange(subItem, { model: subItem.subModel })"
      >
        <div v-for="config in subItem.config" :key="config.name" class="form-item-list">
          <el-form-item v-if="getConcatResult(config, subItem)" :label="config.name">
            <ft-color-picker
              v-if="config.type === 'color'"
              v-model="state[subItem.model][config.model]"
              :format="config.format"
              show-input
              @change="handleSceneChange(subItem, config)"
            />
            <ftSliderInput
              v-if="config.type === `slider-input`"
              v-model="state[subItem.model][config.model]"
              :min="config.min"
              :max="config.max"
              :step="config.step"
              show-input
              @change="handleSceneChange(subItem, config)"
            />
            <el-select
              v-if="config.type === 'select'"
              v-model="state[subItem.model][config.model]"
              @change="handleSceneChange(subItem, config)"
            >
              <el-option
                v-for="optionKey in config.data"
                :key="optionKey.id"
                :label="optionKey.label"
                :value="optionKey.value"
              />
            </el-select>
            <template v-if="config.type === 'hdr' || config.type === 'upload'">
              <div class="upload-box">
                <ft-upload
                  v-model="state.sceneData[subItem.model][config.model]"
                  :multiple="false"
                  :show-file-list="config.showFileList || false"
                  :accept="config.accept"
                  :resource-type="config.resourceType"
                  :resouce-upload="config.resouceUpload"
                  :system-resouce="[2, 5, 6]"
                  @change="handleSceneChange(subItem, config)"
                />
              </div>
            </template>
          </el-form-item>
        </div>
      </ft-collapse-item>
    </div>
    <ft-collapse-item title="天空类型">
      <el-tabs
        v-model="state.sceneData.sky.skyType"
        class="sky-tabs"
        @tab-click="handleSkyTypeTabClick"
      >
        <el-tab-pane label="动态天空" name="atmosphere">
          <ft-collapse-item title="色调映射">
            <el-form-item label="类型">
              <ft-select
                v-model="state.sceneData.sky.atmosphere.toneMappingMode"
                :dic="toneMappingMode"
                @change="
                  handleChange(
                    'sky',
                    'updateAtmosphereOption',
                    'toneMappingMode',
                    state.sceneData.sky.atmosphere.toneMappingMode,
                    `动态天空-色调映射强度`
                  )
                "
              ></ft-select>
            </el-form-item>
            <el-form-item label="强度">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.toneMappingExposure"
                :min="0"
                :max="30"
                :step="0.01"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateAtmosphereOption',
                    'toneMappingExposure',
                    state.sceneData.sky.atmosphere.toneMappingExposure,
                    `动态天空-色调映射类型`
                  )
                "
              />
            </el-form-item>
          </ft-collapse-item>
          <ft-collapse-item title="时间">
            <el-form-item label="日期（365D)">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.dayOfYear"
                :min="0"
                :max="365"
                :step="1"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateAtmosphereOption',
                    'dayOfYear',
                    state.sceneData.sky.atmosphere.dayOfYear,
                    `当地时间-年中日期`
                  )
                "
              />
            </el-form-item>
            <el-form-item label="时间（24H）">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.timeOfDay"
                :min="0"
                :max="24"
                :step="0.1"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateAtmosphereOption',
                    'timeOfDay',
                    state.sceneData.sky.atmosphere.timeOfDay,
                    `当地时间-当日时间`
                  )
                "
              />
            </el-form-item>
          </ft-collapse-item>
          <ft-collapse-item
            v-model:disabled="state.sceneData.sky.atmosphere.enabledAnimation"
            title="动画"
            :is-disabled="true"
            switch-show
            @change="
              handleChange(
                'sky',
                'updateAtmosphereOption',
                'enabledAnimation',
                !state.sceneData.sky.atmosphere.enabledAnimation,
                `动态天空-启用动画`
              )
            "
          >
            <el-form-item label="速度">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.speed"
                :min="-1"
                :max="1"
                :step="0.01"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateAtmosphereOption',
                    'speed',
                    state.sceneData.sky.atmosphere.speed,
                    `动态天空-速度`
                  )
                "
              />
            </el-form-item>
          </ft-collapse-item>
          <ft-collapse-item title="云">
            <el-form-item label="渲染质量">
              <ft-select
                v-model="state.sceneData.sky.atmosphere.skyCloud.quality"
                :dic="cloudQualityOptions"
                @change="
                  handleChange(
                    'sky',
                    'updateCloudsOption',
                    'quality',
                    state.sceneData.sky.atmosphere.skyCloud.quality,
                    `动态天空-渲染质量`
                  )
                "
              />
            </el-form-item>
            <el-form-item label="云层密度">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.skyCloud.coverage"
                :min="0"
                :max="1"
                :step="0.01"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateCloudsOption',
                    'coverage',
                    state.sceneData.sky.atmosphere.skyCloud.coverage,
                    `动态天空-云层密度`
                  )
                "
              />
            </el-form-item>
            <el-form-item label="云层风速">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.skyCloud.speed"
                :min="0"
                :max="500"
                :step="1"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateCloudsOption',
                    'speed',
                    state.sceneData.sky.atmosphere.skyCloud.speed,
                    `动态天空-云层风速`
                  )
                "
              />
            </el-form-item>
            <el-form-item label="云层风向">
              <ft-slider-input
                v-model="state.sceneData.sky.atmosphere.skyCloud.angle"
                :min="0"
                :max="360"
                :step="1"
                type="input"
                show-input
                @change="
                  handleChange(
                    'sky',
                    'updateCloudsOption',
                    'angle',
                    state.sceneData.sky.atmosphere.skyCloud.angle,
                    `动态天空-云层风向`
                  )
                "
              />
            </el-form-item>
            <ft-collapse-item title="云层" class="cloud-layer-collapse">
              <ft-series-tabs
                ref="cloudLayerSeriesTabs"
                :option="state.cloudLayerTabsName"
                :tabs-box-width="204"
                class="cloud-layer-tabs"
                @tabClick="handleCloudLayerTabClick"
                @change="state.cloudLayerTabs = $event"
              ></ft-series-tabs>

              <template v-if="state.sceneData.sky.atmosphere.skyCloud.cloudLayer.length > 0">
                <div
                  v-for="(item, index) in state.cloudLayerTabsName"
                  :key="index"
                  class="cloud-list"
                >
                  <template v-if="state.cloudLayerTabs === item">
                    <el-form-item label="启用">
                      <el-checkbox
                        v-model="state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].enabled"
                        @change="
                          handleChange(
                            `sky`,
                            'updateCloudsOption',
                            `enabled`,
                            state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].enabled,
                            `云层-启用状态`,
                            index
                          )
                        "
                      ></el-checkbox>
                    </el-form-item>
                    <el-form-item label="类型">
                      <ft-select
                        v-model="state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].channel"
                        :dic="cloudTypeOptions"
                        disabled
                        @change="
                          handleChange(
                            `sky`,
                            'updateCloudsOption',
                            'channel',
                            state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].channel,
                            `云层-类型`,
                            index
                          )
                        "
                      ></ft-select>
                    </el-form-item>
                    <el-form-item label="云层高度">
                      <ft-slider-input
                        v-model="state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].altitude"
                        :min="500"
                        :max="10000"
                        :step="100"
                        type="input"
                        show-input
                        @change="
                          handleChange(
                            `sky`,
                            'updateCloudsOption',
                            'altitude',
                            state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].altitude,
                            `云层-高度`,
                            index
                          )
                        "
                      />
                    </el-form-item>
                    <el-form-item label="云层厚度">
                      <ft-slider-input
                        v-model="state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].height"
                        :min="100"
                        :max="2000"
                        :step="50"
                        type="input"
                        show-input
                        @change="
                          handleChange(
                            `sky`,
                            'updateCloudsOption',
                            'height',
                            state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].height,
                            `云层-厚度`,
                            index
                          )
                        "
                      />
                    </el-form-item>
                    <el-form-item label="阴影">
                      <el-checkbox
                        v-model="state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index].shadow"
                        @change="
                          handleChange(
                            `sky`,
                            'updateCloudsOption',
                            'shadow',
                            state.sceneData.sky.atmosphere.skyCloud.cloudLayer[index]
                              .shadow`云层-阴影`,
                            index
                          )
                        "
                      />
                    </el-form-item>
                  </template>
                </div>
              </template>
            </ft-collapse-item>
          </ft-collapse-item>
        </el-tab-pane>
        <el-tab-pane label="天空盒" name="skyBox">
          <el-form-item label="启用">
            <el-checkbox
              v-model="state.sceneData.sky.skyBox.enable"
              @change="handleChange('sky', 'enable', state.sceneData.sky.skyBox, `天空盒-启用状态`)"
            />
          </el-form-item>
          <el-form-item label="背景类型">
            <el-select
              v-model="state.sceneData.sky.skyBox.backgroundType"
              @change="
                handleChange('sky', 'backgroundType', state.sceneData.sky.skyBox, '天空盒-背景类型')
              "
            >
              <el-option
                v-for="optionKey in backgroundType"
                :key="optionKey.label"
                :label="optionKey.label"
                :value="optionKey.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="背景样式">
            <ft-color-picker
              v-if="state.sceneData.sky.skyBox.backgroundType === '颜色'"
              v-model="state.sceneData.sky.skyBox.backgroundColor"
              :format="rgb"
              show-input
              @change="
                handleChange(
                  'sky',
                  'backgroundColor',
                  state.sceneData.sky.skyBox,
                  '天空盒-背景样式'
                )
              "
            />
            <div v-else class="upload-box">
              <ft-upload
                v-model="state.sceneData.sky.skyBox.backgroundUrl"
                :multiple="false"
                :show-file-list="true"
                accept="[.zip]"
                :resource-type="5"
                :resouce-upload="true"
                :system-resouce="[2, 5, 6]"
                @change="
                  handleChange(
                    'sky',
                    'backgroundUrl',
                    state.sceneData.sky.skyBox,
                    '天空盒-背景样式'
                  )
                "
              />
            </div>
          </el-form-item>
        </el-tab-pane>
      </el-tabs>
    </ft-collapse-item>
  </el-tabs>
</template>

<script setup>
import { computed, defineProps, nextTick, onMounted, reactive, ref, watch } from 'vue';
import EnvManager from '@/funcity/core/EnvManager';
import { getAllCityLayersEdit } from '@/api/build';
import { formatDate, uuid } from '@/utils/util';
import {
  lightType,
  mapSize,
  defaultLight,
  backgroundType,
  toneMappingMode,
  cloudTypeOptions,
  cloudQualityOptions
} from '@/option/layerConfig';
import { cloneDeep } from 'lodash';
import FtSeriesTabs from '@/components/ft-element/series-tabs.vue';
import { useStore } from 'vuex';
import { sceneForm } from '@/views/build/config/formConfig';
import { ElMessage } from 'element-plus';

const store = useStore();
const props = defineProps({
  envData: {
    type: EnvManager,
    default: undefined,
    required: true
  },
  data: {
    type: [Array, Object],
    default: () => {}
  },
  moduleId: { type: Number }
});
const lightSeriesTabs = ref(null);
const cloudLayerSeriesTabs = ref(null);
// const sceneData = computed(() => {
//   return props.data;
// });
const moduleId = computed(() => {
  return props.moduleId;
});
const state = reactive({
  sceneActiveTabs: '场景',
  effectsActive: '渲染器',
  sceneTabs: [
    { id: 1, label: '场景', name: 'scene', isDisabled: false },
    { id: 2, label: '特效', name: 'specialEffects', isDisabled: true }
  ],
  lightActive: 0,
  lightsShow: true,
  lights: [],
  lightsTabs: '灯光1',
  lightsTabsName: ['灯光1', '灯光2', '灯光3'],
  cloudLayerActive: 0,
  cloudLayerTabs: '云层1',
  cloudLayerTabsName: ['云层1', '云层2', '云层3'],
  // 初始化默认云层配置，防止undefined错误
  skyCloud: {
    cloudLayer: [
      {
        channel: 'r',
        altitude: 2000,
        height: 650,
        densityScale: 0.2,
        shapeAmount: 1,
        shapeDetailAmount: 1,
        shadow: true,
        enabled: true,
        tabsName: '云层1'
      },
      {
        channel: 'g',
        altitude: 3000,
        height: 1200,
        densityScale: 0.2,
        shapeAmount: 1,
        shapeDetailAmount: 1,
        shadow: true,
        enabled: true,
        tabsName: '云层2'
      },
      {
        channel: 'b',
        altitude: 4500,
        height: 500,
        densityScale: 0.003,
        shapeAmount: 0.4,
        shapeDetailAmount: 0,
        enabled: true,
        tabsName: '云层3'
      }
    ]
  },
  sceneData: cloneDeep(props.data),
  effectTabs: '画面特效',
  effectOption: ['画面特效'],
  // effectOption: ['画面特效', '空间特效'],
  spaceEffectTabs: '特效1',
  camerasTabs: '视角1',
  lightIconType: ['spotLight', 'directionalLight', 'pointLight'],
  lightIconPrefix: 'lightIcon-',
  envConfig: {},
  skyType: 'skyCloud',
  positionLabel: ['X', 'Y', 'Z'],
  localTime: {
    dayOfYear: 190,
    timeOfDay: 8.5
  },
  atmosphere: {
    toneMappingMode: `ACES_FILMIC`,
    toneMappingExposure: 10
  }
});

const handleLightTabClick = (params) => {
  state.lightActive = Number(params.index || 0);
};

const handleCloudLayerTabClick = (params) => {
  state.cloudLayerActive = Number(params.index || 0);
};

// eslint-disable-next-line sonarjs/cognitive-complexity
const handleChange = (name, func, key, value, historyName, index) => {
  let result = state.sceneData[name];
  if (name === 'lights') {
    result = Object.values(state[name]).map((item) => item);
    // 调用灯光更新命令
    if (window.cityMgr?.viewer?.app?.engine?.command?.updateLightOption) {
      try {
        window.cityMgr.viewer.app.engine.command.updateLightOption.execute(func, key);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('更新灯光失败:', error);
      }
    }
  } else {
    // 常规处理（大气、云）
    window.cityMgr.viewer.app.engine.command[func].execute(key, value, index);
  }
  const params = {
    name,
    type: 'environment',
    moduleId: moduleId.value,
    config: JSON.stringify(result),
    updatedTime: formatDate(),
    historyName: `修改场景效果-${historyName}`,
    stateId: 0
  };
  getAllCityLayersEdit(params);
};

// 处理天空类型标签点击
const handleSkyTypeTabClick = (e) => {
  state.skyType = e.paneName;
  if (props.envData && props.envData.skyType !== undefined) {
    // const envData = ref(props.envData);
    state.sceneData.sky.skyType = e.paneName;
  }
  handleChange('skyType', null, e.paneName, `天空类型`);
};

const handleLights = (type) => {
  const lastLight = state.lights[state.lights.length - 1] || { tabsName: '灯光0' };
  const addLabel =
    lastLight.tabsName.indexOf('灯光') >= 0 ? Number(lastLight.tabsName.split('灯光')[1]) + 1 : 1;
  if (type === 'add') {
    state.lightsTabsName.push(`灯光${addLabel}`);
    const config = {
      ...cloneDeep(defaultLight),
      tabsName: `灯光${addLabel}`,
      index: uuid()
    };
    state.lights.push(config);
    if (state.lights.length === 1) state.lightsTabs = state.lights[0].tabsName;
    handleChange('lights', '新增灯光', config);
  } else if (type === 'delete') {
    const config = cloneDeep(state.lights[state.lightActive]);
    state.lightsTabsName.splice(state.lightActive, 1);
    state.lights.splice(state.lightActive, 1);
    state.lightsTabs = state.lights[state.lightActive]?.tabsName ?? '';
    if (state.lightActive === state.lights.length) {
      state.lightActive -= 1;
    }
    handleChange('lights', '删除灯光', config);
  }
};

const getConcatResult = (config, subItem) => {
  const isConcat = 'concat' in config;
  const isConcatResult = 'concatResult' in config;
  let result = true;
  if (isConcat) {
    result = state[subItem.model][config.concat];
  }
  if (isConcat && isConcatResult) {
    // 如果设置了关联字段并且设置了关联字段结果
    result = state[subItem.model][config.concat] === config.concatResult;
  }
  return result;
};

// 接口更新
const handleUpdate = (name, historyName) => {
  const params = {
    name,
    type: 'environment',
    moduleId: moduleId.value,
    config: JSON.stringify({
      ...state[name],
      updatedTime: formatDate()
    }),
    historyName,
    stateId: 0
  };
  return getAllCityLayersEdit(params);
};

const handleSceneChange = (item, subItem) => {
  const historyName = subItem.name
    ? `修改${state.sceneActiveTabs}-${item.name}-${subItem?.name}`
    : `修改${state.sceneActiveTabs}-${item?.name}`;

  const itemName = item?.model;
  const subItemName = subItem?.model;
  // 针对天空盒图片单独处理处理
  if (itemName === 'skyBox' && subItemName === 'backgroundUrl') {
    const skyUpload = store.state.active.uploadUpdate;
    if (skyUpload && skyUpload.dropList.length > 6) {
      ElMessage.error('压缩包内容错误');
      return;
    }
    // envLocalData.value[itemName].skyboxData.name = skyUpload?.name || '';
    // envLocalData.value[itemName].skyboxData.img = skyUpload?.dropList || [];

    // state.envConfig[itemName].skyboxData = envLocalData.value[itemName].skyboxData;
  }
  // 请求接口保存数据
  handleUpdate(itemName, historyName).then((res) => {
    if (res.data.code !== 200) return;
    window.cityMgr.viewer.app.engine.command.setThreeHdr.execute(state.sceneData.ambient.HDR);
    // 通知更新历史记录
    store.commit('updateActiveField', {
      fields: ['change'],
      values: [new Date().getTime()]
    });
  });
};

watch(
  () => props.data,
  (env) => {
    if (Object.keys(env).length > 0) {
      state.envConfig = env;
      Object.keys(env).forEach((item) => {
        state[item] = env[item];
      });

      // 确保lights是数组
      if (!Array.isArray(state.lights)) {
        state.lights = [];
      }

      // 如果lights数据变化，重置灯光服务
      if (
        state.lights &&
        state.lights.length > 0 &&
        window.cityMgr?.viewer?.app?.engine?.command?.resetLights
      ) {
        try {
          window.cityMgr.viewer.app.engine.command.resetLights.execute(state.lights);
        } catch (error) {
          // eslint-disable-next-line no-console
          console.error('重置灯光失败:', error);
        }
      }

      // 确保skyCloud.cloudLayer结构正确
      if (
        state.skyCloud &&
        (!state.skyCloud.cloudLayer ||
          !Array.isArray(state.skyCloud.cloudLayer) ||
          state.skyCloud.cloudLayer.length < 3)
      ) {
        state.skyCloud.cloudLayer = [
          {
            channel: 'r',
            altitude: 2000,
            height: 650,
            densityScale: 0.2,
            shapeAmount: 1,
            shapeDetailAmount: 1,
            shadow: true
          },
          {
            channel: 'g',
            altitude: 3000,
            height: 1200,
            densityScale: 0.2,
            shapeAmount: 1,
            shapeDetailAmount: 1,
            shadow: true
          },
          {
            channel: 'b',
            altitude: 4500,
            height: 500,
            densityScale: 0.003,
            shapeAmount: 0.4,
            shapeDetailAmount: 0
          }
        ];
      }
    }
  },
  { deep: true, immediate: true }
);

onMounted(() => {
  nextTick(() => {
    // 确保lights是数组
    if (!Array.isArray(state.lights)) {
      state.lights = [];
    }
    state.lightsTabsName = state.lights.map((item) => {
      return `${item.tabsName}`;
    });
    state.lightsTabs = state.lightsTabsName[0] || '';

    // 确保skyCloud和cloudLayer数组已正确初始化
    if (!state.skyCloud) {
      state.skyCloud = {};
    }

    if (
      !state.skyCloud.cloudLayer ||
      !Array.isArray(state.skyCloud.cloudLayer) ||
      state.skyCloud.cloudLayer.length < 3
    ) {
      state.skyCloud.cloudLayer = [
        {
          channel: 'r',
          altitude: 2000,
          height: 650,
          densityScale: 0.2,
          shapeAmount: 1,
          shapeDetailAmount: 1,
          shadow: true
        },
        {
          channel: 'g',
          altitude: 3000,
          height: 1200,
          densityScale: 0.2,
          shapeAmount: 1,
          shapeDetailAmount: 1,
          shadow: true
        },
        {
          channel: 'b',
          altitude: 4500,
          height: 500,
          densityScale: 0.003,
          shapeAmount: 0.4,
          shapeDetailAmount: 0
        }
      ];
    }
  });
});
</script>

<style lang="scss" scoped>
@use './scss/index.scss';
.light-list {
  width: 100%;
}
.upload-box {
  margin-top: 15px;
  box-sizing: border-box;
  .avatar-uploader {
    width: 100%;
    height: 100%;
  }
}
:deep(.el-upload) {
  width: 100%;
  height: 100%;
  .el-upload-dragger {
    height: 100px;
    padding: 0;
    background-color: rgba(24, 27, 36, 0.8) !important;
    border: none;
    box-sizing: border-box;
  }
}
:deep(.cameraView) {
  border-radius: 5px !important;
  padding: 0 20px;
  height: 25px;
  line-height: 25px;
  font-size: 14px;
  margin-left: 160px;
  &:active {
    transform: scale(0.8);
  }
}

/* 云层标签页特定样式 */
.cloud-layer-collapse {
  :deep(.el-tabs__header) {
    width: auto !important;
    margin: 0;
  }

  :deep(.el-tabs__item) {
    height: 30px;
    line-height: 30px;
    border-radius: 5px 5px 0px 0px !important;
    width: auto !important;
    flex-grow: 0 !important;
  }
}
.form-img {
  width: 100px;
  height: 100px;
}
.sky-tabs {
  width: 100%;
  margin: 0 auto;
  :deep(> .el-tabs__header) {
    width: fit-content !important;
    margin: 0 auto;
  }
  :deep(> .el-tabs__content .el-tabs__header) {
    width: auto !important; /* 恢复子标签页的宽度 */
    margin: inherit;
  }
  :deep(> .el-tabs__header .el-tabs__item) {
    width: 100px;
    border-radius: 0 !important;
    flex-grow: unset !important;
    padding: 0;
  }
}
:deep(.el-tabs__item) {
  height: 30px;
  line-height: 30px;
  border-radius: 5px 5px 0px 0px !important;
  border-bottom: 2px solid #642cff;
}
:deep(.el-tabs__content) {
  height: calc(100% - 44px) !important;
  overflow: auto;
}
.coordinate-tabs {
  .tabs-list {
    padding: 8px 20px;
    color: #b4b7c1;
    font-size: 12px;
    font-weight: 500;
    background-color: #383b47;
    cursor: pointer;
  }
  .active {
    color: #fff;
    background-image: var(--system-linear-color);
  }
}
</style>
