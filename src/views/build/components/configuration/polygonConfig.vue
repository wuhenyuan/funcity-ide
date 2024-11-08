<template>
  <el-collapse v-model="state.active">
    <el-collapse-item name="基础设置" title="基础设置">
      <el-form-item label="渲染层级">
        <ft-slider-input
          :min="0"
          :max="10"
          :step="1"
          showInput
          v-model="state.data.rightSideOptions.renderOrder"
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
      <el-form-item label="透明度" v-if="state.data.rightSideOptions.renderType === '建筑效果'">
        <ft-slider-input
          :min="0"
          :max="1"
          :step="0.01"
          showInput
          v-model="polygonStyle.opacity"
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
            type="number"
            :controls="false"
            v-model="polygonStyle.altitude"
            @change="handleChange('GeometryByOpt', state.data.rightSideOptions)"
          ></ft-input>
        </div>
      </el-form-item>
      <el-form-item label="拔高设置" v-if="state.data.rightSideOptions.renderType !== '水体效果'">
        <div class="flex">
          <ft-select
            v-model="polygonStyle.heightKey"
            :dic="polygonKeys"
            @change="handleChange('GeometryByOpt', state.data.rightSideOptions)"
          />
          <span class="item-label">×</span>
          <ft-input
            type="number"
            v-model="polygonStyle.heightVal"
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
                  <!--<ft-input
                    @change="handleChange('resetStyle', state.data.rightSideOptions)"
                    style="margin-right: 6px"
                    v-model="polygonStyle.fill['0'].fillByKey"
                  />-->
                  <ft-select
                    :style="{ marginRight: '10px' }"
                    v-model="polygonStyle.fill['0'].fillByKey"
                    :dic="polygonKeys"
                    @change="handleChange('resetStyle', state.data.rightSideOptions)"
                  />
                  <ft-color-picker
                    v-if="!polygonStyle.fill['0'].fillByKey"
                    style="flex: auto !important"
                    class="flex-30"
                    v-model="polygonStyle.fill['0'].colorFilter.filterArr['0'].color"
                    format="rgb"
                    :showInput="false"
                    @change="
                      handleChange('color', polygonStyle.fill['0'].colorFilter.filterArr['0'].color)
                    "
                  />
                  <div class="fill-content flex-70 flex flex-center" v-else>
                    <ft-select
                      :dic="fillType"
                      v-model="polygonStyle.fill['0'].colorFilter.fieldType"
                      @change="handleChangeType(polygonStyle.fill['0'], 'colorFilter')"
                    />&nbsp;&nbsp;
                    <ftFillList
                      v-model="polygonStyle.fill['0'].colorFilter.filterArr"
                      :filterList="['color']"
                      :type="polygonStyle.fill['0'].colorFilter.fieldType"
                      @change="handleChange('resetStyle', state.data.rightSideOptions)"
                    />
                  </div>
                </div>
              </el-form-item>
              <el-form-item label="透明度">
                <ft-slider-input
                  :min="0"
                  :max="1"
                  :step="0.01"
                  showInput
                  v-model="polygonStyle.fill['0'].opacity"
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
                    :style="{ marginRight: '10px' }"
                    v-model="polygonStyle.fill['1'].fillByKey"
                    :dic="polygonKeys"
                    @change="handleChange('resetStyle', state.data.rightSideOptions)"
                  />
                  <ft-select
                    v-if="polygonStyle.fill['1'].fillByKey"
                    :dic="fillType"
                    v-model="polygonStyle.fill['1'].uvFilter.fieldType"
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
                        bottomLabel="顶面"
                        resourceType="1"
                        :showFileList="false"
                        :resouceUpload="true"
                        @change="handleChange('resetStyle', state.data.rightSideOptions)"
                      />
                    </div>
                    &nbsp;
                    <div class="upload-box upload-box-small flex-50">
                      <ft-upload
                        v-model="polygonStyle.fill['1'].uvFilter.filterArr['0'].sideUrl"
                        :multiple="false"
                        :showFileList="false"
                        :resouceUpload="true"
                        size="small"
                        :accept="['.jpg', '.jpeg', '.png']"
                        bottomLabel="侧面"
                        resourceType="1"
                        @change="handleChange('resetStyle', state.data.rightSideOptions)"
                      />
                    </div>
                  </div>
                </template>
                <!-- 填充类型-列表 -->
                <template v-else>
                  <ftFillList
                    v-model="polygonStyle.fill['1'].uvFilter.filterArr"
                    markerType="img"
                    :width="214"
                    :type="polygonStyle.fill['1'].uvFilter.fieldType"
                    :filterList="['topUrl', 'sideUrl']"
                    @change="handleChange('resetStyle', state.data.rightSideOptions)"
                  />
                </template>
              </el-form-item>
              <el-form-item label="贴图样式">
                <ft-select
                  :dic="UVType"
                  v-model="polygonStyle.fill['1'].UVType"
                  @change="handleChange('UVType', polygonStyle.fill['1'].UVType)"
                ></ft-select>
              </el-form-item>
              <el-form-item label="贴图高度" v-if="polygonStyle.fill['1'].UVType === '平铺'">
                <ft-input
                  type="number"
                  :min="1"
                  v-model="polygonStyle.fill['1'].UVHeight"
                  @change="handleChange('UVHeight', polygonStyle.fill['1'].UVHeight)"
                ></ft-input>
              </el-form-item>
              <template v-if="renderType === '建筑效果'">
                <el-form-item label="贴图滚动">
                  <div class="flex flex-100">
                    <ft-input
                      type="number"
                      bottomLabel="x"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="polygonStyle.fill['1'].UVOffset[0]"
                      @change="handleChange('UVOffset', state.data.rightSideOptions)"
                    ></ft-input>
                    <ft-input
                      type="number"
                      bottomLabel="y"
                      :min="-1"
                      :max="1"
                      :step="0.01"
                      v-model="polygonStyle.fill['1'].UVOffset[1]"
                      @change="handleChange('UVOffset', state.data.rightSideOptions)"
                    ></ft-input>
                  </div>
                </el-form-item>
              </template>
              <el-form-item label="透明度">
                <ft-slider-input
                  :min="0"
                  :max="1"
                  :step="0.01"
                  showInput
                  v-model="polygonStyle.fill['1'].opacity"
                  @change="handleChange('opacity', polygonStyle.fill['1'].opacity)"
                />
              </el-form-item>
              <el-form-item label="泛光">
                <el-switch
                  v-model="polygonStyle.fill['1'].ColorAdd"
                  @change="handleChange('ColorAdd', polygonStyle.fill['1'].ColorAdd)"
                ></el-switch>
              </el-form-item>
              <!-- <el-form-item label="亮度叠加">
                <el-switch
                  v-model="polygonStyle.fill['1'].lightAdd"
                  @change="handleChange('lightAdd', polygonStyle.fill['1'].lightAdd)"
                ></el-switch>
              </el-form-item> -->
            </template>
          </el-tab-pane>
        </el-tabs>
      </template>
      <template v-if="renderType === '水体效果'">
        <!-- <el-form-item label="法线纹理贴图">
          <div class="upload-box">
            <ft-upload
              v-model="polygonStyle.waveNormal"
              :multiple="false"
              :accept="['.jpg', '.jpeg', '.png']"
              resourceType="1"
              :showFileList="true"
              :resouceUpload="true"
              @change="handleChange('waveNormal', polygonStyle.waveNormal)"
            >
            </ft-upload>
          </div>
        </el-form-item>
        <el-form-item label="水波扰动纹理">
          <div class="upload-box">
            <ft-upload
              v-model="polygonStyle.wavePerturbation"
              :multiple="false"
              :accept="['.jpg', '.jpeg', '.png']"
              resourceType="1"
              :showFileList="true"
              :resouceUpload="true"
              @change="handleChange('wavePerturbation', polygonStyle.wavePerturbation)"
            >
            </ft-upload>
          </div>
        </el-form-item>
        <el-form-item label="水体流向方向">
          <ft-slider-input
            :min="0"
            :max="360"
            :step="0.1"
            showInput
            v-model="polygonStyle.waterDirection"
            @change="handleChange('waterDirection', polygonStyle.waterDirection)"
          />
        </el-form-item>
        <el-form-item label="水体基础色">
          <ft-color-picker
            v-model="polygonStyle.waterBaseColor"
            format="rgb"
            :showInput="true"
            @change="handleChange('waterBaseColor', polygonStyle.waterBaseColor)"
          />
        </el-form-item>
        <el-form-item label="开启动画">
          <el-switch
            v-model="polygonStyle.animation"
            @change="handleChange('animation', polygonStyle.animation)"
          ></el-switch>
        </el-form-item> -->
        <!-- 2024/03/05  新增水体配置-->
        <el-form-item label="基础贴图">
          <div class="flex flex-100">
            <div class="upload-box">
              <ft-upload
                v-model="polygonStyle.reflectionMap"
                :multiple="false"
                :showFileList="false"
                :resouceUpload="true"
                size="small"
                :accept="['.jpg', '.jpeg', '.png']"
                resourceType="1"
                @change="handleChange('reflectionMap', polygonStyle.reflectionMap)"
              />
            </div>
          </div>
        </el-form-item>
        <el-form-item label="重复次数">
          <ft-slider-input
            :min="0"
            :max="10"
            :step="0.1"
            showInput
            v-model="polygonStyle.baseStrength"
            @change="handleChange('baseStrength', polygonStyle.baseStrength)"
          />
        </el-form-item>
        <el-form-item label="透明度">
          <ft-slider-input
            :min="0"
            :max="1"
            :step="0.1"
            showInput
            v-model="polygonStyle.baseOpacity"
            @change="handleChange('baseOpacity', polygonStyle.baseOpacity)"
          />
        </el-form-item>
        <el-form-item label="法向图">
          <div class="flex flex-100">
            <div class="upload-box">
              <ft-upload
                v-model="polygonStyle.reflectionNormal"
                :multiple="false"
                :showFileList="false"
                :resouceUpload="true"
                size="small"
                :accept="['.jpg', '.jpeg', '.png']"
                resourceType="1"
                @change="handleChange('reflectionNormal', polygonStyle.reflectionNormal)"
              />
            </div>
          </div>
        </el-form-item>
        <!-- <el-form-item label="法线强度">
          <ft-slider-input
            :min="0"
            :max="10"
            :step="0.1"
            showInput
            v-model="polygonStyle.normalStrength"
            @change="handleChange('normalStrength', polygonStyle.normalStrength)"
          />
        </el-form-item> -->
        <el-form-item label="波浪密度">
          <ft-slider-input
            :min="0"
            :max="100"
            :step="0.1"
            showInput
            v-model="polygonStyle.waveDensity"
            @change="handleChange('waveDensity', polygonStyle.waveDensity)"
          />
        </el-form-item>
        <el-form-item label="波浪深度">
          <ft-slider-input
            :min="0"
            :max="100"
            :step="0.1"
            showInput
            v-model="polygonStyle.waveDepth"
            @change="handleChange('waveDepth', polygonStyle.waveDepth)"
          />
        </el-form-item>
        <el-form-item label="颜色叠加">
          <ft-color-picker
            style="flex: auto !important"
            class="flex-30"
            v-model="polygonStyle.waterColor"
            format="rgb"
            :showInput="true"
            @change="handleChange('waterColor', polygonStyle.waterColor)"
          />
        </el-form-item>
        <el-form-item label="水流速度">
          <ft-slider-input
            :min="0"
            :max="100"
            :step="0.1"
            showInput
            v-model="polygonStyle.waterSpeed"
            @change="handleChange('waterSpeed', polygonStyle.waterSpeed)"
          />
        </el-form-item>
        <el-form-item label="水流方向">
          <ft-slider-input
            :min="0"
            :max="360"
            :step="1"
            showInput
            v-model="polygonStyle.waterDirection"
            @change="handleChange('waterDirection', polygonStyle.waterDirection)"
          />
        </el-form-item>
      </template>
    </el-collapse-item>
    <template v-if="state.data.rightSideOptions.renderType !== '水体效果'">
      <ft-collapse-item
        title="窗体效果"
        name="窗体效果"
        :isDisabled="true"
        v-model:disabled="polygonStyle.windowFill.enable"
        switchShow
        @handleVisible="handleChange('windowenable', state.data.rightSideOptions)"
      >
        <el-form-item label="填充类型">
          <div class="flex flex-100">
            <ft-select
              :style="{ marginRight: '10px' }"
              v-model="polygonStyle.windowFill.fillByKey"
              :dic="polygonKeys"
              @change="handleChange('fillByKey', state.data.rightSideOptions)"
            />
            <ft-select
              v-if="polygonStyle.windowFill.fillByKey"
              :dic="fillType"
              v-model="polygonStyle.windowFill.uvFilter.fieldType"
              @change="handleChangeType(polygonStyle.windowFill, 'uvFilter', 'windowFill')"
            />
          </div>
        </el-form-item>
        <el-form-item label="贴图">
          <template v-if="!polygonStyle.windowFill.fillByKey">
            <div class="flex flex-100 uvFilter-content">
              <div class="upload-box upload-box-small flex-50">
                <ft-upload
                  v-model="polygonStyle.windowFill.uvFilter.filterArr[0].winodwUrl"
                  :multiple="false"
                  size="small"
                  :accept="['.jpg', '.jpeg', '.png']"
                  resourceType="1"
                  :showFileList="false"
                  :resouceUpload="true"
                  @change="handleChange('filterArr', state.data.rightSideOptions)"
                />
              </div>
            </div>
          </template>
          <template v-else>
            <ftFillList
              v-model="polygonStyle.windowFill.uvFilter.filterArr"
              markerType="img"
              :width="214"
              :type="polygonStyle.windowFill.uvFilter.fieldType"
              :filterList="['winodwUrl']"
              :nameList="{ 0: '窗户' }"
              @change="handleChange('filterArr', state.data.rightSideOptions)"
            />
          </template>
        </el-form-item>
        <el-form-item label="窗体颜色">
          <ft-color-picker
            v-model="polygonStyle.windowFill.windowColor"
            format="rgb"
            :showInput="true"
            @change="handleChange('windowColor', polygonStyle.windowFill.windowColor)"
          />
        </el-form-item>
        <el-form-item label="窗体亮度">
          <ft-slider-input
            :min="0"
            :max="10"
            :step="0.01"
            showInput
            v-model="polygonStyle.windowFill.lightIntensity"
            @change="handleChange('lightIntensity', polygonStyle.windowFill.lightIntensity)"
          ></ft-slider-input>
        </el-form-item>
        <el-form-item label="窗体偏移">
          <div class="flex flex-100">
            <ft-input
              type="number"
              bottomLabel="x"
              :min="-1"
              :max="1"
              :step="0.01"
              v-model="polygonStyle.windowFill.UVOffset[0]"
              @change="handleChange('windowUVOffset', polygonStyle.windowFill.UVOffset)"
            ></ft-input>
            <ft-input
              type="number"
              bottomLabel="y"
              :min="-1"
              :max="1"
              :step="0.01"
              v-model="polygonStyle.windowFill.UVOffset[1]"
              @change="handleChange('windowUVOffset', polygonStyle.windowFill.UVOffset)"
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
              v-model="polygonStyle.windowFill.UVscale[0]"
              @change="handleChange('windowUVscale', polygonStyle.windowFill.UVscale)"
            ></ft-input>
            <ft-input
              type="number"
              bottomLabel="y"
              :min="-1"
              :max="1"
              :step="0.01"
              v-model="polygonStyle.windowFill.UVscale[1]"
              @change="handleChange('windowUVscale', polygonStyle.windowFill.UVscale)"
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
              v-model="polygonStyle.windowFill.UVroll[0]"
              @change="handleChange('UVroll', state.data.rightSideOptions)"
            ></ft-input>
            <ft-input
              type="number"
              bottomLabel="y"
              :min="-1"
              :max="1"
              :step="0.01"
              v-model="polygonStyle.windowFill.UVroll[1]"
              @change="handleChange('UVroll', state.data.rightSideOptions)"
            ></ft-input>
          </div>
        </el-form-item>
      </ft-collapse-item>
      <ft-collapse-item
        title="AO效果"
        name="AO效果"
        :isDisabled="true"
        v-model:disabled="polygonStyle.AOMap.enable"
        switchShow
        @handleVisible="handleChange('AOMapEnable', polygonStyle.AOMap.enable)"
      >
        <el-form-item label="贴图">
          <div class="upload-box">
            <ft-upload
              v-model="polygonStyle.AOMap.AOMapUrl"
              :multiple="false"
              :accept="['.jpg', '.jpeg', '.png']"
              :showFileList="true"
              :resouceUpload="true"
              resourceType="1"
              @change="handleChange('AOMapUrl', polygonStyle.AOMap.AOMapUrl)"
            />
          </div>
        </el-form-item>
        <el-form-item label="强度">
          <ft-slider-input
            :min="0"
            :max="5"
            :step="0.01"
            showInput
            v-model="polygonStyle.AOMap.intensity"
            @change="handleChange('AOMapIntensity', polygonStyle.AOMap.intensity)"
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
  data: { type: [Object, Array] },
  polygonKey: { type: Array }
});
const polygonKeys = computed(() => {
  return [{ label: '无', value: null }, ...props.polygonKey];
});
const state = reactive({
  active: ['基础设置', '填充效果'],
  data: props.data,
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
    emits('change', 'fieldType', state.data.rightSideOptions);
  } else {
    if (params[label].fieldType === 'number' && params[label].filterArr.other) {
      params[label].filterArr[0] = params[label].filterArr.other;
      delete params[label].filterArr.other;
    } else if (params[label].fieldType === 'string' && params[label].filterArr[0]) {
      params[label].filterArr.other = params[label].filterArr[0];
      delete params[label].filterArr[0];
    }
    emits('change', 'resetStyle', state.data.rightSideOptions);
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
  () => props.data,
  (newData, oldData) => {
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
