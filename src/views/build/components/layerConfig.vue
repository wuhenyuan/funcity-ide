<!--
 * @Author: Su
 * @Date: 2023-11-27 16:39:39
 * @LastEditTime: 2023-12-01 15:36:55
 * @LastEditors: sudongpeng denny@frontop.cn
 * @Description: 图层设置
 * @FilePath: \funcity-ide\src\views\build\components\layerConfig.vue
-->
<template>
  <div class="layer-config" v-if="state.data.id !== 'base'">
    <el-form-item label="层级设置" v-if="state.showZoom">
      <ftSliderInput
        v-model="state.zoomInterval"
        range
        :show-stops="true"
        :min="0"
        :max="22"
        :step="1"
        showInput
      />
    </el-form-item>
    <el-collapse accordion v-model="state.layerActive">
      <el-collapse-item name="底图设置" title="底图设置" v-if="state.data.type === 'TileLayer'">
        <el-form-item label="类型选择">
          <ft-select
            v-model="state.data.layerType"
            :dic="tileType"
            placeholder="请选择"
            @change="handleChange('layerType', state.data.layerType)"
          />
        </el-form-item>
        <el-form-item label="图层名称">
          <ft-input
            v-model="state.data.name"
            placeholder="请输入底图名称"
            @change="handleChange('name', state.data.name)"
          />
        </el-form-item>
        <el-form-item label="数据源地址">
          <ft-input
            type="textarea"
            v-model="state.data.rightSideOptions.url"
            placeholder="请输入数据源地址"
            @change="handleChange('url', state.data.rightSideOptions.url)"
          />
        </el-form-item>
        <el-form-item label="数据格式">
          <ft-select
            v-model="state.data.rightSideOptions.layerFormat"
            :dic="imageType"
            placeholder="请选择"
            @change="handleChange('layerFormat', state.data.rightSideOptions.layerFormat)"
          />
        </el-form-item>
        <el-form-item label="坐标系">
          <ft-input
            v-model="state.data.rightSideOptions.crs"
            placeholder="请输入坐标系"
            @change="handleChange('crs', state.data.rightSideOptions.crs)"
          />
        </el-form-item>
        <el-form-item label="token">
          <ft-input
            type="textarea"
            v-model="state.data.rightSideOptions.token"
            placeholder="请输入token"
            @change="handleChange('token', state.data.rightSideOptions.token)"
          />
        </el-form-item>
        <el-form-item label="设为底图">
          <el-checkbox
            :disabled="!isBaseLayer"
            v-model="state.data.rightSideOptions.isBaseLayer"
            @change="handleChange('isBaseLayer', state.data.rightSideOptions.isBaseLayer)"
          />
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item name="基础设置" title="基础设置" v-if="state.styleConfig">
        <el-form-item label="图层类型">
          <ft-select
            v-model="state.data.rightSideOptions.renderType"
            :dic="dataTypeDic"
            placeholder="placeholder"
            @change="handleChange('renderType', state.data.rightSideOptions.renderType)"
          >
          </ft-select>
        </el-form-item>
        <el-form-item label="透明度">
          <ft-slider-input
            v-if="state.data.dataType === 'line'"
            :min="0"
            :max="1"
            :step="0.01"
            showInput
            v-model="state.styleConfig.opacity"
            @change="handleChange('opacity', state.styleConfig.opacity)"
          ></ft-slider-input>
          <ft-slider-input
            v-if="state.data.dataType === 'point'"
            :min="0"
            :max="1"
            :step="0.01"
            showInput
            v-model="state.data.rightSideOptions.markerFillOpacity"
            @change="
              handleChange('markerFillOpacity', state.data.rightSideOptions.markerFillOpacity)
            "
          ></ft-slider-input>
        </el-form-item>
        <el-form-item v-if="state.data.dataType === 'line'" label="离地高度">
          <ft-input
            type="number"
            :controls="false"
            v-model="state.styleConfig.altitude"
            @change="handleChange('altitude', state.styleConfig.altitude)"
          ></ft-input>
        </el-form-item>
        <el-form-item v-if="state.data.dataType === 'point'" label="拔高倍数">
          <ft-input
            type="number"
            :controls="false"
            v-model="state.data.rightSideOptions.altitude"
            @change="handleChange('altitude', state.data.rightSideOptions.altitude)"
          ></ft-input>
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item name="效果设置" title="效果设置" v-if="state.styleConfig">
        <template v-if="state.data.dataType === 'line'">
          <el-form-item label="颜色填充">
            <ft-color-picker
              v-model="state.styleConfig.color"
              format="rgb"
              showInput
              @change="handleChange('altitude', state.styleConfig.color)"
            />
          </el-form-item>
          <el-form-item label="图片填充">
            <!-- 需要先上传资源 -->
            <div class="upload-box">
              <ft-upload
                v-model="state.styleConfig.fill"
                :multiple="false"
                :showFileList="false"
                :accept="['.jpg', '.jpeg', '.png']"
                resourceType="1"
                @change="handleChange('fill', state.styleConfig.fill)"
              >
              </ft-upload>
            </div>
          </el-form-item>
          <template v-if="state.styleConfig.fill">
            <el-form-item label="x轴缩放">
              <ft-slider-input
                :min="-10"
                :max="10"
                :step="0.1"
                showInput
                v-model="state.styleConfig.repeatX"
                @change="handleChange('repeatX', state.styleConfig.repeatX)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="y轴缩放">
              <ft-slider-input
                :min="-10"
                :max="10"
                :step="0.1"
                showInput
                v-model="state.styleConfig.repeatY"
                @change="handleChange('repeatY', state.styleConfig.repeatY)"
              ></ft-slider-input>
            </el-form-item>
            <el-form-item label="速度">
              <ft-slider-input
                :min="-10"
                :max="10"
                :step="0.1"
                showInput
                v-model="state.styleConfig.speed"
                @change="handleChange('speed', state.styleConfig.speed)"
              ></ft-slider-input>
            </el-form-item>
          </template>
          <el-form-item label="线宽">
            <ft-input
              v-model="state.styleConfig.lineWidth"
              type="number"
              @change="handleChange('lineWidth', state.styleConfig.lineWidth)"
            ></ft-input>
          </el-form-item>
          <el-form-item label="发光">
            <el-checkbox
              v-model="state.styleConfig.bloom"
              @change="handleChange('bloom', state.styleConfig.bloom)"
            ></el-checkbox>
          </el-form-item>
        </template>

        <template v-if="state.data.dataType === 'point'">
          <el-tabs
            v-model="state.data.rightSideOptions.ftMarkerType"
            @tab-change="handleChange('ftMarkerType', state.data.rightSideOptions.ftMarkerType)"
          >
            <el-tab-pane label="矢量" :name="0">
              <el-form-item label="图形">
                <ft-select
                  v-model="state.styleConfig['0'].markerType"
                  :dic="markerType"
                  placeholder="placeholder"
                  @change="handleChange('markerType', state.styleConfig['0'].markerType)"
                >
                </ft-select>
              </el-form-item>
              <el-form-item label="填充">
                <ft-color-picker
                  v-model="state.styleConfig['0'].markerFill"
                  format="rgb"
                  :alpha="true"
                  showInput
                  @change="handleChange('markerFill', state.styleConfig['0'].markerFill)"
                />
              </el-form-item>
              <el-form-item label="尺寸">
                <div class="flex">
                  <ft-input
                    type="number"
                    v-model="state.styleConfig['0'].markerWidth"
                    :min="0"
                    bottomLabel="宽度"
                    @change="handleChange('markerWidth', state.styleConfig['0'].markerWidth)"
                  ></ft-input>
                  <ft-input
                    type="number"
                    v-model="state.styleConfig['0'].markerHeight"
                    :min="0"
                    bottomLabel="高度"
                    @change="handleChange('markerHeight', state.styleConfig['0'].markerHeight)"
                  ></ft-input>
                </div>
              </el-form-item>
              <el-form-item label="描边宽度">
                <ft-input
                  type="number"
                  :min="0"
                  v-model="state.styleConfig['0'].markerLineWidth"
                  @change="handleChange('markerLineWidth', state.styleConfig['0'].markerLineWidth)"
                ></ft-input>
              </el-form-item>
              <el-form-item label="描边颜色">
                <ft-color-picker
                  v-model="state.styleConfig['0'].markerLineColor"
                  format="rgb"
                  :alpha="true"
                  showInput
                  @change="handleChange('markerLineColor', state.styleConfig['0'].markerLineColor)"
                />
              </el-form-item>
              <el-form-item label="泛光">
                <el-checkbox
                  v-model="state.styleConfig['0'].markerBloom"
                  @change="handleChange('markerBloom', state.styleConfig['0'].markerBloom)"
                ></el-checkbox>
              </el-form-item>
              <el-form-item label="随视图缩放">
                <el-checkbox
                  v-model="state.styleConfig['0'].fitView"
                  @change="handleChange('fitView', state.styleConfig['0'].fitView)"
                ></el-checkbox>
              </el-form-item>
              <el-form-item label="总是在最前">
                <el-checkbox
                  v-model="state.styleConfig['0'].bringToTop"
                  @change="handleChange('bringToTop', state.styleConfig['0'].bringToTop)"
                ></el-checkbox>
              </el-form-item>
            </el-tab-pane>
            <el-tab-pane label="图片" :name="1">
              <el-form-item label="图片填充">
                <div class="upload-box">
                  <ft-upload
                    v-model="state.styleConfig['1'].markerFile"
                    :multiple="false"
                    :showFileList="false"
                    :accept="['.jpg', '.jpeg', '.png']"
                    resourceType="1"
                    @change="handleChange('markerFile', state.styleConfig['1'].markerFile)"
                  ></ft-upload>
                </div>
              </el-form-item>
              <el-form-item label="尺寸">
                <div class="flex">
                  <ft-input
                    type="number"
                    v-model="state.styleConfig['1'].markerWidth"
                    :min="0"
                    bottomLabel="宽度"
                    @change="handleChange('markerWidth', state.styleConfig['1'].markerWidth)"
                  ></ft-input>
                  <ft-input
                    type="number"
                    v-model="state.styleConfig['1'].markerHeight"
                    :min="0"
                    bottomLabel="高度"
                    @change="handleChange('markerHeight', state.styleConfig['1'].markerHeight)"
                  ></ft-input>
                </div>
              </el-form-item>
              <el-form-item label="颜色叠加">
                <ft-color-picker
                  v-model="state.styleConfig['1'].markerFill"
                  format="rgb"
                  :alpha="true"
                  showInput
                  @change="handleChange('markerFill', state.styleConfig['1'].markerFill)"
                />
              </el-form-item>
              <el-form-item label="泛光">
                <el-checkbox
                  v-model="state.styleConfig['1'].markerBloom"
                  @change="handleChange('markerBloom', state.styleConfig['1'].markerBloom)"
                ></el-checkbox>
              </el-form-item>
              <el-form-item label="随视图缩放">
                <el-checkbox
                  v-model="state.styleConfig['1'].fitView"
                  @change="handleChange('fitView', state.styleConfig['1'].fitView)"
                ></el-checkbox>
              </el-form-item>
              <el-form-item label="总在最前面">
                <el-checkbox
                  v-model="state.styleConfig['1'].bringToTop"
                  @change="handleChange('bringToTop', state.styleConfig['1'].bringToTop)"
                ></el-checkbox>
              </el-form-item>
            </el-tab-pane>
          </el-tabs>
        </template>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, watch } from 'vue';
import { useStore } from 'vuex';
import { getAllCityLayersEdit } from '@/api/build';
import {
  layerLinesDic,
  layerPointsDic,
  layerPolygonsDic,
  markerType,
  tileType,
  imageType
} from '@/option/layerConfig';

const store = useStore();
const state = reactive({
  data: {},
  styleConfig: null,
  showZoom: false,
  zoomInterval: [0, 22],
  layerActive: '基础设置'
});
const dateTypeArr = {
  line: layerLinesDic,
  point: layerPointsDic,
  polygon: layerPolygonsDic
};
const dataTypeDic = computed(() => {
  return dateTypeArr[state.data.dataType];
});
const isBaseLayer = computed(() => {
  /**
   * 是否可设置底图
   * 1.未设置默认底图时 可勾选
   * 2.已设置默认底图 且当前选中图层为已勾选图层时 可操作
   */
  let res = true;
  //  已有默认底图
  if (store.state.active.isBaseLayer && store.state.active.isBaseLayer.id !== state.data.id) {
    res = false;
  }
  return res;
});
const handleChange = (name, value) => {
  getAllCityLayersEdit({
    id: state.data.id,
    historyName: '图层编辑',
    type: 'layers',
    moduleId: localStorage.getItem('sceneId'),
    config: JSON.stringify(state.data),
    activeStatus: true
  }).then((res) => {
    console.log('res', res);
    const { code } = res.data;
    if (code !== 200) return;
    store.commit('updateActiveField', {
      fields: ['layerActiveObj'],
      values: [{ name, value }]
    });
  });
};
watch(
  () => store.state.active.layerActive,
  (n) => {
    state.data = n;
    if (n.type === 'TileLayer') state.layerActive = '底图设置';
    state.styleConfig = state.data.rightSideOptions?.style || null;
    state.showZoom = state.data.rightSideOptions?.maxZoom >= 0;
    if (state.showZoom) {
      state.zoomInterval = [
        state.data.rightSideOptions.minZoom,
        state.data.rightSideOptions.maxZoom
      ];
    }
  },
  { deep: true, immediate: true }
);
watch(
  () => state.zoomInterval,
  (n) => {
    if (n[0] !== state.data.rightSideOptions.minZoom) {
      state.data.rightSideOptions.minZoom = Number(n[0]);
      handleChange('minZoom', Number(n[0]));
    }
    if (n[1] !== state.data.rightSideOptions.maxZoom) {
      state.data.rightSideOptions.maxZoom = Number(n[1]);
      handleChange('maxZoom', Number(n[1]));
    }
  }
);
onMounted(() => {});
</script>
<style lang="scss" scoped>
@import './scss/index.scss';
</style>
