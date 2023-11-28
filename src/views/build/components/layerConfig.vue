<!--
 * @Author: Su
 * @Date: 2023-11-27 16:39:39
 * @LastEditTime: 2023-11-28 12:00:35
 * @LastEditors: su
 * @Description: 图层设置
 * @FilePath: \funcity-ide\src\views\build\components\layerConfig.vue
-->
<template>
  <div class="layer-config" v-if="state.data.id !== 'base'">
    <el-form-item label="层级设置" v-if="state.showZoom">
      <ftSliderInput
        @change="handleChange"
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
          >
          </ft-select>
        </el-form-item>
        <el-form-item label="透明度">
          <ft-slider-input
            :min="0"
            :max="1"
            :step="0.01"
            showInput
            v-model="state.styleConfig.opacity"
          ></ft-slider-input>
        </el-form-item>
        <el-form-item label="离地高度">
          <ft-input type="number" :controls="false" v-model="state.styleConfig.altitude"></ft-input>
        </el-form-item>
      </el-collapse-item>
      <el-collapse-item name="效果设置" title="效果设置">
        <el-form-item label="颜色填充">
          <ft-color-picker v-model="state.styleConfig.color" format="rgb" showInput />
        </el-form-item>
        <el-form-item label="图片填充">
          <!-- 需要先上传资源 -->
          <!-- <ft-upload></ft-upload>
          <ft-color-picker v-model="state.styleConfig.fill" format="rgb" showInput /> -->
        </el-form-item>
        <template v-if="state.styleConfig.fill">
          <el-form-item label="x轴缩放">
            <ft-slider-input
              :min="-10"
              :max="10"
              :step="0.1"
              showInput
              v-model="state.styleConfig.repeatX"
            ></ft-slider-input>
          </el-form-item>
          <el-form-item label="y轴缩放">
            <ft-slider-input
              :min="-10"
              :max="10"
              :step="0.1"
              showInput
              v-model="state.styleConfig.repeatY"
            ></ft-slider-input>
          </el-form-item>
        </template>

        <el-form-item label="线宽">
          <ft-input v-model="state.styleConfig.lineWidth" type="number"></ft-input>
        </el-form-item>
        <el-form-item label="发光">
          <el-checkbox v-model="state.styleConfig.bloom"></el-checkbox>
        </el-form-item>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, watch } from 'vue';
import { useStore } from 'vuex';
import { layerLinesDic, layerPointsDic, layerPolygonsDic } from '@/option/layerConfig';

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
const handleChange = (params) => {
  console.log('%c [ params ]-37', 'font-size:13px; background:#2d8293; color:#71c6d7;', params);
};
watch(
  () => store.state.active.layerActive,
  (n) => {
    state.data = n;
    state.styleConfig = n.rightSideOptions?.style || null;
    state.showZoom = state.data.rightSideOptions?.maxZoom >= 0;

    if (state.showZoom) {
      state.zoomInterval = [n.rightSideOptions.minZoom, n.rightSideOptions.maxZoom];
    }
  },
  { deep: true, immediate: true }
);
onMounted(() => {});
</script>
<style lang="scss" scoped>
@import './scss/index.scss';
</style>
