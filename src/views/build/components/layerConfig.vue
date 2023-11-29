<!--
 * @Author: Su
 * @Date: 2023-11-27 16:39:39
 * @LastEditTime: 2023-11-29 14:14:05
 * @LastEditors: su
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
      <el-collapse-item name="效果设置" title="效果设置">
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
          <el-form-item label="图形">
            <ft-select
              v-model="state.styleConfig.markerType"
              :dic="markerType"
              placeholder="placeholder"
              @change="handleChange('markerType', state.styleConfig.markerType)"
            >
            </ft-select>
          </el-form-item>
          <el-form-item label="填充"> </el-form-item>
          <el-form-item label="宽度">
            <ft-slider-input
              :min="0"
              :max="1000"
              showInput
              v-model="state.styleConfig.markerWidth"
              @change="handleChange('markerWidth', state.styleConfig.markerWidth)"
            ></ft-slider-input>
          </el-form-item>
          <el-form-item label="高度">
            <ft-slider-input
              :min="0"
              :max="1000"
              showInput
              v-model="state.styleConfig.markerHeight"
              @change="handleChange('markerHeight', state.styleConfig.markerHeight)"
            ></ft-slider-input>
          </el-form-item>
          <el-form-item label="描边宽度">
            <ft-slider-input
              :min="0"
              :max="50"
              showInput
              v-model="state.styleConfig.markerLineWidth"
              @change="handleChange('markerLineWidth', state.styleConfig.markerLineWidth)"
            ></ft-slider-input>
          </el-form-item>
          <el-form-item label="描边"> </el-form-item>
          <el-form-item label="泛光">
            <el-checkbox
              v-model="state.styleConfig.markerBloom"
              @change="handleChange('markerBloom', state.styleConfig.markerBloom)"
            ></el-checkbox>
          </el-form-item>
          <el-form-item label="随视图缩放">
            <el-checkbox
              v-model="state.styleConfig.fitView"
              @change="handleChange('fitView', state.styleConfig.fitView)"
            ></el-checkbox>
          </el-form-item>
          <el-form-item label="总是在最前">
            <el-checkbox
              v-model="state.styleConfig.bringToTop"
              @change="handleChange('bringToTop', state.styleConfig.bringToTop)"
            ></el-checkbox>
          </el-form-item>
        </template>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, watch } from 'vue';
import { useStore } from 'vuex';
import { getAllCityLayersEdit } from '@/api/build';
import { layerLinesDic, layerPointsDic, layerPolygonsDic, markerType } from '@/option/layerConfig';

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
const handleChange = (name, value) => {
  console.log('%c [ value ]-219', 'font-size:13px; background:#97688c; color:#dbacd0;', value);
  getAllCityLayersEdit({
    id: state.data.id,
    historyName: '图层编辑',
    type: 'layers',
    moduleId: localStorage.getItem('sceneId'),
    config: JSON.stringify(state.data),
    activeStatus: true
  }).then((res) => {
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
