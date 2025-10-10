<template>
  <el-collapse v-model="state.layerActive" class="layer-collapse">
    <el-collapse-item title="效果设置" name="效果设置">
      <el-form-item label="颜色填充">
        <ft-color-picker
          v-model="state.data.rightSideOptions.color"
          format="rgb"
          showInput
          @change="handleChange('color', state.data.rightSideOptions.color, _)"
        />
      </el-form-item>
      <el-form-item label="图片填充">
        <!-- 需要先上传资源 -->
        <div class="upload-box">
          <ft-upload
            v-model="state.data.rightSideOptions.fill"
            :multiple="false"
            :accept="['.jpg', '.jpeg', '.png']"
            :showFileList="true"
            :resouceUpload="true"
            resourceType="1"
            systemResouce="[2,5]"
            @change="handleChange('fill', state.data.rightSideOptions.fill, _)"
          />
        </div>
      </el-form-item>
      <el-form-item label="透明度">
        <ft-slider-input
          :min="0"
          :max="1"
          :step="0.01"
          showInput
          v-model="state.data.rightSideOptions.opacity"
          @change="handleChange('opacity', state.data.rightSideOptions.opacity, _)"
        />
      </el-form-item>
      <el-form-item label="高度">
        <ft-slider-input
          :min="0"
          :max="1"
          :step="0.01"
          showInput
          v-model="state.data.rightSideOptions.interval"
          @change="handleChange('interval', state.data.rightSideOptions.interval, _)"
        />
      </el-form-item>
      <el-form-item label="速度">
        <ft-slider-input
          :min="0"
          :max="1"
          :step="0.1"
          showInput
          v-model="state.data.rightSideOptions.speed"
          @change="handleChange('speed', state.data.rightSideOptions.speed, _)"
        />
      </el-form-item>
      <el-form-item label="线宽">
        <ft-input
          v-model="state.data.rightSideOptions.lineWidth"
          type="number"
          @change="handleChange('lineWidth', state.data.rightSideOptions.lineWidth, _)"
        />
      </el-form-item>
    </el-collapse-item>
  </el-collapse>
</template>

<script setup>
import { defineProps, reactive, watch } from 'vue';
import _ from 'lodash';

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

// const emits = defineEmits(['change', 'update:modelValue']);

const handleChange = (key, value) => {
  window.earth.earth.effects[state.data.id].object.effectUpdate(key, value);
  // emits('change', key, value);
};

watch(
  () => props.modelValue,
  (val) => {
    state.data = { ...val.data };
  },
  { deep: true }
);
</script>
<style></style>
