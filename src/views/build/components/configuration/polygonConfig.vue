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
      <el-form-item v-if="state.data.rightSideOptions.renderType === '建筑效果'" label="透明度">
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
      <el-form-item v-if="state.data.rightSideOptions.renderType !== '水体效果'" label="拔高设置">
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
      <template v-if="renderType === '区域面' || renderType === '建筑效果'">
        <el-tabs
          v-model="polygonStyle.fill.ftMarkerType"
          @tab-change="handleChange('resetStyle', state.data.rightSideOptions)"
        >
          <el-tab-pane label="颜色" :name="0">
            <template v-if="polygonStyle.fill.ftMarkerType === 0">
              <el-form-item label="填充">
                <div class="flex">
                  <ft-select
                    v-model="polygonStyle.fill['0'].fillByKey"
                    :style="{ marginRight: '10px' }"
                    :dic="polygonKeys"
                    @change="handleChange('resetStyle', state.data.rightSideOptions)"
                  />
                  <ft-color-picker
                    v-if="!polygonStyle.fill['0'].fillByKey"
                    v-model="polygonStyle.fill['0'].colorFilter.filterArr['0'].color"
                    style="flex: auto !important"
                    class="flex-30"
                    format="rgb"
                    :show-input="false"
                    @change="
                      handleChange('color', polygonStyle.fill['0'].colorFilter.filterArr['0'].color)
                    "
                  />
                  <div v-else class="fill-content flex-70 flex flex-center">
                    <ft-select
                      v-model="polygonStyle.fill['0'].colorFilter.fieldType"
                      :dic="fillType"
                      @change="handleChangeType(polygonStyle.fill['0'], 'colorFilter')"
                    />&nbsp;&nbsp;
                    <ftFillList
                      v-model="polygonStyle.fill['0'].colorFilter.filterArr"
                      :filter-list="['color']"
                      :type="polygonStyle.fill['0'].colorFilter.fieldType"
                      @change="handleChange('resetStyle', state.data.rightSideOptions)"
                    />
                  </div>
                </div>
              </el-form-item>
              <el-form-item label="透明度">
                <ft-slider-input
                  v-model="polygonStyle.fill['0'].opacity"
                  :min="0"
                  :max="1"
                  :step="0.01"
                  show-input
                  @change="handleChange('opacity', polygonStyle.fill['0'].opacity, 'outline')"
                />
              </el-form-item>
            </template>
          </el-tab-pane>
          <el-tab-pane label="贴图" :name="1">
            <template v-if="polygonStyle.fill.ftMarkerType === 1">
              <el-form-item label="填充类型">
                <div class="flex flex-100">
                  <ft-select
                    v-model="polygonStyle.fill['1'].fillByKey"
                    :style="{ marginRight: '10px' }"
                    :dic="polygonKeys"
                    @change="handleChange('resetBuildingMap', state.data.rightSideOptions)"
                  />
                  <ft-select
                    v-if="polygonStyle.fill['1'].fillByKey"
                    v-model="polygonStyle.fill['1'].uvFilter.fieldType"
                    :dic="fillType"
                    @change="handleChangeType(polygonStyle.fill['1'], 'uvFilter')"
                  />
                </div>
              </el-form-item>
              <el-form-item label="贴图">
                <!-- 填充类型-单个 -->
                <template v-if="!polygonStyle.fill['1'].fillByKey">
                  <div class="flex flex-100 uvFilter-content">
                    <div class="upload-box upload-box-small flex-50">
                      <ft-upload
                        v-model="polygonStyle.fill['1'].uvFilter.filterArr['0'].topUrl"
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
                        v-model="polygonStyle.fill['1'].uvFilter.filterArr['0'].sideUrl"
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
                    v-model="polygonStyle.fill['1'].uvFilter.filterArr"
                    marker-type="img"
                    :width="214"
                    :type="polygonStyle.fill['1'].uvFilter.fieldType"
                    :filter-list="['topUrl', 'sideUrl']"
                    @change="handleChange('resetBuildingMap', state.data.rightSideOptions)"
                  />
                </template>
              </el-form-item>
              <el-form-item label="贴图样式">
                <ft-select
                  v-model="polygonStyle.fill['1'].UVType"
                  :dic="UVType"
                  @change="handleChange('UVType', polygonStyle.fill['1'].UVType)"
                ></ft-select>
              </el-form-item>
              <el-form-item v-if="polygonStyle.fill['1'].UVType === '平铺'" label="贴图高度">
                <ft-input
                  v-model="polygonStyle.fill['1'].UVHeight"
                  type="number"
                  :min="1"
                  @change="handleChange('UVHeight', polygonStyle.fill['1'].UVHeight)"
                ></ft-input>
              </el-form-item>
              <template v-if="renderType === '建筑效果'">
                <el-form-item label="贴图滚动">
                  <div class="flex flex-100">
                    <ft-input
                      v-model="polygonStyle.fill['1'].UVOffset[0]"
                      type="number"
                      bottom-label="x"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      @change="handleChange('UVOffset', state.data.rightSideOptions)"
                    ></ft-input>
                    <ft-input
                      v-model="polygonStyle.fill['1'].UVOffset[1]"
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
                  v-model="polygonStyle.fill['1'].opacity"
                  :min="0"
                  :max="1"
                  :step="0.01"
                  show-input
                  @change="handleChange('opacity', polygonStyle.fill['1'].opacity)"
                />
              </el-form-item>
              <el-form-item label="泛光">
                <el-switch
                  v-model="polygonStyle.fill['1'].ColorAdd"
                  @change="handleChange('ColorAdd', polygonStyle.fill['1'].ColorAdd)"
                ></el-switch>
              </el-form-item>
            </template>
          </el-tab-pane>
        </el-tabs>
      </template>
      <template v-if="renderType === '水体效果'">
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
            v-model="state.data.rightSideOptions.baseOpacity"
            :min="0"
            :max="1"
            :step="0.1"
            show-input
            @change="handleChange('baseOpacity', state.data.rightSideOptions.baseOpacity)"
          />
        </el-form-item>
        <el-form-item label="法向图">
          <div class="flex flex-100">
            <div class="upload-box">
              <ft-upload
                v-model="state.data.rightSideOptions.reflectionNormal"
                :multiple="false"
                :show-file-list="true"
                :resouce-upload="true"
                :accept="['.jpg', '.jpeg', '.png']"
                resource-type="1"
                @change="
                  handleChange('reflectionNormal', state.data.rightSideOptions.reflectionNormal)
                "
              />
            </div>
          </div>
        </el-form-item>
        <el-form-item label="波浪密度">
          <ft-slider-input
            v-model="state.data.rightSideOptions.waveDensity"
            :min="0"
            :max="100"
            :step="0.1"
            show-input
            @change="handleChange('waveDensity', state.data.rightSideOptions.waveDensity)"
          />
        </el-form-item>
        <el-form-item label="波浪深度">
          <ft-slider-input
            v-model="state.data.rightSideOptions.waveDepth"
            :min="0"
            :max="100"
            :step="0.1"
            show-input
            @change="handleChange('waveDepth', state.data.rightSideOptions.waveDepth)"
          />
        </el-form-item>
        <el-form-item label="颜色叠加">
          <ft-color-picker
            v-model="state.data.rightSideOptions.waterColor"
            style="flex: auto !important"
            class="flex-30"
            format="rgb"
            :show-input="true"
            @change="handleChange('waterColor', state.data.rightSideOptions.waterColor)"
          />
        </el-form-item>
        <el-form-item label="水流速度">
          <ft-slider-input
            v-model="state.data.rightSideOptions.waterSpeed"
            :min="0"
            :max="100"
            :step="0.1"
            show-input
            @change="handleChange('waterSpeed', state.data.rightSideOptions.waterSpeed)"
          />
        </el-form-item>
        <el-form-item label="水流方向">
          <ft-slider-input
            v-model="state.data.rightSideOptions.waterDirection"
            :min="0"
            :max="360"
            :step="1"
            show-input
            @change="handleChange('waterDirection', state.data.rightSideOptions.waterDirection)"
          />
        </el-form-item>
      </template>
    </el-collapse-item>
    <template v-if="state.data.rightSideOptions.renderType !== '水体效果'">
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
              v-model="state.data.rightSideOptions.windowFill.fillByKey"
              :style="{ marginRight: '10px' }"
              :dic="polygonKeys"
              @change="handleChange('resetMatAttr', state.data.rightSideOptions)"
            />
            <ft-select
              v-if="state.data.rightSideOptions.windowFill.fillByKey"
              v-model="state.data.rightSideOptions.windowFill.uvFilter.fieldType"
              :dic="fillType"
              @change="
                handleChangeType(state.data.rightSideOptions.windowFill, 'uvFilter', 'windowFill')
              "
            />
          </div>
        </el-form-item>
        <!--<el-form-item label="贴图">
          <template v-if="!state.data.rightSideOptions.windowFill.fillByKey">
            <div class="flex flex-100 uvFilter-content">
              <div class="upload-box upload-box-small flex-50">
                <ft-upload
                  v-model="state.data.rightSideOptions.windowFill.uvFilter.filterArr[0].winodwUrl"
                  :multiple="false"
                  size="small"
                  :accept="['.jpg', '.jpeg', '.png']"
                  resourceType="1"
                  :showFileList="false"
                  :resouceUpload="true"
                  @change="handleChange('resetWindowMap', state.data.rightSideOptions)"
                />
              </div>
            </div>
          </template>
          <template v-else>
            <ftFillList
              v-model="state.data.rightSideOptions.windowFill.uvFilter.filterArr"
              markerType="img"
              :width="214"
              :type="state.data.rightSideOptions.windowFill.uvFilter.fieldType"
              :filterList="['winodwUrl']"
              :nameList="{ 0: '窗户' }"
              @change="handleChange('resetWindowMap', state.data.rightSideOptions)"
            />
          </template>
        </el-form-item>-->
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
        <!--        <el-form-item label="窗体偏移">
                  <div class="flex flex-100">
                    <ft-input
                      type="number"
                      bottomLabel="x"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="state.data.rightSideOptions.windowFill.UVOffset[0]"
                      @change="handleChange('windowUVOffset', state.data.rightSideOptions.windowFill.UVOffset)"
                    ></ft-input>
                    <ft-input
                      type="number"
                      bottomLabel="y"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="state.data.rightSideOptions.windowFill.UVOffset[1]"
                      @change="handleChange('windowUVOffset', state.data.rightSideOptions.windowFill.UVOffset)"
                    ></ft-input>
                  </div>
                </el-form-item>
        <el-form-item label="窗体重复">
                  <div class="flex flex-100">
                    <ft-input
                      type="number"
                      bottomLabel="x"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="state.data.rightSideOptions.windowFill.UVscale[0]"
                      @change="handleChange('windowUVscale', state.data.rightSideOptions.windowFill.UVscale)"
                    ></ft-input>
                    <ft-input
                      type="number"
                      bottomLabel="y"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="state.data.rightSideOptions.windowFill.UVscale[1]"
                      @change="handleChange('windowUVscale', state.data.rightSideOptions.windowFill.UVscale)"
                    ></ft-input>
                  </div>
                </el-form-item>
                <el-form-item label="窗体滚动">
                  <div class="flex flex-100">
                    <ft-input
                      type="number"
                      bottomLabel="x"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="state.data.rightSideOptions.windowFill.UVroll[0]"
                      @change="handleChange('UVroll', state.data.rightSideOptions)"
                    ></ft-input>
                    <ft-input
                      type="number"
                      bottomLabel="y"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="state.data.rightSideOptions.windowFill.UVroll[1]"
                      @change="handleChange('UVroll', state.data.rightSideOptions)"
                    ></ft-input>
                  </div>
                </el-form-item>-->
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
              v-model="state.data.rightSideOptions.aoMap.AOMapUrl"
              :multiple="false"
              :accept="['.jpg', '.jpeg', '.png']"
              :show-file-list="true"
              :resouce-upload="true"
              resource-type="1"
              @change="handleChange('AOMapUrl', state.data.rightSideOptions.aoMap.AOMapUrl)"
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
  modelValue: { type: [Object, Array] },
  data: { type: [Object, Array] },
  polygonKey: { type: Array }
});
const polygonKeys = computed(() => {
  if (!props.polygonKey || !Array.isArray(props.polygonKey)) {
    console.error('polygonKey is not a valid array');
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
const style = {
  区域面: 'planStyle',
  建筑效果: 'buildingStyle',
  水体效果: 'waterStyle'
};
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
  (n, o) => {
    const newData = n.data;
    const oldData = o?.data || null;
    state.data = newData;
    const newRenderType = state.data.rightSideOptions.renderType;
    const newpolygonStyle = newData.rightSideOptions[style[newRenderType]];
    const oldpolygonStyle = oldData?.rightSideOptions?.[style[newRenderType]];
    if (oldpolygonStyle && newpolygonStyle?.fill) {
      const oldFillType = oldpolygonStyle.fill?.ftMarkerType;
      const newFillType = newpolygonStyle.fill.ftMarkerType;

      if (oldFillType !== newFillType) {
        newpolygonStyle.fill.ftMarkerType = oldFillType;
      }
    }
    polygonStyle.value = newpolygonStyle;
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
