<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="底图设置" name="底图设置">
      <el-tabs v-model="state.data.rightSideOptions.dataType" @tab-click="handleDataTypeTabClick">
        <el-tab-pane label="贴图" name="pic">
          <el-form-item label="填充">
            <div class="upload-box">
              <ft-upload
                v-model="state.data.rightSideOptions.sourceUrl"
                :multiple="false"
                :accept="['.jpg', '.jpeg', '.png']"
                :showFileList="true"
                :resouceUpload="true"
                resourceType="1"
                systemResouce="[2,5]"
                @change="handleChange('sourceUrl', state.data.rightSideOptions.sourceUrl, _)"
              />
            </div>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane label="地址" name="tile">
          <el-form-item label="url">
            <ft-input
              type="textarea"
              v-model="state.data.rightSideOptions.texturl"
              placeholder="请输入url"
              @change="handleChange('texturl', state.data.rightSideOptions.texturl)"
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
        </el-tab-pane>
      </el-tabs>
    </el-collapse-item>
    <ft-collapse-item name="颜色校正" title="颜色校正">
      <el-form-item label="亮度">
        <ft-slider-input
          :min="0"
          :max="200"
          :step="1"
          type="input"
          showInput
          v-model="colorCorrection.brightness"
          @change="handleChange('canvasFilter', generateCanvasFilter())"
        />
      </el-form-item>
      <el-form-item label="对比度">
        <ft-slider-input
          :min="0"
          :max="200"
          :step="1"
          type="input"
          showInput
          v-model="colorCorrection.contrast"
          @change="handleChange('canvasFilter', generateCanvasFilter())"
        />
      </el-form-item>
      <el-form-item label="色调">
        <ft-slider-input
          :min="0"
          :max="360"
          :step="1"
          type="input"
          showInput
          v-model="colorCorrection['hue-rotate']"
          @change="handleChange('canvasFilter', generateCanvasFilter())"
        />
      </el-form-item>
      <el-form-item label="反转">
        <ft-slider-input
          :min="0"
          :max="100"
          :step="1"
          type="input"
          showInput
          v-model="colorCorrection.invert"
          @change="handleChange('canvasFilter', generateCanvasFilter())"
        />
      </el-form-item>
      <el-form-item label="饱和度">
        <ft-slider-input
          :min="0"
          :max="2000"
          :step="1"
          type="input"
          showInput
          v-model="colorCorrection.saturate"
          @change="handleChange('canvasFilter', generateCanvasFilter())"
        />
      </el-form-item>
      <el-form-item label="深褐">
        <ft-slider-input
          :min="0"
          :max="100"
          :step="1"
          type="input"
          showInput
          v-model="colorCorrection.sepia"
          @change="handleChange('canvasFilter', generateCanvasFilter())"
        />
      </el-form-item>
    </ft-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, watch, onMounted, ref } from 'vue';
import _ from 'lodash';
import { imageType } from '@/option/layerConfig';

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  },
  config: {
    type: Object,
    required: true
  }
});

const state = reactive({ ...props.modelValue });
const colorCorrectionEnabled = ref(false);
const colorCorrection = reactive({
  brightness: 100,
  contrast: 100,
  'hue-rotate': 0,
  invert: 0,
  saturate: 100,
  sepia: 0
});

// const emits = defineEmits(['change', 'update:modelValue']);

const handleChange = (key, value) => {
  if (key.includes('.')) {
    const [parent, child] = key.split('.');
    if (!state.data.rightSideOptions[parent]) {
      state.data.rightSideOptions[parent] = {};
    }
    state.data.rightSideOptions[parent][child] = value;
  } else {
    // 先更新 rightSideOptions
    state.data.rightSideOptions[key] = value;
    // 然后调用 effectUpdate
    window.earth.earth.effects[state.data.id].object.effectUpdate(key, value);
    // emits('change', key, value);
  }
};

const handleDataTypeTabClick = (e) => {
  state.data.rightSideOptions.dataType = e.paneName;
  handleChange('dataType', e.paneName);
};

const parseCanvasFilter = (filterString) => {
  const defaultFilters = {
    brightness: 100,
    contrast: 100,
    'hue-rotate': 0,
    invert: 0,
    saturate: 100,
    sepia: 0
  };

  if (!filterString) return defaultFilters;

  const filters = { ...defaultFilters };

  const regex = /(brightness|contrast|hue-rotate|invert|saturate|sepia)\((\d+)%?(?:deg)?\)/g;
  let match = regex.exec(filterString);
  while (match !== null) {
    const [, property, value] = match;
    filters[property] = parseInt(value, 10);
    match = regex.exec(filterString);
  }
  return filters;
};

const generateCanvasFilter = () => {
  return `sepia(${colorCorrection.sepia}%) brightness(${colorCorrection.brightness}%) invert(${colorCorrection.invert}%) saturate(${colorCorrection.saturate}%) hue-rotate(${colorCorrection['hue-rotate']}deg) contrast(${colorCorrection.contrast}%)`;
};

onMounted(() => {
  if (state.data?.rightSideOptions?.canvasFilter) {
    const parsedFilters = parseCanvasFilter(state.data.rightSideOptions.canvasFilter);
    if (parsedFilters) {
      Object.assign(colorCorrection, parsedFilters);
      colorCorrectionEnabled.value = true;
    }
  }
});

watch(
  () => props.modelValue,
  (val) => {
    // 深拷贝整个对象以避免引用问题
    Object.assign(state, JSON.parse(JSON.stringify(val)));

    if (val.data?.rightSideOptions?.canvasFilter) {
      const parsedFilters = parseCanvasFilter(val.data.rightSideOptions.canvasFilter);
      if (parsedFilters) {
        Object.assign(colorCorrection, parsedFilters);
      }
    }
  },
  { deep: true }
);
</script>

<style lang="scss" scoped>
.upload-box {
  width: 100%;
}
</style>
