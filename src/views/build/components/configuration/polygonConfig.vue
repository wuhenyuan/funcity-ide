<template>
  <el-collapse v-model="state.active" class="layer-collapse">
    <el-collapse-item name="基础设置" title="基础设置">
      <el-form-item label="渲染层级">
        <ft-slider-input
          v-model="state.data.rightSideOptions.renderOrder"
          :min="0"
          :max="10"
          :step="1"
          show-input
          @change="handleChange('renderOrder', state.data.rightSideOptions.renderOrder)"
        />
      </el-form-item>
      <el-form-item label="图层类型">
        <ft-select
          v-model="state.data.rightSideOptions.renderType"
          :dic="layerPolygonsDic"
          placeholder="placeholder"
          @change="handleChange('renderType', state.data)"
        >
        </ft-select>
      </el-form-item>
      <el-form-item v-if="renderType === 'building'" label="透明度">
        <ft-slider-input
          v-model="polygonStyle.opacity"
          :min="0"
          :max="1"
          :step="0.01"
          show-input
          @change="handleChange('opacity', polygonStyle.opacity)"
        />
      </el-form-item>
      <el-form-item label="离地高度">
        <div class="flex">
          <ft-select
            v-model="polygonStyle.altitudeAddkey"
            :dic="polygonKeys"
            @change="handleChange('GeometryByOpt', state.data.rightSideOptions)"
          />
          <span class="item-label">+</span>
          <ft-input
            v-model="polygonStyle.altitude"
            type="number"
            :controls="false"
            @change="handleChange('altitude', polygonStyle.altitude)"
          ></ft-input>
        </div>
      </el-form-item>
      <el-form-item v-if="renderType !== 'water'" label="拔高设置">
        <div class="flex">
          <ft-select
            v-model="polygonStyle.heightKey"
            :dic="polygonKeys"
            @change="handleChange('GeometryByOpt', state.data.rightSideOptions)"
          />
          <span class="item-label">×</span>
          <ft-input
            v-model="polygonStyle.heightVal"
            type="number"
            @change="handleChange('GeometryByOpt', state.data.rightSideOptions)"
          ></ft-input>
        </div>
      </el-form-item>
    </el-collapse-item>
    <el-collapse-item name="填充效果" title="填充效果">
      <template v-if="renderType === 'region' || renderType === 'building'">
        <el-tabs
          v-model="polygonStyle.fill.mode"
          @tab-change="handleChange('resetStyle', state.data.rightSideOptions)"
        >
          <el-tab-pane label="颜色" name="color">
            <template v-if="polygonStyle.fill.mode === 'color'">
              <el-form-item label="填充">
                <div class="flex">
                  <ft-select
                    v-model="polygonStyle.fill.colorRule.field"
                    :style="{ marginRight: '10px' }"
                    :dic="polygonKeys"
                    @change="handleChange('resetStyle', state.data.rightSideOptions)"
                  />
                  <ft-color-picker
                    v-if="!polygonStyle.fill.colorRule.field"
                    v-model="polygonStyle.fill.colorRule.stops[0].color"
                    style="flex: auto !important"
                    class="flex-30"
                    format="rgb"
                    :show-input="false"
                    @change="handleChange('color', polygonStyle.fill.colorRule.stops[0].color)"
                  />
                  <div v-else class="fill-content flex-70 flex flex-center">
                    <ft-select
                      v-model="polygonStyle.fill.colorRule.fieldType"
                      :dic="fillType"
                      @change="handleChangeType(polygonStyle.fill.colorRule, 'colorRule')"
                    />&nbsp;&nbsp;
                    <ftFillList
                      v-model="polygonStyle.fill.colorRule.stops"
                      :filter-list="['color']"
                      :type="polygonStyle.fill.colorRule.fieldType"
                      @change="handleChange('resetStyle', state.data.rightSideOptions)"
                    />
                  </div>
                </div>
              </el-form-item>
              <el-form-item label="透明度">
                <ft-slider-input
                  v-model="polygonStyle.fill.opacity"
                  :min="0"
                  :max="1"
                  :step="0.01"
                  show-input
                  @change="handleChange('opacity', polygonStyle.fill.opacity, 'outline')"
                />
              </el-form-item>
            </template>
          </el-tab-pane>
          <el-tab-pane label="贴图" name="texture">
            <template v-if="polygonStyle.fill.mode === 'texture'">
              <el-form-item label="填充类型">
                <div class="flex flex-100">
                  <ft-select
                    v-model="polygonStyle.fill.textureRule.field"
                    :style="{ marginRight: '10px' }"
                    :dic="polygonKeys"
                    @change="handleChange('resetBuildingMap', state.data.rightSideOptions)"
                  />
                  <ft-select
                    v-if="polygonStyle.fill.textureRule.field"
                    v-model="polygonStyle.fill.textureRule.fieldType"
                    :dic="fillType"
                    @change="handleChangeType(polygonStyle.fill.textureRule, 'field')"
                  />
                </div>
              </el-form-item>
              <el-form-item label="贴图">
                <!-- 填充类型-单个 -->
                <template v-if="!polygonStyle.fill.textureRule.field">
                  <div class="flex flex-100 uvFilter-content">
                    <div class="upload-box upload-box-small flex-50">
                      <ft-upload
                        v-model="polygonStyle.fill.textureRule.stops[0].topUrl"
                        :multiple="false"
                        size="small"
                        :accept="['.jpg', '.jpeg', '.png']"
                        bottom-label="顶面"
                        resource-type="1"
                        :show-file-list="false"
                        :resouce-upload="true"
                        @change="handleChange('resetBuildingMap', state.data.rightSideOptions)"
                      />
                    </div>
                    &nbsp;
                    <div class="upload-box upload-box-small flex-50">
                      <ft-upload
                        v-model="polygonStyle.fill.textureRule.stops[0].sideUrl"
                        :multiple="false"
                        :show-file-list="false"
                        :resouce-upload="true"
                        size="small"
                        :accept="['.jpg', '.jpeg', '.png']"
                        bottom-label="侧面"
                        resource-type="1"
                        @change="handleChange('resetBuildingMap', state.data.rightSideOptions)"
                      />
                    </div>
                  </div>
                </template>
                <!-- 填充类型-列表 -->
                <template v-else>
                  <ftFillList
                    v-model="polygonStyle.fill.textureRule.stops"
                    marker-type="img"
                    :width="214"
                    :type="polygonStyle.fill.textureRule.fieldType"
                    :filter-list="['sideUrl', 'topUrl', 'alphaUrl']"
                    @change="handleChange('resetBuildingMap', state.data.rightSideOptions)"
                  />
                </template>
              </el-form-item>
              <el-form-item label="色彩叠加">
                <ft-color-picker
                  v-model="polygonStyle.fill.textureRule.color"
                  style="flex: auto !important"
                  class="flex-30"
                  format="rgb"
                  :show-input="true"
                  @change="handleChange('color', polygonStyle.fill.textureRule.color)"
                />
              </el-form-item>
              <el-form-item label="贴图样式">
                <ft-select
                  v-model="polygonStyle.fill.textureRule.uvMode"
                  :dic="UVType"
                  @change="handleChange('UVType', polygonStyle.fill.textureRule.uvMode)"
                ></ft-select>
              </el-form-item>
              <el-form-item
                v-if="polygonStyle.fill.textureRule.uvMode !== 'stretch'"
                label="贴图高度"
              >
                <ft-input
                  v-model="polygonStyle.fill.textureRule.uvHeight"
                  type="number"
                  :min="1"
                  @change="handleChange('uvHeight', polygonStyle.fill.textureRule.uvHeight)"
                ></ft-input>
              </el-form-item>
              <template v-if="renderType === 'building'">
                <el-form-item label="贴图滚动">
                  <div class="flex flex-100">
                    <ft-input
                      v-model="polygonStyle.fill.textureRule.uvOffset[0]"
                      type="number"
                      bottom-label="x"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      @change="handleChange('UVOffset', state.data.rightSideOptions)"
                    ></ft-input>
                    <ft-input
                      v-model="polygonStyle.fill.textureRule.uvOffset[1]"
                      type="number"
                      bottom-label="y"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      @change="handleChange('UVOffset', state.data.rightSideOptions)"
                    ></ft-input>
                  </div>
                </el-form-item>
              </template>
              <el-form-item label="透明度">
                <ft-slider-input
                  v-model="polygonStyle.fill.opacity"
                  :min="0"
                  :max="1"
                  :step="0.01"
                  show-input
                  @change="handleChange('opacity', polygonStyle.fill.textureRule.opacity)"
                />
              </el-form-item>
              <el-form-item v-if="polygonStyle.fill.textureRule.ColorAdd" label="泛光">
                <el-switch
                  v-model="polygonStyle.fill.textureRule.ColorAdd"
                  @change="handleChange('ColorAdd', polygonStyle.fill.textureRule.ColorAdd)"
                ></el-switch>
              </el-form-item>
            </template>
          </el-tab-pane>
        </el-tabs>
      </template>
      <template v-if="renderType === 'water'">
        <el-form-item label="基础贴图">
          <div class="flex flex-100">
            <div class="upload-box">
              <ft-upload
                v-model="polygonStyle.reflectionMap"
                :multiple="false"
                :show-file-list="true"
                :resouce-upload="true"
                :accept="['.jpg', '.jpeg', '.png']"
                resource-type="1"
                @change="handleChange('reflectionMap', polygonStyle.reflectionMap)"
              />
            </div>
          </div>
        </el-form-item>
        <el-form-item label="重复次数">
          <ft-slider-input
            v-model="polygonStyle.baseStrength"
            :min="0"
            :max="10"
            :step="0.1"
            show-input
            @change="handleChange('baseStrength', polygonStyle.baseStrength)"
          />
        </el-form-item>
        <el-form-item label="透明度">
          <ft-slider-input
            v-model="polygonStyle.baseOpacity"
            :min="0"
            :max="1"
            :step="0.1"
            show-input
            @change="handleChange('baseOpacity', polygonStyle.baseOpacity)"
          />
        </el-form-item>
        <el-form-item label="法向图">
          <div class="flex flex-100">
            <div class="upload-box">
              <ft-upload
                v-model="polygonStyle.reflectionNormal"
                :multiple="false"
                :show-file-list="true"
                :resouce-upload="true"
                :accept="['.jpg', '.jpeg', '.png']"
                resource-type="1"
                @change="handleChange('reflectionNormal', polygonStyle.reflectionNormal)"
              />
            </div>
          </div>
        </el-form-item>
        <el-form-item label="波浪密度">
          <ft-slider-input
            v-model="polygonStyle.waveDensity"
            :min="0"
            :max="100"
            :step="0.1"
            show-input
            @change="handleChange('waveDensity', polygonStyle.waveDensity)"
          />
        </el-form-item>
        <el-form-item label="波浪深度">
          <ft-slider-input
            v-model="polygonStyle.waveDepth"
            :min="0"
            :max="100"
            :step="0.1"
            show-input
            @change="handleChange('waveDepth', polygonStyle.waveDepth)"
          />
        </el-form-item>
        <el-form-item label="颜色叠加">
          <ft-color-picker
            v-model="polygonStyle.waterColor"
            style="flex: auto !important"
            class="flex-30"
            format="rgb"
            :show-input="true"
            @change="handleChange('waterColor', polygonStyle.waterColor)"
          />
        </el-form-item>
        <el-form-item label="水流速度">
          <ft-slider-input
            v-model="polygonStyle.speed"
            :min="0"
            :max="100"
            :step="0.1"
            show-input
            @change="handleChange('speed', polygonStyle.speed)"
          />
        </el-form-item>
        <el-form-item label="水流方向">
          <ft-slider-input
            v-model="polygonStyle.directionDeg"
            :min="0"
            :max="360"
            :step="1"
            show-input
            @change="handleChange('directionDeg', polygonStyle.directionDeg)"
          />
        </el-form-item>
      </template>
    </el-collapse-item>
    <template v-if="renderType !== 'water'">
      <ft-collapse-item
        v-model:disabled="state.data.rightSideOptions.windowFill.enable"
        title="窗体效果"
        name="窗体效果"
        :is-disabled="true"
        switch-show
        @handleVisible="handleChange('windowenable', state.data.rightSideOptions)"
      >
        <el-form-item label="填充类型">
          <div class="flex flex-100">
            <ft-select
              v-model="state.data.rightSideOptions.windowFill.field"
              :style="{ marginRight: '10px' }"
              :dic="polygonKeys"
              @change="handleChange('resetMatAttr', state.data.rightSideOptions)"
            />
            <ft-select
              v-if="state.data.rightSideOptions.windowFill.field"
              v-model="state.data.rightSideOptions.windowFill.fieldType"
              :dic="fillType"
              @change="
                handleChangeType(state.data.rightSideOptions.windowFill, 'field', 'windowFill')
              "
            />
          </div>
        </el-form-item>
        <el-form-item label="窗体颜色">
          <ft-color-picker
            v-model="state.data.rightSideOptions.windowFill.windowColor"
            format="rgb"
            :show-input="true"
            @change="
              handleChange('windowColor', state.data.rightSideOptions.windowFill.windowColor)
            "
          />
        </el-form-item>
        <el-form-item label="窗体亮度">
          <ft-slider-input
            v-model="state.data.rightSideOptions.windowFill.lightIntensity"
            :min="0"
            :max="10"
            :step="0.01"
            show-input
            @change="
              handleChange('lightIntensity', state.data.rightSideOptions.windowFill.lightIntensity)
            "
          ></ft-slider-input>
        </el-form-item>
      </ft-collapse-item>
      <ft-collapse-item
        v-model:disabled="state.data.rightSideOptions.aoMap.enable"
        title="AO效果"
        name="AO效果"
        :is-disabled="true"
        switch-show
        @handleVisible="handleChange('AOMapEnable', state.data.rightSideOptions.aoMap.enable)"
      >
        <el-form-item label="贴图">
          <div class="upload-box">
            <ft-upload
              v-model="state.data.rightSideOptions.aoMap.url"
              :multiple="false"
              :accept="['.jpg', '.jpeg', '.png']"
              :show-file-list="true"
              :resouce-upload="true"
              resource-type="1"
              @change="handleChange('aoMap', state.data.rightSideOptions.aoMap.url)"
            />
          </div>
        </el-form-item>
        <el-form-item label="强度">
          <ft-slider-input
            v-model="state.data.rightSideOptions.aoMap.intensity"
            :min="0"
            :max="5"
            :step="0.01"
            show-input
            @change="handleChange('AOMapIntensity', state.data.rightSideOptions.aoMap.intensity)"
          ></ft-slider-input>
        </el-form-item>
      </ft-collapse-item>
    </template>
  </el-collapse>
</template>

<script setup>
/* eslint-disable prefer-destructuring */
import { computed, reactive, watch, defineProps, defineEmits, ref } from 'vue';
import { layerPolygonsDic, UVType } from '@/option/layerConfig';

const emits = defineEmits(['change']);
const props = defineProps({
  modelValue: { type: [Object, Array], default: () => ({}) },
  data: { type: [Object, Array], default: () => ({}) },
  polygonKey: { type: Array, default: () => [] }
});
const polygonKeys = computed(() => {
  if (!props.polygonKey || !Array.isArray(props.polygonKey)) {
    return [{ label: '无', value: null }]; // 返回默认值
  }
  return [{ label: '无', value: null }, ...props.polygonKey];
});

const state = reactive({
  active: ['基础设置', '填充效果', '窗体效果', 'AO效果'],
  data: props.modelValue.data,
  heightKey: [],
  heightSetUp: [
    { id: 1, label: '按字段值拔高', value: '按字段值拔高' },
    { id: 2, label: '按固定值拔高', value: '按固定值拔高' }
  ]
});
const fillType = [
  { id: 1, label: 'Number', value: 'number' },
  { id: 2, label: 'String', value: 'string' }
];
// const style = {
//   区域面: 'planStyle',
//   建筑效果: 'buildingStyle',
//   水体效果: 'waterStyle'
// };
const renderType = computed(() => {
  return state.data.rightSideOptions.renderType;
});
const polygonStyle = ref(null);
const handleChangeType = (key, label = 'colorFilter', type) => {
  const params = key;
  let value = {};

  // 窗体效果另外处理
  if (type === 'windowFill') {
    value = { 0: { winodwUrl: '' } };
    params[label].filterArr = value;
    emits('change', 'resetMatAttr', state.data.rightSideOptions);
  } else {
    if (params[label].fieldType === 'number' && params[label].filterArr.other) {
      params[label].filterArr[0] = params[label].filterArr.other;
      delete params[label].filterArr.other;
    } else if (params[label].fieldType === 'string' && params[label].filterArr[0]) {
      params[label].filterArr.other = params[label].filterArr[0];
      delete params[label].filterArr[0];
    }
    emits('change', 'resetMatAttr', state.data.rightSideOptions);
  }

  // emits('change', 'fieldType', params[label].fieldType);
};
const handleChange = (name, params) => {
  emits('change', name, params);
};

const getDropList = (n) => {
  if (n.dropList && typeof n.dropList === 'string') {
    const dropList = n?.dropList.slice(1, -1).split(', ');
    state.heightKey =
      dropList?.map((item) => {
        return { label: item, value: item };
      }) || [];
  }
};
watch(
  () => props.modelValue,
  (n) => {
    const newData = n.data;
    state.data = newData;

    // 样式枚举
    const styleEnum = {
      region: 'planStyle',
      building: 'buildingStyle',
      water: 'waterStyle'
    };

    const newRenderType = state.data.rightSideOptions.renderType;
    polygonStyle.value = state.data.rightSideOptions[styleEnum[newRenderType]];
    getDropList(state.data);
  },
  { deep: true, immediate: true }
);
</script>
<style lang="scss" scoped>
.item-label {
  font-size: 18px;
  color: rgba(240, 248, 255, 0.573);
  padding-left: 13px;
}
.uvFilter-content,
.upload-box-small {
  height: 30px !important;
  line-height: 30px !important;
}
.fill-content {
  flex: 1 0 62%;
  :deep(.el-select) {
    font-size: 14px;
    .el-input__wrapper {
      padding: 0 4px;
    }
  }
}
</style>
